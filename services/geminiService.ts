
import { GoogleGenAI, Type } from "@google/genai";
import type { FormData, RecommendationResponse } from '../types';

if (!process.env.API_KEY) {
    throw new Error("API_KEY environment variable is not set.");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const responseSchema = {
    type: Type.OBJECT,
    properties: {
        recommendations: {
            type: Type.ARRAY,
            description: 'لیست سه پیشنهاد در سه سطح مختلف',
            items: {
                type: Type.OBJECT,
                properties: {
                    tier: { type: Type.STRING, description: 'سطح پیشنهاد: حداقل، پیشنهادی، یا حرفه‌ای' },
                    description: { type: Type.STRING, description: 'توضیح کوتاه در مورد این سطح و کاربرد آن' },
                    deviceType: { type: Type.STRING, description: 'نوع دستگاه پیشنهادی: لپ‌تاپ یا کیس' },
                    components: {
                        type: Type.OBJECT,
                        description: 'لیست قطعات سخت‌افزاری',
                        properties: {
                            'پردازنده (CPU)': { type: Type.STRING, description: 'مدل دقیق یا خانواده و نسل پردازنده' },
                            'کارت گرافیک (GPU)': { type: Type.STRING, description: 'مدل دقیق یا خانواده کارت گرافیک' },
                            'حافظه رم (RAM)': { type: Type.STRING, description: 'مقدار، نوع و سرعت حافظه رم' },
                            'حافظه ذخیره‌سازی (Storage)': { type: Type.STRING, description: 'نوع، حجم و سرعت حافظه ذخیره‌سازی' },
                            'مادربرد (Motherboard)': { type: Type.STRING, description: 'چیپست یا ویژگی‌های کلیدی (برای کیس). برای لپ‌تاپ این فیلد را خالی بگذار.' },
                            'منبع تغذیه (PSU)': { type: Type.STRING, description: 'توان پیشنهادی (برای کیس). برای لپ‌تاپ این فیلد را خالی بگذار.' },
                            'نمایشگر (Display)': { type: Type.STRING, description: 'اندازه، رزولوشن، و نوع پنل (برای لپ‌تاپ یا پیشنهاد مانیتور)' },
                            'سیستم عامل پیشنهادی': { type: Type.STRING, description: 'نام سیستم عامل پیشنهادی' },
                        },
                        required: ['پردازنده (CPU)', 'کارت گرافیک (GPU)', 'حافظه رم (RAM)', 'حافظه ذخیره‌سازی (Storage)', 'نمایشگر (Display)', 'سیستم عامل پیشنهادی']
                    },
                    estimatedPrice: { type: Type.STRING, description: 'بازه قیمت تخمینی به تومان' },
                },
                required: ['tier', 'description', 'deviceType', 'components', 'estimatedPrice']
            },
        },
        notes: { type: Type.STRING, description: 'نکات تکمیلی و توضیحات کلی دربارهٔ انتخاب‌ها، مثلاً دلیل پیشنهاد کیس به جای لپ‌تاپ یا تأکید روی یک قطعهٔ خاص.' },
    },
    required: ['recommendations', 'notes'],
};


const buildPrompt = (data: FormData): string => {
    const job = data.jobCategory === 'سایر' ? data.otherJobCategory : data.jobCategory;
    const softwareList = data.software.length > 0 ? data.software.join(', ') : 'نامشخص';
    const device = data.deviceType === 'any' ? 'اهمیتی ندارد (خودت پیشنهاد بده)' : (data.deviceType === 'laptop' ? 'لپ‌تاپ' : 'کیس');
    const budget = data.budget ? `${data.budget} تومان` : 'مشخص نشده';
    const constraints = data.constraints ? data.constraints : 'محدودیت خاصی مشخص نشده';

    return `
      You are an expert PC and laptop builder from Iran. Your task is to provide system configuration recommendations in three tiers (Minimum, Recommended, Professional) based on user requirements. The entire response, including all keys and values, MUST be in Persian.

      User's Job Category: ${job}
      User's Primary Software: ${softwareList}
      Preferred Device Type: ${device}
      User's Budget (in Toman): ${budget}
      User's Constraints: ${constraints}

      Based on this information, provide a detailed hardware configuration.

      - For "Device Type", if the user selected "No Preference" ("اهمیتی ندارد"), you MUST analyze their needs (e.g., 3D rendering might favor a desktop for cooling and power, while a writer might prefer a laptop for portability) and recommend the most suitable type, explaining your choice in the "notes" section.
      - If a budget is provided, try to create recommendations that align with it. If the budget is too low for the requested tasks, state this clearly in the "notes" section and provide realistic alternatives.
      - Pay close attention to the software list. For example, DaVinci Resolve benefits greatly from a powerful GPU (NVIDIA preferred for CUDA), while programming might prioritize CPU cores and RAM. 3D rendering needs both strong CPU and GPU.
      - Provide estimated prices in Toman.
      - For components like Motherboard and PSU, only provide them for desktop/case builds. For laptops, you can specify N/A or a similar note.
      - The output MUST be a JSON object that strictly adheres to the provided schema. Do not add any extra text, explanations, or markdown formatting before or after the JSON object.
  `;
};

export const generateSystemRecommendation = async (data: FormData): Promise<RecommendationResponse> => {
    const prompt = buildPrompt(data);

    const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt,
        config: {
            responseMimeType: 'application/json',
            responseSchema: responseSchema,
        }
    });

    const text = response.text;
    try {
        return JSON.parse(text) as RecommendationResponse;
    } catch (e) {
        console.error("Failed to parse JSON response:", text);
        throw new Error("پاسخ دریافت شده از سرور در فرمت معتبر JSON نبود.");
    }
};
