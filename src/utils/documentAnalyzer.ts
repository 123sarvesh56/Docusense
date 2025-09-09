import { DocumentAnalysis, OutlineItem, UploadProgress } from '../types/document';

// Simulate AI processing with realistic delays and progress updates
export async function analyzeDocument(
  file: File,
  onProgress?: (progress: UploadProgress) => void
): Promise<DocumentAnalysis> {
  const stages: UploadProgress[] = [
    { stage: 'uploading', progress: 0, message: 'Uploading document...' },
    { stage: 'validating', progress: 25, message: 'Validating PDF structure...' },
    { stage: 'processing', progress: 50, message: 'Extracting text content...' },
    { stage: 'analyzing', progress: 75, message: 'Analyzing document structure...' },
    { stage: 'complete', progress: 100, message: 'Analysis complete!' }
  ];

  for (const stage of stages) {
    onProgress?.(stage);
    await new Promise(resolve => setTimeout(resolve, 800 + Math.random() * 400));
  }

  // Generate realistic document analysis
  const mockOutline = generateMockOutline();
  const totalWords = mockOutline.reduce((sum, item) => sum + item.wordCount + (item.children?.reduce((childSum, child) => childSum + child.wordCount, 0) || 0), 0);
  const totalPages = Math.max(5, Math.floor(totalWords / 250) + Math.floor(Math.random() * 10));

  return {
    id: Date.now().toString(),
    title: extractTitle(file.name),
    fileName: file.name,
    outline: mockOutline,
    metadata: {
      totalPages,
      totalWords,
      readingTime: Math.ceil(totalWords / 200),
      complexity: determineComplexity(mockOutline, totalWords),
      topics: generateTopics(),
      createdAt: new Date().toISOString(),
      fileSize: file.size
    },
    analytics: {
      structureScore: Math.floor(70 + Math.random() * 25),
      readabilityScore: Math.floor(65 + Math.random() * 30),
      organizationLevel: Math.random() > 0.3 ? 'Well Structured' : 'Moderately Structured'
    }
  };
}

function generateMockOutline(): OutlineItem[] {
  const sections = [
    'Executive Summary',
    'Introduction',
    'Methodology',
    'Results and Analysis',
    'Discussion',
    'Conclusions',
    'References'
  ];

  return sections.map((section, index) => ({
    id: `section-${index}`,
    level: 1,
    text: section,
    page: Math.floor(index * 2.5) + 1,
    confidence: Math.floor(85 + Math.random() * 15),
    wordCount: Math.floor(200 + Math.random() * 300),
    children: Math.random() > 0.4 ? generateSubSections(index) : undefined
  }));
}

function generateSubSections(parentIndex: number): OutlineItem[] {
  const subSections = [
    ['Overview', 'Key Findings', 'Implications'],
    ['Background', 'Problem Statement', 'Objectives'],
    ['Data Collection', 'Analysis Framework', 'Validation'],
    ['Primary Results', 'Secondary Analysis', 'Statistical Significance'],
    ['Interpretation', 'Limitations', 'Future Research'],
    ['Summary', 'Recommendations', 'Final Thoughts']
  ];

  const sections = subSections[parentIndex % subSections.length] || ['Subsection A', 'Subsection B'];
  
  return sections.map((sub, index) => ({
    id: `subsection-${parentIndex}-${index}`,
    level: 2,
    text: sub,
    page: Math.floor(parentIndex * 2.5) + 1 + Math.floor(index / 2),
    confidence: Math.floor(75 + Math.random() * 20),
    wordCount: Math.floor(100 + Math.random() * 200)
  }));
}

function extractTitle(filename: string): string {
  return filename.replace('.pdf', '').replace(/[-_]/g, ' ').replace(/\b\w/g, l => l.toUpperCase());
}

function determineComplexity(outline: OutlineItem[], totalWords: number): 'Simple' | 'Moderate' | 'Complex' {
  const hasSubSections = outline.some(item => item.children && item.children.length > 0);
  if (totalWords > 5000 && hasSubSections) return 'Complex';
  if (totalWords > 2000 || hasSubSections) return 'Moderate';
  return 'Simple';
}

function generateTopics(): string[] {
  const allTopics = [
    'Research', 'Analysis', 'Business Strategy', 'Technology', 'Finance',
    'Marketing', 'Operations', 'Data Science', 'Management', 'Innovation',
    'Sustainability', 'Digital Transformation', 'Quality Assurance'
  ];
  
  const count = 2 + Math.floor(Math.random() * 4);
  return allTopics.sort(() => 0.5 - Math.random()).slice(0, count);
}