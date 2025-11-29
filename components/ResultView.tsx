import React from 'react';
import { Book, Quote, Info } from 'lucide-react';
import { TranslationResult, Term } from '../types';

interface ResultViewProps {
  result: TranslationResult;
}

export const ResultView: React.FC<ResultViewProps> = ({ result }) => {
  return (
    <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-6 animate-fade-in">
      {/* Main Translation Column */}
      <div className="lg:col-span-8 space-y-6">
        
        {/* Source Text Card */}
        <div className="bg-white p-6 rounded-xl border border-stone-200 shadow-sm">
          <div className="flex items-center gap-2 mb-3 text-stone-400 uppercase tracking-wider text-xs font-semibold">
            <Quote size={12} /> 原文
          </div>
          <p className="font-serif text-lg leading-relaxed text-stone-600 italic whitespace-pre-wrap">
            {result.originalText}
          </p>
        </div>

        {/* Translation Card */}
        <div className="bg-white p-6 rounded-xl border border-stone-200 shadow-md ring-1 ring-stone-900/5">
           <div className="flex items-center gap-2 mb-4 text-stone-900 uppercase tracking-wider text-xs font-bold">
            <Book size={12} /> 译文
          </div>
          <div className="font-serif text-xl leading-loose text-stone-900 whitespace-pre-wrap">
            {result.translatedText}
          </div>
        </div>

      </div>

      {/* Analysis Sidebar */}
      <div className="lg:col-span-4 space-y-6">
        
        {/* Context Note */}
        <div className="bg-stone-100 p-5 rounded-xl border border-stone-200">
          <div className="flex items-center gap-2 mb-3 text-stone-600 font-semibold text-sm">
            <Info size={16} /> 背景与语境
          </div>
          <p className="text-sm text-stone-700 leading-relaxed text-justify">
            {result.contextNote}
          </p>
        </div>

        {/* Terminology List */}
        <div className="bg-white p-5 rounded-xl border border-stone-200 shadow-sm">
          <h3 className="text-sm font-semibold text-stone-900 mb-4 pb-2 border-b border-stone-100">
            关键术语解析
          </h3>
          
          {result.terms.length > 0 ? (
            <div className="space-y-4">
              {result.terms.map((term: Term, index) => (
                <div key={index} className="group">
                  <div className="flex items-baseline justify-between mb-1">
                    <span className="font-medium text-stone-900 text-sm">{term.translation}</span>
                    <span className="text-xs text-stone-500 font-serif italic">{term.original}</span>
                  </div>
                  <p className="text-xs text-stone-600 leading-snug">
                    {term.definition}
                  </p>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-xs text-stone-500 italic">未识别到特定术语。</p>
          )}
        </div>

      </div>
    </div>
  );
};