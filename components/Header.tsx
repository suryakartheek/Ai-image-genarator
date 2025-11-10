import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="bg-gray-900/80 backdrop-blur-sm sticky top-0 z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="text-center">
            <h1 className="text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-500 sm:text-4xl">
                AI Product & Image Studio
            </h1>
            <p className="mt-2 text-lg text-gray-400">
                Create, Edit, and Generate with the Power of AI
            </p>
        </div>
      </div>
    </header>
  );
};

export default Header;
