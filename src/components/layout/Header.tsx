import React from 'react';
import { Brain, FileText, History, Upload } from 'lucide-react';

interface HeaderProps {
  currentView: 'upload' | 'analysis' | 'history';
  documentsCount: number;
  onNavigate: (view: 'upload' | 'history') => void;
}

export function Header({ currentView, documentsCount, onNavigate }: HeaderProps) {
  return (
    <header className="bg-white/90 backdrop-blur-sm border-b border-white/20 sticky top-0 z-40">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-xl flex items-center justify-center">
              <Brain className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                DocuSense
              </h1>
              <p className="text-sm text-gray-600">AI-Powered Document Analysis</p>
            </div>
          </div>
          
          <nav className="flex items-center space-x-2">
            <button
              onClick={() => onNavigate('upload')}
              className={`flex items-center px-4 py-2 rounded-lg transition-all duration-200 ${
                currentView === 'upload' || currentView === 'analysis'
                  ? 'bg-blue-100 text-blue-700 font-medium'
                  : 'text-gray-600 hover:text-gray-800 hover:bg-gray-100'
              }`}
            >
              <Upload className="w-4 h-4 mr-2" />
              Upload
            </button>
            
            <button
              onClick={() => onNavigate('history')}
              className={`flex items-center px-4 py-2 rounded-lg transition-all duration-200 ${
                currentView === 'history'
                  ? 'bg-blue-100 text-blue-700 font-medium'
                  : 'text-gray-600 hover:text-gray-800 hover:bg-gray-100'
              }`}
            >
              <History className="w-4 h-4 mr-2" />
              History ({documentsCount})
            </button>
          </nav>
        </div>
      </div>
    </header>
  );
}