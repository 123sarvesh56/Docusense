import React from 'react';
import { Download, ArrowLeft, Share2 } from 'lucide-react';
import { DocumentAnalysis } from '../../types/document';
import { OutlineViewer } from './OutlineViewer';
import { AnalyticsPanel } from './AnalyticsPanel';

interface DocumentDashboardProps {
  document: DocumentAnalysis;
  onBack: () => void;
}

export function DocumentDashboard({ document, onBack }: DocumentDashboardProps) {
  const handleExport = () => {
    const dataStr = JSON.stringify(document, null, 2);
    const dataUri = 'data:application/json;charset=utf-8,'+ encodeURIComponent(dataStr);
    
    const exportFileDefaultName = `${document.fileName.replace('.pdf', '')}-analysis.json`;
    
    const linkElement = document.createElement('a');
    linkElement.setAttribute('href', dataUri);
    linkElement.setAttribute('download', exportFileDefaultName);
    linkElement.click();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center space-x-4">
            <button
              onClick={onBack}
              className="flex items-center px-4 py-2 text-gray-600 hover:text-gray-800 hover:bg-white/50 rounded-lg transition-all duration-200"
            >
              <ArrowLeft className="w-5 h-5 mr-2" />
              Back to Upload
            </button>
            <div>
              <h1 className="text-3xl font-bold text-gray-800">{document.title}</h1>
              <p className="text-gray-600 mt-1">
                Analyzed on {new Date(document.metadata.createdAt).toLocaleDateString()} • {document.fileName}
              </p>
            </div>
          </div>
          
          <div className="flex space-x-3">
            <button className="flex items-center px-4 py-2 text-blue-600 bg-blue-50 hover:bg-blue-100 rounded-lg transition-colors">
              <Share2 className="w-4 h-4 mr-2" />
              Share
            </button>
            <button
              onClick={handleExport}
              className="flex items-center px-4 py-2 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-lg hover:from-blue-700 hover:to-indigo-700 transition-all duration-200 shadow-lg hover:shadow-xl"
            >
              <Download className="w-4 h-4 mr-2" />
              Export JSON
            </button>
          </div>
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div>
            <OutlineViewer outline={document.outline} title={document.title} />
          </div>
          
          <div>
            <AnalyticsPanel document={document} />
          </div>
        </div>
      </div>
    </div>
  );
}