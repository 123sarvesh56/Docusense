import React from 'react';
import { BarChart3, Target, BookOpen, Award, Clock, Users, TrendingUp } from 'lucide-react';
import { DocumentAnalysis } from '../../types/document';

interface AnalyticsPanelProps {
  document: DocumentAnalysis;
}

export function AnalyticsPanel({ document }: AnalyticsPanelProps) {
  const getScoreColor = (score: number) => {
    if (score >= 80) return 'text-emerald-600 bg-emerald-50 border-emerald-200';
    if (score >= 60) return 'text-blue-600 bg-blue-50 border-blue-200';
    if (score >= 40) return 'text-yellow-600 bg-yellow-50 border-yellow-200';
    return 'text-red-600 bg-red-50 border-red-200';
  };

  const getComplexityIcon = (complexity: string) => {
    switch (complexity) {
      case 'Simple': return <Award className="w-5 h-5 text-green-500" />;
      case 'Moderate': return <Target className="w-5 h-5 text-yellow-500" />;
      case 'Complex': return <BarChart3 className="w-5 h-5 text-red-500" />;
      default: return <BookOpen className="w-5 h-5 text-gray-500" />;
    }
  };

  return (
    <div className="space-y-6">
      {/* Main Analytics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-xl border border-white/20">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center">
              <TrendingUp className="w-6 h-6 text-blue-600 mr-3" />
              <h3 className="font-semibold text-gray-800">Structure Score</h3>
            </div>
            <span className={`px-3 py-1 rounded-full text-sm font-medium border ${getScoreColor(document.analytics.structureScore)}`}>
              {document.analytics.structureScore}/100
            </span>
          </div>
          
          <div className="w-full bg-gray-200 rounded-full h-3 mb-3">
            <div 
              className="bg-gradient-to-r from-blue-500 to-indigo-600 h-3 rounded-full transition-all duration-1000 ease-out"
              style={{ width: `${document.analytics.structureScore}%` }}
            />
          </div>
          
          <p className="text-sm text-gray-600">
            Measures document organization and hierarchy quality
          </p>
        </div>

        <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-xl border border-white/20">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center">
              <BookOpen className="w-6 h-6 text-emerald-600 mr-3" />
              <h3 className="font-semibold text-gray-800">Readability</h3>
            </div>
            <span className={`px-3 py-1 rounded-full text-sm font-medium border ${getScoreColor(document.analytics.readabilityScore)}`}>
              {document.analytics.readabilityScore}/100
            </span>
          </div>
          
          <div className="w-full bg-gray-200 rounded-full h-3 mb-3">
            <div 
              className="bg-gradient-to-r from-emerald-500 to-teal-600 h-3 rounded-full transition-all duration-1000 ease-out"
              style={{ width: `${document.analytics.readabilityScore}%` }}
            />
          </div>
          
          <p className="text-sm text-gray-600">
            Assesses text clarity and comprehension difficulty
          </p>
        </div>

        <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-xl border border-white/20">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center">
              {getComplexityIcon(document.metadata.complexity)}
              <h3 className="font-semibold text-gray-800 ml-3">Complexity</h3>
            </div>
            <span className={`px-3 py-1 rounded-full text-sm font-medium ${
              document.metadata.complexity === 'Simple' ? 'bg-green-50 text-green-700 border border-green-200' :
              document.metadata.complexity === 'Moderate' ? 'bg-yellow-50 text-yellow-700 border border-yellow-200' :
              'bg-red-50 text-red-700 border border-red-200'
            }`}>
              {document.metadata.complexity}
            </span>
          </div>
          
          <div className="mb-3">
            <div className="text-lg font-bold text-gray-800">
              {document.analytics.organizationLevel}
            </div>
          </div>
          
          <p className="text-sm text-gray-600">
            Overall document complexity assessment
          </p>
        </div>
      </div>

      {/* Document Metadata */}
      <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-xl border border-white/20">
        <h3 className="text-xl font-semibold text-gray-800 mb-6">Document Overview</h3>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          <div className="text-center">
            <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-xl flex items-center justify-center mx-auto mb-3">
              <BookOpen className="w-6 h-6 text-white" />
            </div>
            <div className="text-2xl font-bold text-gray-800">{document.metadata.totalPages}</div>
            <div className="text-sm text-gray-600">Pages</div>
          </div>
          
          <div className="text-center">
            <div className="w-12 h-12 bg-gradient-to-r from-emerald-500 to-teal-600 rounded-xl flex items-center justify-center mx-auto mb-3">
              <Users className="w-6 h-6 text-white" />
            </div>
            <div className="text-2xl font-bold text-gray-800">{document.metadata.totalWords.toLocaleString()}</div>
            <div className="text-sm text-gray-600">Words</div>
          </div>
          
          <div className="text-center">
            <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-pink-600 rounded-xl flex items-center justify-center mx-auto mb-3">
              <Clock className="w-6 h-6 text-white" />
            </div>
            <div className="text-2xl font-bold text-gray-800">{document.metadata.readingTime}</div>
            <div className="text-sm text-gray-600">Min Read</div>
          </div>
          
          <div className="text-center">
            <div className="w-12 h-12 bg-gradient-to-r from-orange-500 to-red-600 rounded-xl flex items-center justify-center mx-auto mb-3">
              <Target className="w-6 h-6 text-white" />
            </div>
            <div className="text-2xl font-bold text-gray-800">{document.metadata.topics.length}</div>
            <div className="text-sm text-gray-600">Topics</div>
          </div>
        </div>
      </div>

      {/* Topics */}
      <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-xl border border-white/20">
        <h3 className="text-xl font-semibold text-gray-800 mb-4">Detected Topics</h3>
        <div className="flex flex-wrap gap-3">
          {document.metadata.topics.map((topic, index) => (
            <span 
              key={index}
              className="px-4 py-2 bg-gradient-to-r from-blue-50 to-indigo-50 text-blue-700 rounded-full text-sm font-medium border border-blue-200 hover:from-blue-100 hover:to-indigo-100 transition-colors"
            >
              {topic}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}