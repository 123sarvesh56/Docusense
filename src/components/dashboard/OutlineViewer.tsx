import React, { useState } from 'react';
import { ChevronDown, ChevronRight, FileText, Hash, Eye } from 'lucide-react';
import { OutlineItem } from '../../types/document';

interface OutlineViewerProps {
  outline: OutlineItem[];
  title: string;
}

export function OutlineViewer({ outline, title }: OutlineViewerProps) {
  const [expandedSections, setExpandedSections] = useState<Set<string>>(new Set());

  const toggleSection = (id: string) => {
    const newExpanded = new Set(expandedSections);
    if (newExpanded.has(id)) {
      newExpanded.delete(id);
    } else {
      newExpanded.add(id);
    }
    setExpandedSections(newExpanded);
  };

  const getConfidenceColor = (confidence: number) => {
    if (confidence >= 90) return 'text-emerald-600 bg-emerald-50';
    if (confidence >= 75) return 'text-blue-600 bg-blue-50';
    if (confidence >= 60) return 'text-yellow-600 bg-yellow-50';
    return 'text-red-600 bg-red-50';
  };

  const getLevelIndent = (level: number) => {
    return `${level * 1.5}rem`;
  };

  const renderOutlineItem = (item: OutlineItem) => {
    const hasChildren = item.children && item.children.length > 0;
    const isExpanded = expandedSections.has(item.id);

    return (
      <div key={item.id} className="group">
        <div 
          className="flex items-center py-3 px-4 rounded-lg hover:bg-gray-50 transition-colors cursor-pointer"
          style={{ marginLeft: getLevelIndent(item.level - 1) }}
          onClick={() => hasChildren && toggleSection(item.id)}
        >
          <div className="flex items-center flex-1 min-w-0">
            {hasChildren ? (
              <button className="mr-2 p-1 hover:bg-gray-200 rounded">
                {isExpanded ? (
                  <ChevronDown className="w-4 h-4 text-gray-500" />
                ) : (
                  <ChevronRight className="w-4 h-4 text-gray-500" />
                )}
              </button>
            ) : (
              <div className="w-6 h-6 mr-2 flex items-center justify-center">
                <div className="w-2 h-2 bg-gray-400 rounded-full" />
              </div>
            )}
            
            <div className="flex-1 min-w-0">
              <div className="flex items-center space-x-3">
                <h4 className={`font-medium truncate ${
                  item.level === 1 ? 'text-gray-900 text-lg' : 
                  item.level === 2 ? 'text-gray-800 text-base' : 
                  'text-gray-700 text-sm'
                }`}>
                  {item.text}
                </h4>
                
                <span className={`px-2 py-1 text-xs font-medium rounded-full ${getConfidenceColor(item.confidence)}`}>
                  {item.confidence}%
                </span>
              </div>
              
              <div className="flex items-center space-x-4 mt-1 text-sm text-gray-500">
                <span className="flex items-center">
                  <FileText className="w-3 h-3 mr-1" />
                  Page {item.page}
                </span>
                <span className="flex items-center">
                  <Hash className="w-3 h-3 mr-1" />
                  {item.wordCount.toLocaleString()} words
                </span>
              </div>
            </div>
          </div>
        </div>
        
        {hasChildren && isExpanded && (
          <div className="ml-4">
            {item.children!.map(child => renderOutlineItem(child))}
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-xl border border-white/20">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-gray-800">Document Structure</h2>
        <button className="flex items-center px-4 py-2 text-sm font-medium text-blue-600 bg-blue-50 rounded-lg hover:bg-blue-100 transition-colors">
          <Eye className="w-4 h-4 mr-2" />
          Expand All
        </button>
      </div>
      
      <div className="mb-6 p-4 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl border border-blue-100">
        <h3 className="font-semibold text-gray-800 mb-2">{title}</h3>
        <p className="text-sm text-gray-600">
          Hierarchical outline with confidence scores and page references
        </p>
      </div>
      
      <div className="space-y-1 max-h-96 overflow-y-auto">
        {outline.map(item => renderOutlineItem(item))}
      </div>
      
      <div className="mt-6 pt-4 border-t border-gray-200">
        <div className="flex items-center justify-between text-sm text-gray-600">
          <span>Confidence Legend:</span>
          <div className="flex space-x-4">
            <span className="flex items-center">
              <div className="w-3 h-3 bg-emerald-500 rounded mr-1" />
              90%+
            </span>
            <span className="flex items-center">
              <div className="w-3 h-3 bg-blue-500 rounded mr-1" />
              75-89%
            </span>
            <span className="flex items-center">
              <div className="w-3 h-3 bg-yellow-500 rounded mr-1" />
              60-74%
            </span>
            <span className="flex items-center">
              <div className="w-3 h-3 bg-red-500 rounded mr-1" />
              &lt;60%
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}