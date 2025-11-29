import React, { useState } from 'react';
import { FiveElement, Gender, NameLength, NameRequest } from '../types';
import { FIVE_ELEMENTS_CONFIG } from '../constants';
import { Loader2, Sparkles } from 'lucide-react';

interface Props {
  onSubmit: (data: NameRequest) => void;
  isLoading: boolean;
}

const NameGeneratorForm: React.FC<Props> = ({ onSubmit, isLoading }) => {
  const [surname, setSurname] = useState('');
  const [gender, setGender] = useState<Gender>(Gender.Neutral);
  const [birthDate, setBirthDate] = useState('');
  const [birthTime, setBirthTime] = useState('12:00');
  const [nameLength, setNameLength] = useState<NameLength>(NameLength.Three);
  const [preferredElements, setPreferredElements] = useState<FiveElement[]>([]);

  const toggleElement = (el: FiveElement) => {
    if (preferredElements.includes(el)) {
      setPreferredElements(preferredElements.filter(e => e !== el));
    } else {
      setPreferredElements([...preferredElements, el]);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit({
      surname,
      gender,
      birthDate,
      birthTime,
      nameLength,
      preferredElements,
    });
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white/80 backdrop-blur-md shadow-xl rounded-2xl p-6 md:p-8 border-t-4 border-chinese-red max-w-2xl mx-auto">
      <div className="flex items-center justify-center mb-8">
        <div className="h-px bg-chinese-gold w-12 mr-4"></div>
        <h2 className="text-2xl font-serif font-bold text-chinese-red tracking-widest">八字起名</h2>
        <div className="h-px bg-chinese-gold w-12 ml-4"></div>
      </div>

      <div className="space-y-6">
        {/* Surname */}
        <div>
          <label className="block text-ink-black font-serif font-semibold mb-2">姓氏</label>
          <input
            type="text"
            required
            maxLength={2}
            value={surname}
            onChange={(e) => setSurname(e.target.value)}
            placeholder="请输入姓氏（如：李）"
            className="w-full border-b-2 border-stone-300 bg-transparent py-2 px-1 focus:border-chinese-red focus:outline-none transition-colors text-lg font-serif"
          />
        </div>

        {/* Gender & Length Row */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-ink-black font-serif font-semibold mb-3">性别</label>
            <div className="flex gap-4">
              {Object.values(Gender).map((g) => (
                <button
                  key={g}
                  type="button"
                  onClick={() => setGender(g)}
                  className={`flex-1 py-2 px-4 rounded-lg border transition-all duration-300 font-serif
                    ${gender === g 
                      ? 'bg-chinese-red text-white border-chinese-red shadow-md' 
                      : 'bg-white border-stone-200 text-stone-600 hover:border-chinese-red/50'}`}
                >
                  {g}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-ink-black font-serif font-semibold mb-3">名字长度</label>
            <div className="flex gap-4">
              <button
                type="button"
                onClick={() => setNameLength(NameLength.Two)}
                className={`flex-1 py-2 px-4 rounded-lg border transition-all duration-300 font-serif
                  ${nameLength === NameLength.Two 
                    ? 'bg-chinese-red text-white border-chinese-red shadow-md' 
                    : 'bg-white border-stone-200 text-stone-600 hover:border-chinese-red/50'}`}
              >
                单名 (2字)
              </button>
              <button
                type="button"
                onClick={() => setNameLength(NameLength.Three)}
                className={`flex-1 py-2 px-4 rounded-lg border transition-all duration-300 font-serif
                  ${nameLength === NameLength.Three 
                    ? 'bg-chinese-red text-white border-chinese-red shadow-md' 
                    : 'bg-white border-stone-200 text-stone-600 hover:border-chinese-red/50'}`}
              >
                双名 (3字)
              </button>
            </div>
          </div>
        </div>

        {/* Birth Date & Time */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-ink-black font-serif font-semibold mb-2">出生日期 (公历)</label>
            <input
              type="date"
              required
              value={birthDate}
              onChange={(e) => setBirthDate(e.target.value)}
              className="w-full border-b-2 border-stone-300 bg-transparent py-2 px-1 focus:border-chinese-red focus:outline-none font-serif"
            />
          </div>
          <div>
            <label className="block text-ink-black font-serif font-semibold mb-2">出生时间</label>
            <input
              type="time"
              required
              value={birthTime}
              onChange={(e) => setBirthTime(e.target.value)}
              className="w-full border-b-2 border-stone-300 bg-transparent py-2 px-1 focus:border-chinese-red focus:outline-none font-serif"
            />
          </div>
        </div>

        {/* Elements */}
        <div>
          <label className="block text-ink-black font-serif font-semibold mb-3">
            偏好五行 <span className="text-xs text-stone-500 font-normal">(选填，不选则由AI根据八字自动推荐)</span>
          </label>
          <div className="flex flex-wrap gap-3">
            {FIVE_ELEMENTS_CONFIG.map((el) => {
              const isSelected = preferredElements.includes(el.type);
              return (
                <button
                  key={el.type}
                  type="button"
                  onClick={() => toggleElement(el.type)}
                  className={`
                    relative group flex items-center gap-2 px-4 py-2 rounded-full border transition-all duration-300 font-serif
                    ${isSelected 
                      ? `${el.bg} ${el.color} ${el.border} ring-2 ring-offset-1 ring-${el.color.replace('text-', '')}` 
                      : 'bg-white border-stone-200 text-stone-500 hover:bg-stone-50'}
                  `}
                >
                  <span className="font-bold">{el.icon}</span>
                  <span>{el.type}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={isLoading || !surname || !birthDate}
          className={`
            w-full mt-8 py-4 rounded-xl font-serif text-lg font-bold tracking-widest text-white shadow-lg
            flex items-center justify-center gap-2 transition-all duration-300
            ${isLoading || !surname || !birthDate
              ? 'bg-stone-400 cursor-not-allowed' 
              : 'bg-chinese-red hover:bg-red-700 hover:shadow-xl transform hover:-translate-y-1'}
          `}
        >
          {isLoading ? (
            <>
              <Loader2 className="animate-spin" /> 正在推算天机...
            </>
          ) : (
            <>
              <Sparkles className="w-5 h-5" /> 立即起名
            </>
          )}
        </button>
      </div>
    </form>
  );
};

export default NameGeneratorForm;
