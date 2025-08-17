import React from 'react';
import { TrendingUp, Heart, Share2, Clock } from 'lucide-react';
import { trendingMemes } from '../data/memeTemplates';

export default function TrendingPage() {
  return (
    <div className="min-h-screen bg-black">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-3xl font-bold text-white mb-4">Trending Memes</h1>
          <p className="text-gray-400">Popular memes from the community</p>
        </div>

        {/* Trending Memes */}
        <div className="space-y-6">
          {trendingMemes.map((meme, index) => (
            <div
              key={meme.id}
              className="bg-gray-900 rounded-lg p-4 border border-gray-800"
            >
              <div className="flex items-start space-x-4">
                {/* Rank */}
                <div className="flex-shrink-0">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                    index === 0 ? 'bg-yellow-500 text-black' :
                    index === 1 ? 'bg-gray-400 text-black' :
                    index === 2 ? 'bg-orange-500 text-black' :
                    'bg-gray-700 text-white'
                  }`}>
                    #{index + 1}
                  </div>
                </div>

                {/* Content */}
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="text-lg text-white">{meme.title}</h3>
                    <span className="text-gray-400 text-sm">2h ago</span>
                  </div>
                  
                  <p className="text-gray-400 text-sm mb-3">Template: {meme.template}</p>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-6">
                      <div className="flex items-center space-x-1 text-gray-300 text-sm">
                        <Heart className="w-4 h-4 text-red-500" />
                        <span>{meme.likes}</span>
                      </div>
                      <div className="flex items-center space-x-1 text-gray-300 text-sm">
                        <Share2 className="w-4 h-4 text-blue-500" />
                        <span>{meme.shares}</span>
                      </div>
                    </div>
                    
                    <div className="flex space-x-2">
                      <button className="px-3 py-1 bg-gray-800 text-gray-300 rounded hover:bg-gray-700 transition-colors text-sm">
                        View
                      </button>
                      <button className="px-3 py-1 bg-orange-500 text-white rounded hover:bg-orange-600 transition-colors text-sm">
                        Remix
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}