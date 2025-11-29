import React from 'react';
import { NameSuggestion } from '../types';
import { BookOpen, Star, TrendingUp, Info } from 'lucide-react';

interface Props {
  suggestion: NameSuggestion;
}

const NameResultCard: React.FC<Props> = ({ suggestion }) => {
  return (
    <div className="bg-white rounded-xl shadow-md border border-stone-200 overflow-hidden hover:shadow-xl transition-shadow duration-300 relative group">
      {/* Decorative red accent */}
      <div className="absolute top-0 left-0 w-full h-1 bg-chinese-red/80"></div>
      
      <div className="p-6">
        {/* Header: Name and Score */}
        <div className="flex justify-between items-start mb-4">
          <div>
            <h3 className="text-4xl font-serif font-bold text-ink-black mb-1">{suggestion.name}</h3>
            <p className="text-stone-500 font-serif italic">{suggestion.pinyin}</p>
          </div>
          <div className="flex flex-col items-end">
            <div className="flex items-center gap-1 text-chinese-gold">
               <Star className="w-5 h-5 fill-current" />
               <span className="text-xl font-bold font-serif">{suggestion.score}</span>
            </div>
            <span className="text-xs text-stone-400">推荐指数</span>
          </div>
        </div>

        {/* Tags */}
        <div className="flex flex-wrap gap-2 mb-6">
          <span className="px-2 py-1 bg-stone-100 text-stone-600 text-xs rounded border border-stone-200 font-serif">
            {suggestion.fiveElementsAnalysis}
          </span>
          {suggestion.tags.map((tag, idx) => (
            <span key={idx} className="px-2 py-1 bg-red-50 text-chinese-red text-xs rounded border border-red-100 font-serif">
              {tag}
            </span>
          ))}
        </div>

        {/* Content Details */}
        <div className="space-y-4">
          {/* Meaning */}
          <div className="flex gap-3">
            <Info className="w-5 h-5 text-chinese-red shrink-0 mt-0.5" />
            <div>
              <h4 className="font-bold text-stone-700 text-sm mb-1 font-serif">寓意解析</h4>
              <p className="text-stone-600 text-sm leading-relaxed text-justify">
                {suggestion.meaning}
              </p>
            </div>
          </div>

          {/* Source */}
          <div className="flex gap-3">
            <BookOpen className="w-5 h-5 text-chinese-red shrink-0 mt-0.5" />
            <div>
              <h4 className="font-bold text-stone-700 text-sm mb-1 font-serif">诗词出处</h4>
              <p className="text-stone-600 text-sm italic font-serif bg-stone-50 p-2 rounded border-l-2 border-chinese-gold">
                “{suggestion.source}”
              </p>
            </div>
          </div>

          {/* Popularity */}
          <div className="flex gap-3">
            <TrendingUp className="w-5 h-5 text-chinese-red shrink-0 mt-0.5" />
            <div>
              <h4 className="font-bold text-stone-700 text-sm mb-1 font-serif">大数据画像</h4>
              <p className="text-stone-600 text-xs leading-relaxed">
                {suggestion.popularity}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NameResultCard;
