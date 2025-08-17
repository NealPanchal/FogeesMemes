import React from 'react';
import { memeTemplates } from '../data/memeTemplates';
import { MemeTemplate } from '../types/meme';

interface HomePageProps {
  onSelectTemplate: (template: MemeTemplate) => void;
}

export default function HomePage({ onSelectTemplate }: HomePageProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-900 relative overflow-hidden">
      {/* Subtle overlay effects */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/30"></div>
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-orange-500/5 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl"></div>
      
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Hero */}
        <div className="text-center mb-20 relative z-10">
          <h1 className="text-5xl md:text-6xl font-bold text-white tracking-tight mb-6">
            FOGEES MEMES
          </h1>
          <p className="text-xl text-gray-300 mb-4 font-medium">DESIGN'S OPTIONAL, CREATIVITY ISN'T</p>
          <button 
            onClick={() => {
              // Use the first template as default when clicking "click to generate"
              const firstTemplate = memeTemplates[0];
              if (firstTemplate) {
                onSelectTemplate(firstTemplate);
              }
            }}
            className="text-lg text-orange-400 font-medium hover:text-orange-300 transition-colors cursor-pointer"
          >
            Click to Generate
          </button>
        </div>
        
        {/* Templates */}
        <div className="relative z-10 mb-20">
          <div className="text-center mb-12">
            <h2 className="text-2xl font-bold text-white mb-2">Choose Your Template</h2>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 md:gap-6">
            {memeTemplates.map((template, index) => (
              <div
                key={template.id}
                onClick={() => onSelectTemplate(template)}
                className="group cursor-pointer relative overflow-hidden rounded-xl bg-gradient-to-br from-gray-800 to-gray-900 border border-gray-700 hover:border-orange-500/50 transition-all duration-300 transform hover:scale-105 hover:shadow-2xl hover:shadow-orange-500/20"
              >
                <div className="aspect-square overflow-hidden relative">
                  <img
                    src={template.url}
                    alt={template.name}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                  />
                  <div className="absolute bottom-0 left-0 right-0 p-3 transform translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                    <div className="flex items-center justify-between">
                      <span className="text-white text-sm font-medium">{template.name}</span>
                    </div>
                  </div>
                </div>
                
              </div>
            ))}
          </div>
        </div>
        {/* Footer */}
        <div className="text-center relative z-10 pt-12 border-t border-gray-800/50">
          <div className="bg-gradient-to-r from-transparent via-gray-800/30 to-transparent p-8 rounded-2xl">
            <h3 className="text-white text-xl font-bold mb-3 flex items-center justify-center">
              CREATED WITH LOVE
            </h3>
            <p className="text-gray-300 text-base">
              <a 
                href="https://x.com/Friscovsky" 
                target="_blank" 
                rel="noopener noreferrer"
                className="hover:text-orange-500 transition-colors font-medium underline decoration-orange-500/30 hover:decoration-orange-500"
              >
                Frisco
              </a>
              <span className="mx-3 text-orange-500">×</span>
               <a 
                href="https://x.com/bro_maxo" 
                target="_blank" 
                rel="noopener noreferrer"
                className="hover:text-orange-500 transition-colors font-medium underline decoration-orange-500/30 hover:decoration-orange-500"
              >
                MaxBro
              </a>
              <span className="mx-3 text-orange-500">×</span>
              <a 
                href="https://x.com/Oreganoflakess" 
                target="_blank" 
                rel="noopener noreferrer"
                className="hover:text-orange-500 transition-colors font-medium underline decoration-orange-500/30 hover:decoration-orange-500"
              >
                Oregano
              </a>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}