import React from 'react';
import { Loader2 } from 'lucide-react';

interface LoadingSpinnerProps {
  text?: string;
  size?: number;
}

export const LoadingSpinner: React.FC<LoadingSpinnerProps> = ({ text = "Loading...", size = 32 }) => {
  return (
    <div className="flex flex-col items-center justify-center text-gray-400">
      <Loader2 size={size} className="animate-spin text-purple-500 mb-3" />
      <p className="text-sm font-medium animate-pulse">{text}</p>
    </div>
  );
};