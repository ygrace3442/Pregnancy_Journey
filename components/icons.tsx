
import React from 'react';

const iconProps = {
  className: "w-7 h-7", // Increased size for better visibility in circles
  strokeWidth: 1.5,
  stroke: "currentColor",
  fill: "none",
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

// --- EXISTING ICONS ---

export const BabyIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" {...iconProps} className='w-6 h-6'>
        <path d="M9 12h.01M15 12h.01M12 12h.01M12 12a5 5 0 1 0 5 5" />
        <path d="M16.5 18.5a9 9 0 1 0-9 0" />
        <path d="M3.5 18.5a9 9 0 1 0 9 0" />
    </svg>
);

export const BodyIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" {...iconProps} className='w-6 h-6'>
        <path d="M12 5.592C12 4.074 13.074 3 14.592 3h0a2.408 2.408 0 0 1 2.408 2.408v0" />
        <path d="M12 5.592C12 4.074 10.926 3 9.408 3h0A2.408 2.408 0 0 0 7 5.408v0" />
        <path d="M12 21a2 2 0 0 1-2-2v-2.5a4 4 0 0 1 4 0v2.5a2 2 0 0 1-2 2Z" />
        <path d="M12 16.5V5.592" />
        <path d="M7 5.408a2.408 2.408 0 0 0-2.408 2.408h0a2.408 2.408 0 0 0 2.408 2.408" />
        <path d="M17 5.408a2.408 2.408 0 0 1 2.408 2.408h0a2.408 2.408 0 0 1-2.408 2.408" />
    </svg>
);

export const NutritionIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" {...iconProps} className='w-6 h-6'>
        <path d="M10 3v2.261a4 4 0 0 0 3.996 3.996h0a4 4 0 0 0 3.996-3.996v-2.26" />
        <path d="M14 9.257a4 4 0 0 0-3.996-3.996h0a4 4 0 0 0-3.996 3.996C6.004 10.755 5 12.87 5 15a7 7 0 0 0 14 0c0-2.13-1.004-4.245-1.008-5.743Z" />
    </svg>
);

export const ExerciseIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" {...iconProps} className='w-6 h-6'>
        <path d="M13.5 4.5 21 12l-7.5 7.5" />
        <path d="M3.5 4.5 11 12l-7.5 7.5" />
    </svg>
);

export const BackIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" {...iconProps} className='w-6 h-6'>
        <path d="M15 18l-6-6 6-6" />
    </svg>
);

export const SparkleIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" {...iconProps} className='w-6 h-6'>
        <path d="M9.813 15.904 9 18.75l-.813-2.846a4.5 4.5 0 0 0-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 0 0 3.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 0 0 3.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 0 0-3.09 3.09zM18.259 8.715 18 9.75l-.259-1.035a3.375 3.375 0 0 0-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 0 0 2.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 0 0 2.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 0 0-2.456 2.456zM16.898 20.562l-1.648 1.938.648 1.938a3.375 3.375 0 0 0 2.455 2.455l1.938.648-1.938.648a3.375 3.375 0 0 0-2.455 2.455l-.648 1.938-.648-1.938a3.375 3.375 0 0 0-2.455-2.455l-1.938-.648 1.938-.648a3.375 3.375 0 0 0 2.455-2.455z" />
    </svg>
);

// FIX: Add missing food icons to resolve errors and implement nutrition icon feature.
// --- FOOD ICONS ---

export const FruitIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" {...iconProps} className='w-6 h-6'>
        <path d="M12 2a5 5 0 0 0-5 5c0 2.97 2.03 5.43 4.75 6.02A5.5 5.5 0 0 0 12 22a5.5 5.5 0 0 0 5.25-6.98C19.97 12.43 22 9.97 22 7a5 5 0 0 0-5-5Z"></path>
        <path d="M12 2s-2 2-2 4"></path>
    </svg>
);

export const VegetableIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" {...iconProps} className='w-6 h-6'>
        <path d="M14 21v-4a2 2 0 0 0-2-2h-2a2 2 0 0 0-2 2v4"></path>
        <path d="M14 15V8a2 2 0 0 0-2-2h-2a2 2 0 0 0-2 2v7"></path>
        <path d="M12 6c.2 0 .5-.2.5-.5a2.5 2.5 0 0 0-5 0c0 .3.3.5.5.5Z"></path>
    </svg>
);

export const ProteinIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" {...iconProps} className='w-6 h-6'>
        <path d="M8.2 13.1C5.2 11.2 4 7.6 4 4c0-2.2 1.8-4 4-4s4 1.8 4 4c0 3.6-1.2 7.2-4.2 9.1"></path>
        <path d="M12 17.6c-2.4-1.5-4-4.2-4-7.6 0-4.4 3.6-8 8-8s8 3.6 8 8c0 3.4-1.6 6.1-4 7.6"></path>
    </svg>
);

export const DairyIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" {...iconProps} className='w-6 h-6'>
        <path d="M5 8h14"></path>
        <path d="M5 12h14"></path>
        <path d="m10.5 16.5 1.5 1.5 1.5-1.5"></path>
        <path d="M19 2H5a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2Z"></path>
    </svg>
);

export const UnpasteurizedDairyIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" {...iconProps} className='w-6 h-6'>
        <path d="M5 8h14"></path>
        <path d="M5 12h14"></path>
        <path d="m10.5 16.5 1.5 1.5 1.5-1.5"></path>
        <path d="M19 2H5a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2Z"></path>
        <path d="m16 16-4-4"></path><path d="m12 16 4-4"></path>
    </svg>
);

export const GrainIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" {...iconProps} className='w-6 h-6'>
        <path d="M12.5 8.5C12.5 7 14 5.5 16 5.5s3.5 1.5 3.5 3"></path>
        <path d="M8 8.5C8 7 9.5 5.5 11.5 5.5S15 7 15 8.5"></path>
        <path d="M4.5 8.5C4.5 7 6 5.5 8 5.5s3.5 1.5 3.5 3"></path>
        <path d="M12.5 12.5c0-1.5 1.5-3 3.5-3s3.5 1.5 3.5 3"></path>
        <path d="M8 12.5c0-1.5 1.5-3 3.5-3s3.5 1.5 3.5 3"></path>
        <path d="M4.5 12.5c0-1.5 1.5-3 3.5-3s3.5 1.5 3.5 3"></path>
        <path d="M12.5 16.5c0-1.5 1.5-3 3.5-3s3.5 1.5 3.5 3"></path>
        <path d="M8 16.5c0-1.5 1.5-3 3.5-3s3.5 1.5 3.5 3"></path>
        <path d="M4.5 16.5c0-1.5 1.5-3 3.5-3s3.5 1.5 3.5 3"></path>
        <path d="M20 22a2 2 0 0 0 2-2V8c0-1.1-.9-2-2-2h-1"></path>
        <path d="M4 22a2 2 0 0 1-2-2V8c0-1.1.9-2 2-2h1"></path>
    </svg>
);

export const HealthyFatIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" {...iconProps} className='w-6 h-6'>
        <path d="M12.3 3.3a8.34 8.34 0 0 0-3.56 17.15l.1.13c.32.42.7.81 1.13 1.16.4.32.83.6 1.3.8.3.14.6.25.92.33a5.22 5.22 0 0 0 4.1-1.48c2.4-2.83 2.2-7.25.3-10.27-1.9-3.02-5-4.82-8.3-7.82Z"></path>
        <path d="M12.5 12.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z"></path>
    </svg>
);

export const WaterIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" {...iconProps} className='w-6 h-6'>
        <path d="M12 22a7 7 0 0 0 7-7c0-2-1-3.9-3-5.5s-3.5-4-3.5-6.5a4.5 4.5 0 0 0-9 0C3.5 10 6 13 6 15a7 7 0 0 0 6 7Z"></path>
    </svg>
);

export const GenericFoodIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" {...iconProps} className='w-6 h-6'>
        <path d="M3 12h18"></path>
        <path d="M12 3v18"></path>
        <path d="m19 19-7-7 7-7"></path>
        <path d="m5 19 7-7-7-7"></path>
    </svg>
);

export const RawSeafoodIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" {...iconProps} className='w-6 h-6'>
        <path d="m2 14 4.5-2.5 4.5-2.5 5 2.5 3-1.5 2.5 2.5"></path>
        <path d="m21.5 11.5-2.5-2.5"></path>
        <path d="M4 19.5c-1 0-1.5-.5-1.5-1.5s.5-1.5 1.5-1.5 1.5.5 1.5 1.5-.5 1.5-1.5 1.5Z"></path>
        <path d="M6.5 11.5 2 14"></path><path d="m11 9 4.5 2.5"></path>
        <path d="m18 12.5 2.5 1.5"></path><path d="m15.5 15-3 1.5-5.5-3"></path>
        <path d="m2 16 19-9"></path>
    </svg>
);

export const DeliMeatIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" {...iconProps} className='w-6 h-6'>
        <path d="M20.94 14.12a8.5 8.5 0 0 0-9.46-8.24 8.5 8.5 0 0 0-8.24 9.46A8.5 8.5 0 0 0 11.48 22.9a8.5 8.5 0 0 0 9.46-8.24Z"></path>
        <path d="M8.5 8.5a.5.5 0 0 0 0 1 .5.5 0 0 0 0-1Z"></path>
        <path d="M15.5 15.5a.5.5 0 0 0 0 1 .5.5 0 0 0 0-1Z"></path>
        <path d="M12.5 10.5a.5.5 0 0 0 0 1 .5.5 0 0 0 0-1Z"></path>
        <path d="M9.5 13.5a.5.5 0 0 0 0 1 .5.5 0 0 0 0-1Z"></path>
    </svg>
);

export const HighMercuryFishIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" {...iconProps} className='w-6 h-6'>
        <path d="m2 14 4.5-2.5 4.5-2.5 5 2.5 3-1.5 2.5 2.5"></path>
        <path d="m21.5 11.5-2.5-2.5"></path>
        <path d="M4 19.5c-1 0-1.5-.5-1.5-1.5s.5-1.5 1.5-1.5 1.5.5 1.5 1.5-.5 1.5-1.5 1.5Z"></path>
        <path d="M6.5 11.5 2 14"></path><path d="m11 9 4.5 2.5"></path>
        <path d="m18 12.5 2.5 1.5"></path><path d="m15.5 15-3 1.5-5.5-3"></path>
        <path d="m2 16 19-9"></path>
        <path d="M12 9v4"></path><path d="M12 17h.01"></path>
    </svg>
);

export const AlcoholIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" {...iconProps} className='w-6 h-6'>
        <path d="M8 22h8"></path>
        <path d="M7 10h10"></path>
        <path d="M12 10v12"></path>
        <path d="M12 10a5 5 0 0 0-5-5V2h10v3a5 5 0 0 0-5 5Z"></path>
        <line x1="2" y1="2" x2="22" y2="22"></line>
    </svg>
);

export const CaffeineIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" {...iconProps} className='w-6 h-6'>
        <path d="M17 8H7"></path>
        <path d="M19 12H5"></path>
        <path d="M15 16H9"></path>
        <path d="M10 22v-4.5A2.5 2.5 0 0 1 12.5 15h0A2.5 2.5 0 0 1 15 17.5V22"></path>
        <path d="M6 18H5a3 3 0 0 1-3-3V7a3 3 0 0 1 3-3h14a3 3 0 0 1 3 3v8a3 3 0 0 1-3 3h-1"></path>
    </svg>
);

export const RawEggsIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" {...iconProps} className='w-6 h-6'>
        <path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10Z"></path>
        <path d="m14.5 9.5-5 5"></path><path d="m9.5 9.5 5 5"></path>
    </svg>
);
