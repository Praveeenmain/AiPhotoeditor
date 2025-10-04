
import React from 'react';

export const Loader: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center space-y-4">
      <div className="w-16 h-16 border-4 border-dashed rounded-full animate-spin border-indigo-400"></div>
      <p className="text-gray-300 text-lg">AI is thinking...</p>
      <p className="text-gray-400 text-sm max-w-sm text-center">Your image is being edited. This might take a moment, especially for complex changes.</p>
    </div>
  );
};
