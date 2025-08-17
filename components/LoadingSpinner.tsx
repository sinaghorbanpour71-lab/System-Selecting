
import React, { useState, useEffect } from 'react';

const loadingMessages = [
    "در حال تحلیل نیازهای شما...",
    "ارتباط با هسته هوش مصنوعی...",
    "بررسی بهترین قطعات سخت‌افزاری...",
    "مقایسه قیمت‌ها و کانفیگ‌ها...",
    "آماده‌سازی پیشنهادات اختصاصی...",
    "فقط چند لحظه دیگر...",
];

export function LoadingSpinner(): React.ReactNode {
    const [messageIndex, setMessageIndex] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setMessageIndex(prevIndex => (prevIndex + 1) % loadingMessages.length);
        }, 2500); // Change message every 2.5 seconds

        return () => clearInterval(interval);
    }, []);

    return (
        <div className="mt-8 flex flex-col items-center justify-center p-6 bg-white rounded-lg shadow-md border border-slate-200">
            <svg className="animate-spin h-12 w-12 text-cyan-600" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            <p className="mt-4 text-lg font-semibold text-slate-700">
                {loadingMessages[messageIndex]}
            </p>
            <p className="mt-1 text-sm text-slate-500">
                این فرآیند ممکن است کمی طول بکشد. لطفاً صبور باشید.
            </p>
        </div>
    );
}
