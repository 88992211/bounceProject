import React from 'react';

const Loading = () => {
  return (
    <div className="flex items-center justify-center min-h-screen w-full bg-zinc-100 px-4">
      <div className="flex flex-col items-center space-y-4">
        <div
          className="w-16 h-16 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"
          role="status"
          aria-label="Loading spinner"
        ></div>
        <h1 className="text-xl sm:text-2xl font-semibold text-gray-700">
          Loading...
        </h1>
      </div>
    </div>
  );
};

export default Loading;
