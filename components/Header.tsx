import React from 'react';

interface HeaderProps {
  onUploadClick: () => void;
  selectedCount: number;
  onMergeClick: () => void;
  onToggleSidebar: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onUploadClick, selectedCount, onMergeClick, onToggleSidebar }) => {
  return (
    <header className="bg-white dark:bg-slate-800 shadow-md sticky top-0 z-20">
      <div className="container mx-auto px-4 md:px-8 py-4 flex justify-between items-center">
        <h1 className="text-xl md:text-2xl font-bold text-blue-600 dark:text-blue-400">
          📄 Flusso PDF Intelligente
        </h1>
        <div className="flex items-center gap-4">
          {selectedCount > 1 && (
             <button
                onClick={onMergeClick}
                className="bg-green-600 hover:bg-green-700 text-white font-bold py-2 px-4 rounded-lg flex items-center gap-2 transition-transform transform hover:scale-105 animate-fade-in"
              >
                <span>🧬</span>
                <span>Unisci ({selectedCount})</span>
            </button>
          )}
          <button
            onClick={onUploadClick}
            className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-lg flex items-center gap-2 transition-transform transform hover:scale-105"
          >
            <span>📤</span>
            <span className="hidden sm:inline">Carica PDF</span>
          </button>
          <button
            onClick={onToggleSidebar}
            className="bg-slate-200 hover:bg-slate-300 dark:bg-slate-700 dark:hover:bg-slate-600 text-slate-800 dark:text-slate-200 font-bold py-2 px-3 rounded-lg transition-colors"
            aria-label="Toggle sidebar"
          >
            <span>🗂️</span>
          </button>
        </div>
      </div>
    </header>
  );
};
