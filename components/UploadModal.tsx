import React, { useState, useCallback } from 'react';
import { summarizeDocument } from '../services/geminiService';
import { type Document, WorkflowStatus } from '../types';

interface UploadModalProps {
  onClose: () => void;
  onAddDocument: (name: string, summary: string) => void;
}

export const UploadModal: React.FC<UploadModalProps> = ({ onClose, onAddDocument }) => {
  const [file, setFile] = useState<File | null>(null);
  const [summary, setSummary] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string>('');

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = event.target.files?.[0];
    if (selectedFile && selectedFile.type === 'application/pdf') {
      setFile(selectedFile);
      setSummary('');
      setError('');
    } else {
      setFile(null);
      setError('Per favore, seleziona un file PDF valido.');
    }
  };

  const handleSummarize = useCallback(async () => {
    if (!file) return;

    setIsLoading(true);
    setError('');
    try {
      const generatedSummary = await summarizeDocument(file.name);
      setSummary(generatedSummary);
    } catch (err) {
      setError('Errore durante la generazione del riepilogo.');
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  }, [file]);

  const handleAdd = () => {
    if (file && summary) {
      onAddDocument(file.name, summary);
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white dark:bg-slate-800 rounded-lg shadow-2xl p-6 w-full max-w-lg transform transition-all animate-fade-in-up">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-100">Carica un nuovo documento</h2>
          <button onClick={onClose} className="text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200 text-2xl">&times;</button>
        </div>
        
        <div className="space-y-4">
          <div>
            <label htmlFor="file-upload" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">File PDF</label>
            <div className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-slate-300 dark:border-slate-600 border-dashed rounded-md">
                <div className="space-y-1 text-center">
                    <span className="text-4xl">📄</span>
                    <div className="flex text-sm text-slate-600 dark:text-slate-400">
                        <label htmlFor="file-upload" className="relative cursor-pointer bg-white dark:bg-slate-800 rounded-md font-medium text-blue-600 hover:text-blue-500 focus-within:outline-none">
                            <span>Seleziona un file</span>
                            <input id="file-upload" name="file-upload" type="file" className="sr-only" accept=".pdf" onChange={handleFileChange} />
                        </label>
                        <p className="pl-1">o trascinalo qui</p>
                    </div>
                    {file && <p className="text-xs text-slate-500 dark:text-slate-400">{file.name}</p>}
                </div>
            </div>
          </div>

          {error && <p className="text-sm text-red-600 dark:text-red-400">{error}</p>}

          <button
            onClick={handleSummarize}
            disabled={!file || isLoading || !!summary}
            className="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 disabled:bg-slate-400 disabled:cursor-not-allowed flex items-center justify-center gap-2"
          >
            {isLoading ? (
              <>
                <div className="w-4 h-4 border-2 border-t-transparent border-white rounded-full animate-spin"></div>
                <span>Generazione riepilogo...</span>
              </>
            ) : (
              '✨ Genera Riepilogo con AI'
            )}
          </button>

          {summary && (
            <div className="p-4 bg-slate-100 dark:bg-slate-700 rounded-md">
              <h4 className="font-semibold text-slate-800 dark:text-slate-200 mb-2">Riepilogo Generato:</h4>
              <p className="text-sm text-slate-700 dark:text-slate-300">{summary}</p>
            </div>
          )}

          <div className="flex justify-end gap-4 pt-4">
            <button onClick={onClose} className="bg-slate-200 dark:bg-slate-600 text-slate-800 dark:text-slate-200 py-2 px-4 rounded-md hover:bg-slate-300">
              Annulla
            </button>
            <button
              onClick={handleAdd}
              disabled={!file || !summary}
              className="bg-green-600 text-white py-2 px-4 rounded-md hover:bg-green-700 disabled:bg-slate-400"
            >
              Aggiungi al Flusso
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
