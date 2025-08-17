
import React from 'react';
import type { RecommendationResponse, Recommendation } from '../types';

interface ResultDisplayProps {
  data: RecommendationResponse;
}

const TierCard: React.FC<{ rec: Recommendation, color: string }> = ({ rec, color }) => {
  const componentOrder = [
    'پردازنده (CPU)',
    'کارت گرافیک (GPU)',
    'حافظه رم (RAM)',
    'حافظه ذخیره‌سازی (Storage)',
    'مادربرد (Motherboard)',
    'منبع تغذیه (PSU)',
    'نمایشگر (Display)',
    'سیستم عامل پیشنهادی',
  ];

  return (
    <div className={`flex flex-col bg-white rounded-xl shadow-lg border-t-4 ${color} overflow-hidden transition-transform duration-300 hover:scale-105`}>
      <div className="p-6">
        <h3 className="text-2xl font-bold text-slate-800">{rec.tier}</h3>
        <p className="mt-2 text-sm text-slate-600">{rec.description}</p>
        <span className="mt-4 inline-block bg-slate-100 text-slate-700 px-3 py-1 text-sm font-semibold rounded-full">{rec.deviceType}</span>
      </div>
      <div className="p-6 border-t border-slate-200 flex-grow">
        <h4 className="text-lg font-semibold mb-4 text-slate-700">مشخصات فنی</h4>
        <ul className="space-y-3 text-sm">
          {componentOrder.map(key => {
            const value = rec.components[key];
            if (!value || value.toLowerCase().includes('n/a') || value.toLowerCase().includes('خالی') || value.trim() === '') {
                return null;
            }
            return (
              <li key={key} className="flex justify-between items-start">
                <span className="font-semibold text-slate-600">{key}:</span>
                <span className="text-right text-slate-800 font-medium">{value}</span>
              </li>
            );
          })}
        </ul>
      </div>
      <div className="p-6 bg-slate-50 border-t border-slate-200">
        <p className="text-lg font-bold text-center text-cyan-700">{rec.estimatedPrice}</p>
      </div>
    </div>
  );
};

export function ResultDisplay({ data }: ResultDisplayProps): React.ReactNode {
  const tierColors = {
    'حداقل': 'border-amber-400',
    'پیشنهادی': 'border-cyan-500',
    'حرفه‌ای': 'border-violet-600',
  };

  return (
    <div className="space-y-12">
      <div>
        <h2 className="text-3xl font-bold text-center mb-8 text-slate-800">پیشنهاد سیستم برای شما</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {data.recommendations.map(rec => (
            <TierCard key={rec.tier} rec={rec} color={tierColors[rec.tier] || 'border-slate-400'} />
          ))}
        </div>
      </div>
      
      {data.notes && (
          <div className="bg-white p-6 rounded-lg shadow-md border-r-4 border-cyan-500">
              <h3 className="text-xl font-bold text-slate-800 mb-3">نکات و توضیحات تکمیلی</h3>
              <p className="text-slate-700 whitespace-pre-line leading-relaxed">{data.notes}</p>
          </div>
      )}

    </div>
  );
}
