import React from 'react';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  title?: string;
}

const Card: React.FC<CardProps> = ({ children, className, title }) => {
  return (
    <div className={`bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 overflow-hidden hover:shadow-md transition-shadow duration-300 ${className}`}>
      {title && <h2 className="text-lg font-bold text-gray-800 dark:text-white mb-4 px-6 pt-5">{title}</h2>}
      <div className={title ? 'px-6 pb-5' : 'p-5'}>
        {children}
      </div>
    </div>
  );
};

export default Card;