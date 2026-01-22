
import React from 'react';
import type { PregnancyWeekInfo } from '../types';
import { BackIcon, NutritionIcon } from './icons';

interface NutritionDetailProps {
  data: PregnancyWeekInfo['nutritionGuide'];
  onBack: () => void;
  isVisible: boolean;
}

const MealSection: React.FC<{title: string; meals: string[]}> = ({ title, meals }) => (
    <div>
        <h4 className="font-semibold text-xl text-brand-text mb-2">{title}</h4>
        <ul className="list-disc list-inside space-y-1 text-brand-text-light">
            {meals.map((item, i) => <li key={i}>{item}</li>)}
        </ul>
    </div>
);

export const NutritionDetail: React.FC<NutritionDetailProps> = ({ data, onBack, isVisible }) => {
  return (
    <div className={`transition-opacity duration-500 ease-in-out ${isVisible ? 'opacity-100' : 'opacity-0'}`}>
        <div className="p-4 mb-6">
            <button onClick={onBack} className="flex items-center gap-2 text-brand-text-light hover:text-brand-text transition-colors">
                <BackIcon />
                <span>주간 요약으로 돌아가기</span>
            </button>
        </div>

        <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
            <div className="p-5 flex items-center space-x-4 border-b border-beige-100">
                <div className="flex-shrink-0 w-10 h-10 bg-brand-pink/50 rounded-full flex items-center justify-center text-brand-pink">
                    <NutritionIcon />
                </div>
                <h3 className="font-serif text-2xl text-brand-text">{data.title}</h3>
            </div>
            <div className="p-5 space-y-6">
                <MealSection title="아침 식사 아이디어" meals={data.mealIdeas.breakfast} />
                <MealSection title="점심 식사 아이디어" meals={data.mealIdeas.lunch} />
                <MealSection title="저녁 식사 아이디어" meals={data.mealIdeas.dinner} />
            </div>
        </div>
    </div>
  );
};