import React from 'react';

interface StatCardProps {
  // Fix: Specify a more precise type for the icon prop. The generic React.ReactElement
  // was too broad, causing a type error in React.cloneElement when adding a
  // className with strict type checking enabled.
  icon: React.ReactElement<React.SVGProps<SVGSVGElement>>;
  title: string;
  value: string | number;
  colorClass: string;
}

const StatCard: React.FC<StatCardProps> = ({ icon, title, value, colorClass }) => {
  return (
    <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md flex items-center">
      <div className={`p-3 rounded-full ${colorClass} text-white mr-4`}>
        {React.cloneElement(icon, { className: 'h-6 w-6' })}
      </div>
      <div>
        <p className="text-sm font-medium text-gray-500 dark:text-gray-400">{title}</p>
        <p className="text-2xl font-bold text-gray-900 dark:text-white">{value}</p>
      </div>
    </div>
  );
};

export default StatCard;
