
import React, { useState, useEffect, useCallback } from 'react';
import { fetchPregnancyInfo } from './services/geminiService';
import type { PregnancyWeekInfo } from './types';
import { InfoCard } from './components/InfoCard';
import { LoadingSpinner } from './components/LoadingSpinner';
import { BabyIcon, BodyIcon, ExerciseIcon, NutritionIcon } from './components/icons';
import { NutritionDetail } from './components/NutritionDetail';
import { AskAIFeature } from './components/AskAIFeature';

const App: React.FC = () => {
  const [week, setWeek] = useState<number>(8);
  const [data, setData] = useState<PregnancyWeekInfo | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [isWeekTransitioning, setIsWeekTransitioning] = useState<boolean>(false);
  const [view, setView] = useState<'main' | 'nutrition'>('main');
  const [isViewTransitioning, setIsViewTransitioning] = useState<boolean>(false);

  const getWeekData = useCallback(async (currentWeek: number) => {
    setIsLoading(true);
    setError(null);
    try {
      const weekData = await fetchPregnancyInfo(currentWeek);
      setData(weekData);
    } catch (err) {
      setError('임신 정보를 불러오는 데 실패했어요. 다시 시도해주세요.');
      console.error(err);
    } finally {
      setIsLoading(false);
      setTimeout(() => setIsWeekTransitioning(false), 50); // Allow fade-in
    }
  }, []);

  useEffect(() => {
    getWeekData(week);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [week]);

  const handleWeekChange = (newWeek: number) => {
    if (newWeek === week) return;
    setIsWeekTransitioning(true);
    setTimeout(() => {
      setWeek(newWeek);
    }, 500); // Duration of fade-out transition
  };

  const handleViewChange = (newView: 'main' | 'nutrition') => {
    if (newView === view) return;
    setIsViewTransitioning(true);
    setTimeout(() => {
        setView(newView);
        setIsViewTransitioning(false);
        window.scrollTo(0, 0);
    }, 300);
  };
  
  const renderMainContent = () => {
    if (isLoading && !data) {
      return <div className="flex justify-center items-center h-96"><LoadingSpinner /></div>;
    }
    if (error) {
      return <div className="text-center text-red-500 p-8">{error}</div>;
    }
    if (data) {
      return (
        <div className={`transition-opacity duration-500 ease-in-out ${isWeekTransitioning ? 'opacity-0' : 'opacity-100'}`}>
          <div className="text-center px-4">
              <h2 className="font-serif text-3xl text-brand-text">{data.babyDevelopment.title}</h2>
              <p className="text-lg text-brand-text-light mt-1">우리 아기는 지금 {data.babyDevelopment.sizeComparison} 크기예요!</p>
          </div>
          <div className="space-y-6 mt-6">
            <InfoCard title={data.babyDevelopment.title} icon={<BabyIcon />}>
              <p className="text-brand-text-light">{data.babyDevelopment.summary}</p>
            </InfoCard>
            <InfoCard title={data.momChanges.title} icon={<BodyIcon />}>
              <p className="text-brand-text-light">{data.momChanges.summary}</p>
            </InfoCard>
            <InfoCard 
              title={data.nutritionGuide.title} 
              icon={<NutritionIcon />}
              isClickable={true}
              onClick={() => handleViewChange('nutrition')}
            >
              <div className="space-y-4">
                <div>
                  <h4 className="font-semibold text-brand-text mb-2">추천 음식</h4>
                  <ul className="list-disc list-inside space-y-1 text-brand-text-light">
                    {data.nutritionGuide.recommendations.map((item, i) => (
                      <li key={i}>{item}</li>
                    ))}
                  </ul>
                </div>
                 <div>
                  <h4 className="font-semibold text-brand-text mb-2 mt-4">주의할 음식</h4>
                  <ul className="list-disc list-inside space-y-1 text-brand-text-light">
                    {data.nutritionGuide.toAvoid.map((item, i) => (
                      <li key={i}>{item}</li>
                    ))}
                  </ul>
                </div>
                <p className="text-sm text-brand-pink font-semibold pt-2 text-center">식단 아이디어 보러가기 →</p>
              </div>
            </InfoCard>
            <InfoCard title={data.exerciseTips.title} icon={<ExerciseIcon />}>
               <div className="space-y-3">
                 {data.exerciseTips.suggestions.map((exercise, i) => (
                   <div key={i}>
                     <h4 className="font-semibold text-brand-text">{exercise.name}</h4>
                     <p className="text-brand-text-light">{exercise.description}</p>
                   </div>
                 ))}
               </div>
            </InfoCard>
          </div>
          <AskAIFeature />
        </div>
      );
    }
    return null;
  }

  return (
    <div className="min-h-screen font-sans bg-beige-50 text-brand-text">
      <header className="text-center py-8 px-4 bg-beige-100/80 backdrop-blur-sm sticky top-0 z-10">
        <h1 className="font-serif text-4xl text-brand-text tracking-tight">나의 임신 여정</h1>
        <p className="text-brand-text-light mt-1">엄마가 되는 당신을 위한 주간 안내서</p>
      </header>
      
      <main className="max-w-2xl mx-auto p-4 pb-32">
        <div className={`bg-white rounded-2xl shadow-sm p-4 sticky top-32 z-10 mb-8 transition-opacity duration-300 ${view === 'nutrition' || isViewTransitioning ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}>
            <label htmlFor="week-slider" className="block text-center font-semibold text-brand-text mb-2">{week}주차</label>
            <input
              id="week-slider"
              type="range"
              min="1"
              max="40"
              value={week}
              onChange={(e) => handleWeekChange(Number(e.target.value))}
              className="w-full h-2 bg-beige-100 rounded-lg appearance-none cursor-pointer accent-brand-pink"
            />
            <div className="flex justify-between text-xs text-brand-text-light mt-1 px-1">
                <span>1</span>
                <span>40</span>
            </div>
        </div>
        
        <div className={`transition-opacity duration-300 ease-in-out ${isViewTransitioning ? 'opacity-0' : 'opacity-100'}`}>
          {view === 'main' && renderMainContent()}
          {view === 'nutrition' && data && (
            <NutritionDetail 
              data={data.nutritionGuide}
              onBack={() => handleViewChange('main')}
              isVisible={view === 'nutrition' && !isViewTransitioning}
            />
          )}
        </div>

      </main>
    </div>
  );
};

export default App;
