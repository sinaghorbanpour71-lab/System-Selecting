
import React, { useState, useCallback } from 'react';
import { InputForm } from './components/InputForm';
import { ResultDisplay } from './components/ResultDisplay';
import { LoadingSpinner } from './components/LoadingSpinner';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import type { FormData, RecommendationResponse } from './types';
import { generateSystemRecommendation } from './services/geminiService';

export default function App(): React.ReactNode {
  const [formData, setFormData] = useState<FormData>({
    jobCategory: '',
    otherJobCategory: '',
    software: [],
    deviceType: 'any',
    budget: '',
    constraints: '',
  });
  const [recommendations, setRecommendations] = useState<RecommendationResponse | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    setRecommendations(null);

    try {
      const result = await generateSystemRecommendation(formData);
      setRecommendations(result);
    } catch (e: unknown) {
      if (e instanceof Error) {
        setError(`خطا در دریافت اطلاعات: ${e.message}. لطفاً دوباره تلاش کنید.`);
      } else {
        setError('یک خطای ناشناخته رخ داد. لطفاً دوباره تلاش کنید.');
      }
    } finally {
      setIsLoading(false);
    }
  }, [formData]);

  return (
    <div className="bg-slate-50 min-h-screen flex flex-col text-slate-800">
      <Header />
      <main className="flex-grow container mx-auto p-4 md:p-8">
        <div className="max-w-4xl mx-auto">
          <InputForm formData={formData} setFormData={setFormData} onSubmit={handleSubmit} isLoading={isLoading} />

          {isLoading && <LoadingSpinner />}

          {error && (
            <div className="mt-8 bg-red-100 border-r-4 border-red-500 text-red-700 p-4 rounded-lg shadow-md" role="alert">
              <p className="font-bold">خطا</p>
              <p>{error}</p>
            </div>
          )}

          {recommendations && !isLoading && (
            <div className="mt-8">
              <ResultDisplay data={recommendations} />
            </div>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
}
