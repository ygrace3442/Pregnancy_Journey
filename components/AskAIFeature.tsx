
import React, { useState } from 'react';
import { askAI } from '../services/geminiService';
import { LoadingSpinner } from './LoadingSpinner';
import { SparkleIcon } from './icons';

export const AskAIFeature: React.FC = () => {
  const [question, setQuestion] = useState('');
  const [answer, setAnswer] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleAsk = async () => {
    if (!question.trim()) return;
    setIsLoading(true);
    setError('');
    setAnswer('');
    try {
      const response = await askAI(question);
      setAnswer(response);
    } catch (err) {
      setError('죄송해요, 지금은 답변하기 어려워요. 잠시 후 다시 시도해주세요.');
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-sm p-5 mt-6">
      <div className="flex items-center space-x-4">
        <div className="flex-shrink-0 w-10 h-10 bg-brand-pink/50 rounded-full flex items-center justify-center text-brand-pink">
          <SparkleIcon />
        </div>
        <h3 className="font-serif text-2xl text-brand-text">누리에게 질문하기</h3>
      </div>
      <p className="text-brand-text-light mt-2 mb-4">궁금한 점이 있나요? 입덧부터 임신 중 안전한 활동까지, 무엇이든 물어보세요!</p>
      
      <div className="flex flex-col sm:flex-row gap-2">
        <input
          type="text"
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleAsk()}
          placeholder="예: 커피 마셔도 되나요?"
          className="flex-grow w-full px-4 py-2 border border-beige-100 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-pink/50 transition-shadow"
          disabled={isLoading}
        />
        <button
          onClick={handleAsk}
          disabled={isLoading || !question.trim()}
          className="px-6 py-2 bg-brand-pink text-white font-semibold rounded-lg hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isLoading ? '질문 중...' : '질문하기'}
        </button>
      </div>

      {isLoading && (
        <div className="mt-4 flex justify-center">
          <LoadingSpinner />
        </div>
      )}

      {error && <p className="mt-4 text-sm text-red-500">{error}</p>}
      
      {answer && (
        <div className="mt-4 p-4 bg-beige-50 rounded-lg space-y-3">
          {answer.split('\n').map((paragraph, index) => (
              <p key={index} className="text-brand-text-light whitespace-pre-wrap">{paragraph}</p>
          ))}
        </div>
      )}
    </div>
  );
};