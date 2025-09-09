import React, { useState, useCallback } from 'react';
import { Upload, FileText, AlertCircle } from 'lucide-react';
import { UploadProgress } from '../../types/document';

interface FileUploadProps {
  onFileSelect: (file: File) => void;
  uploadProgress: UploadProgress | null;
  isAnalyzing: boolean;
}

export function FileUpload({ onFileSelect, uploadProgress, isAnalyzing }: FileUploadProps) {
  const [dragActive, setDragActive] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const validateFile = (file: File): string | null => {
    if (file.type !== 'application/pdf') {
      return 'Please upload a PDF file only.';
    }
    if (file.size > 10 * 1024 * 1024) { // 10MB limit
      return 'File size must be less than 10MB.';
    }
    return null;
  };

  const handleFile = useCallback((file: File) => {
    const validationError = validateFile(file);
    if (validationError) {
      setError(validationError);
      return;
    }
    setError(null);
    onFileSelect(file);
  }, [onFileSelect]);

  const handleDrag = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    const files = Array.from(e.dataTransfer.files);
    if (files.length > 0) {
      handleFile(files[0]);
    }
  }, [handleFile]);

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      handleFile(files[0]);
    }
  };

  if (isAnalyzing && uploadProgress) {
    return (
      <div className="w-full max-w-2xl mx-auto">
        <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-8 shadow-xl border border-white/20">
          <div className="text-center mb-6">
            <div className="w-16 h-16 mx-auto bg-gradient-to-r from-blue-500 to-indigo-600 rounded-full flex items-center justify-center mb-4">
              <FileText className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-xl font-semibold text-gray-800 mb-2">
              {uploadProgress.message}
            </h3>
          </div>

          <div className="space-y-4">
            <div className="w-full bg-gray-200 rounded-full h-3">
              <div 
                className="bg-gradient-to-r from-blue-500 to-indigo-600 h-3 rounded-full transition-all duration-500 ease-out"
                style={{ width: `${uploadProgress.progress}%` }}
              />
            </div>
            
            <div className="flex justify-between text-sm text-gray-600">
              <span className="capitalize">{uploadProgress.stage}</span>
              <span>{uploadProgress.progress}%</span>
            </div>
            
            <div className="flex justify-center space-x-2">
              {[...Array(4)].map((_, i) => (
                <div 
                  key={i}
                  className={`w-2 h-2 rounded-full transition-all duration-300 ${
                    i <= Math.floor(uploadProgress.progress / 25) 
                      ? 'bg-blue-500 animate-pulse' 
                      : 'bg-gray-300'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full max-w-2xl mx-auto">
      <div
        className={`relative bg-white/80 backdrop-blur-sm rounded-2xl p-12 shadow-xl border-2 border-dashed transition-all duration-300 ${
          dragActive 
            ? 'border-blue-500 bg-blue-50/50 scale-105' 
            : 'border-gray-300 hover:border-gray-400'
        }`}
        onDragEnter={handleDrag}
        onDragLeave={handleDrag}
        onDragOver={handleDrag}
        onDrop={handleDrop}
      >
        <div className="text-center">
          <div className={`w-20 h-20 mx-auto rounded-full flex items-center justify-center mb-6 transition-all duration-300 ${
            dragActive 
              ? 'bg-gradient-to-r from-blue-500 to-indigo-600 scale-110' 
              : 'bg-gradient-to-r from-gray-400 to-gray-500'
          }`}>
            <Upload className="w-10 h-10 text-white" />
          </div>
          
          <h3 className="text-2xl font-bold text-gray-800 mb-3">
            Upload Your PDF Document
          </h3>
          <p className="text-gray-600 mb-8 max-w-md mx-auto">
            Drag and drop your PDF file here, or click to browse. 
            Our AI will analyze the structure and provide detailed insights.
          </p>
          
          <label className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-semibold rounded-xl hover:from-blue-700 hover:to-indigo-700 transition-all duration-200 cursor-pointer shadow-lg hover:shadow-xl transform hover:-translate-y-1">
            <Upload className="w-5 h-5 mr-2" />
            Select PDF File
            <input
              type="file"
              className="hidden"
              accept=".pdf"
              onChange={handleFileInput}
            />
          </label>
          
          <div className="mt-6 text-sm text-gray-500 space-y-1">
            <p>Maximum file size: 10MB</p>
            <p>Supported format: PDF only</p>
          </div>
        </div>
      </div>

      {error && (
        <div className="mt-4 p-4 bg-red-50 border border-red-200 rounded-xl flex items-center">
          <AlertCircle className="w-5 h-5 text-red-500 mr-3 flex-shrink-0" />
          <p className="text-red-700 text-sm">{error}</p>
        </div>
      )}
    </div>
  );
}