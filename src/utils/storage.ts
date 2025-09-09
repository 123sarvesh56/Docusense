import { DocumentAnalysis } from '../types/document';

const STORAGE_KEY = 'docusense-documents';

export function saveDocument(document: DocumentAnalysis): void {
  const documents = getStoredDocuments();
  const updatedDocuments = [document, ...documents.filter(doc => doc.id !== document.id)];
  localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedDocuments));
}

export function getStoredDocuments(): DocumentAnalysis[] {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch (error) {
    console.error('Error loading documents from storage:', error);
    return [];
  }
}

export function deleteDocument(id: string): void {
  const documents = getStoredDocuments();
  const updatedDocuments = documents.filter(doc => doc.id !== id);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedDocuments));
}

export function deleteMultipleDocuments(ids: string[]): void {
  const documents = getStoredDocuments();
  const updatedDocuments = documents.filter(doc => !ids.includes(doc.id));
  localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedDocuments));
}

export function clearAllDocuments(): void {
  localStorage.removeItem(STORAGE_KEY);
}

export function exportDocuments(): void {
  const documents = getStoredDocuments();
  const dataStr = JSON.stringify(documents, null, 2);
  const dataUri = 'data:application/json;charset=utf-8,'+ encodeURIComponent(dataStr);
  
  const exportFileDefaultName = `docusense-export-${new Date().toISOString().split('T')[0]}.json`;
  
  const linkElement = document.createElement('a');
  linkElement.setAttribute('href', dataUri);
  linkElement.setAttribute('download', exportFileDefaultName);
  linkElement.click();
}