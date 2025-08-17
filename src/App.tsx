import React, { useState } from 'react';
import Header from './components/Header';
import HomePage from './components/HomePage';
import MemeEditor from './components/MemeEditor';
import TrendingPage from './components/TrendingPage';
import { MemeTemplate } from './types/meme';

function App() {
  const [currentPage, setCurrentPage] = useState<'home' | 'editor' | 'trending'>('home');
  const [selectedTemplate, setSelectedTemplate] = useState<MemeTemplate | null>(null);

  const handleSelectTemplate = (template: MemeTemplate) => {
    setSelectedTemplate(template);
    setCurrentPage('editor');
  };

  const handleBackToHome = () => {
    setCurrentPage('home');
    setSelectedTemplate(null);
  };

  return (
    <div className="min-h-screen bg-gray-900">
      <Header currentPage={currentPage} onPageChange={setCurrentPage} />
      
      {currentPage === 'home' && (
        <HomePage onSelectTemplate={handleSelectTemplate} />
      )}
      
      {currentPage === 'editor' && selectedTemplate && (
        <MemeEditor template={selectedTemplate} onBack={handleBackToHome} />
      )}
      
      {currentPage === 'trending' && (
        <TrendingPage />
      )}
    </div>
  );
}

export default App;