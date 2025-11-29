import React, { useState } from 'react';
import NameGeneratorForm from './components/NameGeneratorForm';
import NameResultCard from './components/NameResultCard';
import { NameRequest, GeneratedResponse } from './types';
import { generateNames } from './services/geminiService';
import { Scroll, Wind } from 'lucide-react';

const App: React.FC = () => {
  const [loading, setLoading] = useState(false);
  const [response, setResponse] = useState<GeneratedResponse | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleFormSubmit = async (data: NameRequest) => {
    setLoading(true);
    setError(null);
    setResponse(null);
    try {
      const result = await generateNames(data);
      setResponse(result);
    } catch (err) {
      console.error(err);
      setError("起名服务暂时繁忙，请检查您的API KEY或稍后再试。");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen pb-12 bg-[url('https://www.transparenttextures.com/patterns/rice-paper-2.png')]">
      {/* Header / Hero */}
      <header className="relative bg-ink-black text-paper-bg py-16 px-4 overflow-hidden shadow-2xl">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-chinese-red to-ink-black"></div>
        <div className="max-w-4xl mx-auto relative z-10 text-center">
          <div className="flex justify-center mb-4">
             <div className="w-16 h-16 rounded-full border-2 border-chinese-gold flex items-center justify-center">
                <span className="font-serif text-3xl text-chinese-gold font-bold">名</span>
             </div>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold font-serif mb-4 tracking-widest text-chinese-gold">
            天赐良名
          </h1>
          <p className="text-lg md:text-xl text-stone-300 font-light font-serif max-w-2xl mx-auto">
            融汇周易五行与经典诗词，AI为您推演一生好名
          </p>
        </div>
      </header>

      <main className="container mx-auto px-4 -mt-10 relative z-20">
        
        {/* Form Section */}
        <NameGeneratorForm onSubmit={handleFormSubmit} isLoading={loading} />

        {/* Error Message */}
        {error && (
          <div className="max-w-2xl mx-auto mt-6 p-4 bg-red-50 border border-red-200 text-red-700 rounded-lg text-center font-serif">
            {error}
          </div>
        )}

        {/* Results Section */}
        {response && (
          <div className="mt-12 max-w-5xl mx-auto animate-fade-in-up">
            
            {/* Analysis Header */}
            <div className="bg-white/90 backdrop-blur rounded-xl p-6 shadow-lg border-l-4 border-chinese-gold mb-8">
              <div className="flex items-start gap-4">
                <div className="bg-chinese-gold/10 p-3 rounded-full">
                  <Scroll className="w-6 h-6 text-chinese-gold" />
                </div>
                <div>
                  <h3 className="text-xl font-serif font-bold text-ink-black mb-2">八字命理简批</h3>
                  <p className="text-stone-600 leading-relaxed font-serif">
                    {response.baziAnalysis}
                  </p>
                </div>
              </div>
            </div>

            <div className="flex items-center mb-6">
              <Wind className="w-5 h-5 text-chinese-red mr-2" />
              <h3 className="text-2xl font-serif font-bold text-ink-black">精选吉名</h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {response.suggestions.map((suggestion, index) => (
                <NameResultCard key={index} suggestion={suggestion} />
              ))}
            </div>
            
            <div className="mt-12 text-center text-stone-400 text-sm font-serif">
                <p>注：五行偏旁判断参考传统《康熙字典》部首归类。结果仅供文化娱乐参考。</p>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default App;
