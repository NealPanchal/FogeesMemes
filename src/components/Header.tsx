import React from 'react';
import { Home, TrendingUp, Users } from 'lucide-react';

interface HeaderProps {
  currentPage: 'home' | 'editor' | 'trending';
  onPageChange: (page: 'home' | 'editor' | 'trending') => void;
}

export default function Header({ currentPage, onPageChange }: HeaderProps) {
  return (
    <header className="bg-black border-b border-gray-800 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center space-x-3">
            <div className="flex items-center">
              <img
                onClick={() => onPageChange('home')}
                src="/FOGO_LOGO_WHITE.png" 
                alt="FogoChain Logo" 
                className="w-20 h-20 object-contain cursor-pointer hover:opacity-80 transition-opacity"
                style={{ filter: 'brightness(1.2)' }}
              />
            </div>
          </div>
          
          <nav className="flex space-x-4">
            <button
              onClick={() => onPageChange('home')}
              className={`text-sm transition-colors ${
                currentPage === 'home'
                  ? 'text-orange-500'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              Home
            </button>
            <a
              href="https://discord.com/invite/FogoChain"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center space-x-2 px-3 py-1.5 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 transition-colors text-sm font-medium"
            >
              <Users className="w-4 h-4" />
              <span>Join Community</span>
            </a>
          </nav>
        </div>
      </div>
    </header>
  );
}