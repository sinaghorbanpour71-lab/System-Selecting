
import React, { useState } from 'react';
import type { FormData } from '../types';
import { JOB_CATEGORIES, SUGGESTED_SOFTWARE } from '../constants';

interface InputFormProps {
  formData: FormData;
  setFormData: React.Dispatch<React.SetStateAction<FormData>>;
  onSubmit: () => void;
  isLoading: boolean;
}

const TagInput: React.FC<{
  selectedTags: string[];
  setSelectedTags: (tags: string[]) => void;
}> = ({ selectedTags, setSelectedTags }) => {
  const [inputValue, setInputValue] = useState('');
  const [suggestions, setSuggestions] = useState<string[]>([]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setInputValue(value);
    if (value) {
      const filtered = SUGGESTED_SOFTWARE.filter(
        s => s.toLowerCase().includes(value.toLowerCase()) && !selectedTags.includes(s)
      );
      setSuggestions(filtered.slice(0, 5));
    } else {
      setSuggestions([]);
    }
  };

  const addTag = (tag: string) => {
    const trimmedTag = tag.trim();
    if (trimmedTag && !selectedTags.includes(trimmedTag)) {
      setSelectedTags([...selectedTags, trimmedTag]);
    }
    setInputValue('');
    setSuggestions([]);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if ((e.key === 'Enter' || e.key === ',') && inputValue) {
      e.preventDefault();
      addTag(inputValue);
    }
  };
  
  const removeTag = (tagToRemove: string) => {
    setSelectedTags(selectedTags.filter(tag => tag !== tagToRemove));
  };

  return (
    <div>
      <div className="relative">
          <input
            type="text"
            value={inputValue}
            onChange={handleInputChange}
            onKeyDown={handleKeyDown}
            placeholder="نرم‌افزارها را وارد یا از لیست انتخاب کنید..."
            className="w-full p-2 border border-slate-300 rounded-md focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 transition"
          />
          {suggestions.length > 0 && (
            <ul className="absolute z-10 w-full bg-white border border-slate-300 rounded-md mt-1 shadow-lg max-h-60 overflow-auto">
              {suggestions.map(suggestion => (
                <li
                  key={suggestion}
                  onClick={() => addTag(suggestion)}
                  className="p-2 hover:bg-cyan-50 cursor-pointer"
                >
                  {suggestion}
                </li>
              ))}
            </ul>
          )}
      </div>
      <div className="flex flex-wrap gap-2 mt-2">
        {selectedTags.map(tag => (
          <span key={tag} className="bg-cyan-100 text-cyan-800 text-sm font-medium me-2 px-2.5 py-0.5 rounded-full flex items-center">
            {tag}
            <button
              onClick={() => removeTag(tag)}
              className="ms-2 text-cyan-600 hover:text-cyan-800"
            >
              &times;
            </button>
          </span>
        ))}
      </div>
    </div>
  );
};

export function InputForm({ formData, setFormData, onSubmit, isLoading }: InputFormProps): React.ReactNode {
  
  const handleSoftwareChange = (tags: string[]) => {
      setFormData(prev => ({ ...prev, software: tags }));
  }

  return (
    <div className="bg-white p-6 md:p-8 rounded-lg shadow-lg border border-slate-200">
      <div className="space-y-6">
        <div>
          <label htmlFor="job-category" className="block text-lg font-semibold text-slate-700 mb-2">
            ۱. رستهٔ شغلی شما چیست؟
          </label>
          <select
            id="job-category"
            value={formData.jobCategory}
            onChange={(e) => setFormData({ ...formData, jobCategory: e.target.value })}
            className="w-full p-2 border border-slate-300 rounded-md focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 transition"
          >
            <option value="">یک گزینه را انتخاب کنید</option>
            {JOB_CATEGORIES.map(cat => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
          {formData.jobCategory === 'سایر' && (
            <input
              type="text"
              placeholder="لطفا شغل خود را وارد کنید"
              value={formData.otherJobCategory}
              onChange={(e) => setFormData({ ...formData, otherJobCategory: e.target.value })}
              className="w-full mt-2 p-2 border border-slate-300 rounded-md focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 transition"
            />
          )}
        </div>

        <div>
          <label className="block text-lg font-semibold text-slate-700 mb-2">
            ۲. از چه نرم‌افزارهایی بیشتر استفاده می‌کنید؟
          </label>
          <TagInput selectedTags={formData.software} setSelectedTags={handleSoftwareChange} />
        </div>

        <div>
          <label className="block text-lg font-semibold text-slate-700 mb-2">
            ۳. نوع دستگاه هدف چیست؟
          </label>
          <div className="flex flex-col sm:flex-row gap-4">
            {(['any', 'laptop', 'desktop'] as const).map(type => (
              <label key={type} className="flex items-center p-3 border rounded-lg cursor-pointer transition-all has-[:checked]:bg-cyan-50 has-[:checked]:border-cyan-500">
                <input
                  type="radio"
                  name="deviceType"
                  value={type}
                  checked={formData.deviceType === type}
                  onChange={(e) => setFormData({ ...formData, deviceType: e.target.value as FormData['deviceType'] })}
                  className="w-4 h-4 text-cyan-600 bg-gray-100 border-gray-300 focus:ring-cyan-500"
                />
                <span className="ms-3 text-md font-medium text-slate-700">
                  {type === 'any' ? 'اهمیتی ندارد (پیشنهاد هوشمند)' : type === 'laptop' ? 'لپ‌تاپ' : 'کیس (کامپیوتر رومیزی)'}
                </span>
              </label>
            ))}
          </div>
        </div>

        <div>
          <label htmlFor="budget" className="block text-lg font-semibold text-slate-700 mb-2">
            ۴. بودجهٔ شما چقدر است؟ (اختیاری)
          </label>
          <div className="relative">
            <input
              id="budget"
              type="text"
              placeholder="مثال: بین ۲۰ تا ۳۰ میلیون تومان"
              value={formData.budget}
              onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
              className="w-full p-2 pe-20 border border-slate-300 rounded-md focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 transition"
            />
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500">تومان</span>
          </div>
        </div>

        <div>
          <label htmlFor="constraints" className="block text-lg font-semibold text-slate-700 mb-2">
            ۵. محدودیت‌ها و اولویت‌های دیگر (اختیاری)
          </label>
          <textarea
            id="constraints"
            rows={3}
            placeholder="مثال: وزن کم برای حمل آسان، عمر باتری طولانی، کیبورد مناسب برنامه‌نویسی، ..."
            value={formData.constraints}
            onChange={(e) => setFormData({ ...formData, constraints: e.target.value })}
            className="w-full p-2 border border-slate-300 rounded-md focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 transition"
          ></textarea>
        </div>

        <button
          onClick={onSubmit}
          disabled={isLoading || !formData.jobCategory}
          className="w-full text-white bg-cyan-600 hover:bg-cyan-700 focus:ring-4 focus:ring-cyan-300 font-bold rounded-lg text-lg px-5 py-3.5 text-center transition-all duration-300 disabled:bg-slate-400 disabled:cursor-not-allowed flex items-center justify-center"
        >
          {isLoading ? (
            <>
              <svg className="animate-spin -ms-1 me-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              در حال پردازش...
            </>
          ) : (
            'دریافت پیشنهاد'
          )}
        </button>
      </div>
    </div>
  );
}
