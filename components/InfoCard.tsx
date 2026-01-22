
import React from 'react';

interface InfoCardProps {
  title: string;
  icon: React.ReactNode;
  children: React.ReactNode;
  onClick?: () => void;
  isClickable?: boolean;
}

export const InfoCard: React.FC<InfoCardProps> = ({ title, icon, children, onClick, isClickable }) => {
  const cardClasses = `
    bg-white rounded-2xl shadow-sm overflow-hidden transition-shadow duration-300
    ${isClickable ? 'cursor-pointer hover:shadow-md' : ''}
  `;

  return (
    <div className={cardClasses} onClick={onClick}>
      <div className="p-5 flex items-center space-x-4 border-b border-beige-100">
        <div className="flex-shrink-0 w-10 h-10 bg-brand-pink/50 rounded-full flex items-center justify-center text-brand-pink">
          {icon}
        </div>
        <h3 className="font-serif text-2xl text-brand-text">{title}</h3>
      </div>
      <div className="p-5">
        {children}
      </div>
    </div>
  );
};
