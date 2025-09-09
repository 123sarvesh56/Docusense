import React, { useState, useCallback } from 'react';
import { DocumentAnalysis, UploadProgress } from './types/document';
import { analyzeDocument } from './utils/documentAnalyzer';
import { saveDocument, getStoredDocuments } from './utils/storage';
import { useLocalStorage } from './hooks/useLocalStorage';
import { Header } from './components/layout/Header';
import { FileUpload } from './components/upload/FileUpload';
import { DocumentDashboard } from './components/dashboard/DocumentDashboard';
import { DocumentHistory } from './components/history/DocumentHistory';
import { Toast } from './components/ui/Toast';

type View = 'upload' | 'analysis' | 'history';

interface ToastState {
  message: string;
  type: 'success' | 'error' | 'warning';
  isVisible: boolean;
}

function App() {
  const [currentView, setCurrentView] = useState<View>('upload');
  const [currentDocument, setCurrentDocument] = useState<DocumentAnalysis | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [uploadProgress, setUploadProgress] = useState<UploadProgress | null>(null);
  const [documents, setDocuments] = useLocalStorage<DocumentAnalysis[]>('docusense-documents', []);
  const [toast, setToast] = useState<ToastState>({ message: '', type: 'success', isVisible: false });

  const showToast = useCallback((message: string, type: 'success' | 'error' | 'warning') => {
    setToast({ message, type, isVisible: true });
  }, []);

  const hideToast = useCallback(() => {
    setToast(prev => ({ ...prev, isVisible: false }));
  }, []);

  const handleFileSelect = useCallback(async (file: File) => {
    setIsAnalyzing(true);
    setUploadProgress(null);

    try {
      const analysis = await analyzeDocument(file, setUploadProgress);
      
      // Save to storage
      saveDocument(analysis);
      setDocuments(prev => [analysis, ...prev.filter(doc => doc.id !== analysis.id)]);
      
      setCurrentDocument(analysis);
      setCurrentView('analysis');
      showToast('Document analyzed successfully!', 'success');
    } catch (error) {
      console.error('Analysis failed:', error);
      showToast('Failed to analyze document. Please try again.', 'error');
    } finally {
      setIsAnalyzing(false);
      setUploadProgress(null);
    }
  }, [setDocuments, showToast]);

  const handleBackToUpload = useCallback(() => {
    setCurrentView('upload');
    setCurrentDocument(null);
  }, []);

  const handleNavigateToHistory = useCallback(() => {
    setCurrentView('history');
  }, []);

  const handleNavigateToUpload = useCallback(() => {
    setCurrentView('upload');
    setCurrentDocument(null);
  }, []);

  const handleDocumentSelect = useCallback((document: DocumentAnalysis) => {
    setCurrentDocument(document);
    setCurrentView('analysis');
  }, []);

  const handleDocumentsChange = useCallback(() => {
    setDocuments(getStoredDocuments());
  }, [setDocuments]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      <Header 
        currentView={currentView}
        documentsCount={documents.length}
        onNavigate={(view) => view === 'history' ? handleNavigateToHistory() : handleNavigateToUpload()}
      />

      <main className="pt-8">
        {currentView === 'upload' && (
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">
                Transform Documents with{' '}
                <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                  AI Intelligence
                </span>
              </h1>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
                Upload your PDF documents and discover comprehensive structural analysis, 
                readability insights, and intelligent content organization powered by advanced AI.
              </p>
            </div>

            <FileUpload 
              onFileSelect={handleFileSelect}
              uploadProgress={uploadProgress}
              isAnalyzing={isAnalyzing}
            />

            {documents.length > 0 && (
              <div className="mt-16 text-center">
                <button
                  onClick={handleNavigateToHistory}
                  className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-emerald-500 to-teal-600 text-white font-semibold rounded-xl hover:from-emerald-600 hover:to-teal-700 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
                >
                  View {documents.length} Previous Analysis{documents.length !== 1 ? 'es' : ''}
                </button>
              </div>
            )}
          </div>
        )}

        {currentView === 'analysis' && currentDocument && (
          <DocumentDashboard 
            document={currentDocument}
            onBack={handleBackToUpload}
          />
        )}

        {currentView === 'history' && (
          <DocumentHistory
            documents={documents}
            onDocumentSelect={handleDocumentSelect}
            onDocumentsChange={handleDocumentsChange}
            onBack={handleNavigateToUpload}
          />
        )}
      </main>

      <Toast
        message={toast.message}
        type={toast.type}
        isVisible={toast.isVisible}
        onClose={hideToast}
      />
    </div>
  );
}

export default App;