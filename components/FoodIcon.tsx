import React from 'react';
import { 
    FruitIcon, 
    VegetableIcon, 
    ProteinIcon, 
    DairyIcon, 
    GrainIcon, 
    HealthyFatIcon, 
    WaterIcon, 
    GenericFoodIcon,
    RawSeafoodIcon,
    DeliMeatIcon,
    HighMercuryFishIcon,
    AlcoholIcon,
    CaffeineIcon,
    UnpasteurizedDairyIcon,
    RawEggsIcon
} from './icons';

interface FoodIconProps {
    category: string;
}

export const FoodIcon: React.FC<FoodIconProps> = ({ category }) => {
    switch (category.toLowerCase()) {
        case 'fruit':
            return <FruitIcon />;
        case 'vegetable':
            return <VegetableIcon />;
        case 'protein':
            return <ProteinIcon />;
        case 'dairy':
            return <DairyIcon />;
        case 'unpasteurized_dairy':
            return <UnpasteurizedDairyIcon />;
        case 'grain':
            return <GrainIcon />;
        case 'healthy_fat':
            return <HealthyFatIcon />;
        case 'water':
            return <WaterIcon />;
        case 'raw_seafood':
            return <RawSeafoodIcon />;
        case 'deli_meat':
            return <DeliMeatIcon/>;
        case 'high_mercury_fish':
            return <HighMercuryFishIcon />;
        case 'alcohol':
            return <AlcoholIcon />;
        case 'caffeine':
            return <CaffeineIcon />;
        case 'raw_eggs':
            return <RawEggsIcon />;
        case 'general':
        default:
            return <GenericFoodIcon />;
    }
};