export interface OutlineItem {
  id: string;
  level: number;
  text: string;
  page: number;
  confidence: number;
  wordCount: number;
  children?: OutlineItem[];
}

export interface DocumentAnalysis {
  id: string;
  title: string;
  fileName: string;
  outline: OutlineItem[];
  metadata: {
    totalPages: number;
    totalWords: number;
    readingTime: number;
    complexity: 'Simple' | 'Moderate' | 'Complex';
    topics: string[];
    createdAt: string;
    fileSize: number;
  };
  analytics: {
    structureScore: number;
    readabilityScore: number;
    organizationLevel: string;
  };
}

export interface UploadProgress {
  stage: 'uploading' | 'validating' | 'processing' | 'analyzing' | 'complete';
  progress: number;
  message: string;
}