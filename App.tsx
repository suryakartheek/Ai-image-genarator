import React, { useState, useCallback } from 'react';
import Header from './components/Header';
import Tabs from './components/Tabs';
import LogoMockupGenerator from './components/LogoMockupGenerator';
import ImageEditor from './components/ImageEditor';
import ImageGenerator from './components/ImageGenerator';

type Tab = 'Mockups' | 'Editor' | 'Generator';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<Tab>('Mockups');

  const TABS: Tab[] = ['Mockups', 'Editor', 'Generator'];

  const renderContent = useCallback(() => {
    switch (activeTab) {
      case 'Mockups':
        return <LogoMockupGenerator />;
      case 'Editor':
        return <ImageEditor />;
      case 'Generator':
        return <ImageGenerator />;
      default:
        return <LogoMockupGenerator />;
    }
  }, [activeTab]);

  return (
    <div className="min-h-screen bg-gray-900 text-gray-200 font-sans">
      <Header />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Tabs tabs={TABS} activeTab={activeTab} setActiveTab={setActiveTab} />
        <div className="mt-8 bg-gray-800/50 rounded-2xl shadow-2xl overflow-hidden">
          {renderContent()}
        </div>
      </main>
      <footer className="text-center py-4 text-gray-500 text-sm">
        <p>Powered by Gemini API</p>
      </footer>
    </div>
  );
};

export default App;
