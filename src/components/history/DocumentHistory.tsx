import React, { useState } from 'react';
import { Search, Filter, Download, Trash2, Calendar, FileText, BarChart3, ArrowLeft } from 'lucide-react';
import { DocumentAnalysis } from '../../types/document';
import { deleteDocument, deleteMultipleDocuments, clearAllDocuments, exportDocuments } from '../../utils/storage';

interface DocumentHistoryProps {
  documents: DocumentAnalysis[];
  onDocumentSelect: (document: DocumentAnalysis) => void;
  onDocumentsChange: () => void;
  onBack: () => void;
}

export function DocumentHistory({ documents, onDocumentSelect, onDocumentsChange, onBack }: DocumentHistoryProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState<'date' | 'name' | 'pages' | 'score'>('date');
  const [selectedDocuments, setSelectedDocuments] = useState<Set<string>>(new Set());

  const filteredAndSortedDocuments = documents
    .filter(doc => 
      doc.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      doc.fileName.toLowerCase().includes(searchTerm.toLowerCase())
    )
    .sort((a, b) => {
      switch (sortBy) {
        case 'date':
          return new Date(b.metadata.createdAt).getTime() - new Date(a.metadata.createdAt).getTime();
        case 'name':
          return a.title.localeCompare(b.title);
        case 'pages':
          return b.metadata.totalPages - a.metadata.totalPages;
        case 'score':
          return b.analytics.structureScore - a.analytics.structureScore;
        default:
          return 0;
      }
    });

  const handleSelectDocument = (id: string) => {
    const newSelected = new Set(selectedDocuments);
    if (newSelected.has(id)) {
      newSelected.delete(id);
    } else {
      newSelected.add(id);
    }
    setSelectedDocuments(newSelected);
  };

  const handleDeleteSelected = () => {
    if (selectedDocuments.size > 0) {
      deleteMultipleDocuments(Array.from(selectedDocuments));
      setSelectedDocuments(new Set());
      onDocumentsChange();
    }
  };

  const handleDeleteDocument = (id: string, event: React.MouseEvent) => {
    event.stopPropagation();
    deleteDocument(id);
    onDocumentsChange();
  };

  const handleClearAll = () => {
    if (window.confirm('Are you sure you want to delete all documents? This action cannot be undone.')) {
      clearAllDocuments();
      onDocumentsChange();
    }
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
              Back
            </button>
            <div>
              <h1 className="text-3xl font-bold text-gray-800">Document History</h1>
              <p className="text-gray-600 mt-1">
                {documents.length} document{documents.length !== 1 ? 's' : ''} analyzed
              </p>
            </div>
          </div>
          
          <div className="flex space-x-3">
            <button
              onClick={exportDocuments}
              className="flex items-center px-4 py-2 text-blue-600 bg-blue-50 hover:bg-blue-100 rounded-lg transition-colors"
            >
              <Download className="w-4 h-4 mr-2" />
              Export All
            </button>
            {selectedDocuments.size > 0 && (
              <button
                onClick={handleDeleteSelected}
                className="flex items-center px-4 py-2 text-red-600 bg-red-50 hover:bg-red-100 rounded-lg transition-colors"
              >
                <Trash2 className="w-4 h-4 mr-2" />
                Delete Selected ({selectedDocuments.size})
              </button>
            )}
            <button
              onClick={handleClearAll}
              className="flex items-center px-4 py-2 text-red-600 bg-red-50 hover:bg-red-100 rounded-lg transition-colors"
            >
              <Trash2 className="w-4 h-4 mr-2" />
              Clear All
            </button>
          </div>
        </div>

        {/* Controls */}
        <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-xl border border-white/20 mb-8">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="w-5 h-5 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search documents..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 bg-white border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                />
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <Filter className="w-5 h-5 text-gray-500" />
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as any)}
                  className="px-4 py-3 bg-white border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="date">Sort by Date</option>
                  <option value="name">Sort by Name</option>
                  <option value="pages">Sort by Pages</option>
                  <option value="score">Sort by Score</option>
                </select>
              </div>
            </div>
          </div>
        </div>

        {/* Documents Grid */}
        {filteredAndSortedDocuments.length === 0 ? (
          <div className="text-center py-16">
            <FileText className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-600 mb-2">
              {documents.length === 0 ? 'No documents analyzed yet' : 'No documents match your search'}
            </h3>
            <p className="text-gray-500">
              {documents.length === 0 ? 'Upload your first PDF to get started' : 'Try adjusting your search terms'}
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredAndSortedDocuments.map((doc) => (
              <div
                key={doc.id}
                className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-xl border border-white/20 hover:shadow-2xl transition-all duration-200 cursor-pointer group"
                onClick={() => onDocumentSelect(doc)}
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center">
                    <input
                      type="checkbox"
                      checked={selectedDocuments.has(doc.id)}
                      onChange={() => handleSelectDocument(doc.id)}
                      onClick={(e) => e.stopPropagation()}
                      className="mr-3 w-4 h-4 text-blue-600 rounded focus:ring-blue-500"
                    />
                    <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-xl flex items-center justify-center">
                      <FileText className="w-6 h-6 text-white" />
                    </div>
                  </div>
                  <button
                    onClick={(e) => handleDeleteDocument(doc.id, e)}
                    className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors opacity-0 group-hover:opacity-100"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
                
                <div className="mb-4">
                  <h3 className="font-semibold text-gray-800 mb-1 truncate">{doc.title}</h3>
                  <p className="text-sm text-gray-600 truncate">{doc.fileName}</p>
                </div>
                
                <div className="grid grid-cols-2 gap-4 mb-4">
                  <div className="text-center">
                    <div className="text-lg font-bold text-gray-800">{doc.metadata.totalPages}</div>
                    <div className="text-xs text-gray-600">Pages</div>
                  </div>
                  <div className="text-center">
                    <div className="text-lg font-bold text-gray-800">{doc.analytics.structureScore}</div>
                    <div className="text-xs text-gray-600">Score</div>
                  </div>
                </div>
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center text-sm text-gray-500">
                    <Calendar className="w-4 h-4 mr-1" />
                    {new Date(doc.metadata.createdAt).toLocaleDateString()}
                  </div>
                  <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                    doc.metadata.complexity === 'Simple' ? 'bg-green-50 text-green-700' :
                    doc.metadata.complexity === 'Moderate' ? 'bg-yellow-50 text-yellow-700' :
                    'bg-red-50 text-red-700'
                  }`}>
                    {doc.metadata.complexity}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}