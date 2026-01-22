
export interface PregnancyWeekInfo {
  week: number;
  babyDevelopment: {
    title: string;
    sizeComparison: string;
    summary:string;
  };
  momChanges: {
    title: string;
    summary: string;
  };
  nutritionGuide: {
    title: string;
    recommendations: string[];
    toAvoid: string[];
    mealIdeas: {
      breakfast: string[];
      lunch: string[];
      dinner: string[];
    };
  };
  exerciseTips: {
    title: string;
    suggestions: {
      name: string;
      description: string;
    }[];
  };
}
