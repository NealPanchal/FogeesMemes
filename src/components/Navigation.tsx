import React from 'react';
import { Home, Edit3 } from 'lucide-react';

interface NavigationProps {
  currentPage: 'main' | 'editor';
  onPageChange: (page: 'main' | 'editor') => void;
}

export default function Navigation({ currentPage, onPageChange }: NavigationProps) {
  return (
    <nav className="bg-white shadow-sm border-b">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex space-x-8">
            <button
              onClick={() => onPageChange('main')}
              className={`inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium transition-colors duration-200 ${
                currentPage === 'main'
                  ? 'border-blue-500 text-gray-900'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              <Home className="w-4 h-4 mr-2" />
              Main Page
            </button>
            <button
              onClick={() => onPageChange('editor')}
              className={`inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium transition-colors duration-200 ${
                currentPage === 'editor'
                  ? 'border-blue-500 text-gray-900'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              <Edit3 className="w-4 h-4 mr-2" />
              Editor
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}