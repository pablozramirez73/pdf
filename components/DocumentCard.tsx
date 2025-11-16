import React, { useState, useRef, useEffect } from 'react';
import { type Document, WorkflowStatus } from '../types';

interface DocumentCardProps {
  document: Document;
  onUpdateStatus: (docId: string, newStatus: WorkflowStatus) => void;
  onDelete: (docId: string) => void;
  onShowHistory: (doc: Document) => void;
  onSplit: (doc: Document) => void;
  isSelected: boolean;
  onToggleSelection: (docId: string) => void;
}

export const DocumentCard: React.FC<DocumentCardProps> = ({ document, onUpdateStatus, onDelete, onShowHistory, onSplit, isSelected, onToggleSelection }) => {
  const { id, name, versions } = document;
  const latestVersion = versions[versions.length - 1];
  const { summary, status, date } = latestVersion;

  const [isMenuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  const statuses = Object.values(WorkflowStatus);
  const currentIndex = statuses.indexOf(status);

  const canMoveBack = currentIndex > 0;
  const canMoveForward = currentIndex < statuses.length - 1;

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setMenuOpen(false);
      }
    };
    window.document.addEventListener('mousedown', handleClickOutside);
    return () => window.document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const moveBack = () => onUpdateStatus(id, statuses[currentIndex - 1]);
  const moveForward = () => onUpdateStatus(id, statuses[currentIndex + 1]);

  const handleDragStart = (e: React.DragEvent<HTMLDivElement>) => {
    e.dataTransfer.setData('documentId', id);
    e.dataTransfer.effectAllowed = 'move';
  };

  return (
    <div 
      draggable="true"
      onDragStart={handleDragStart}
      className={`bg-white dark:bg-slate-800 rounded-lg shadow-md p-4 border-l-4 ${isSelected ? 'border-green-500' : 'border-blue-500 dark:border-blue-400'} hover:shadow-xl transition-all duration-300 flex flex-col cursor-grab active:cursor-grabbing`}
    >
      <div className="flex justify-between items-start gap-2">
        <div className="flex items-start gap-3">
          <input 
            type="checkbox"
            checked={isSelected}
            onChange={() => onToggleSelection(id)}
            className="mt-1 h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500 cursor-pointer"
          />
          <h3 className="font-bold text-md text-slate-900 dark:text-white break-all">{name}</h3>
        </div>
        <div className="flex items-center gap-2">
            <span className="text-xs font-semibold bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 px-2 py-0.5 rounded-full">
                v{versions.length}
            </span>
            <div className="relative" ref={menuRef}>
                <button onClick={() => setMenuOpen(prev => !prev)} className="text-slate-500 hover:text-slate-800 dark:hover:text-slate-200 transition-colors p-1 rounded-full">
                  ⋮
                </button>
                {isMenuOpen && (
                    <div className="absolute right-0 mt-2 w-48 bg-white dark:bg-slate-700 rounded-md shadow-lg z-20 border border-slate-200 dark:border-slate-600">
                        <a onClick={() => { onShowHistory(document); setMenuOpen(false); }} className="flex items-center gap-2 px-4 py-2 text-sm text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-600 cursor-pointer"><span>📜</span> Cronologia</a>
                        <a onClick={() => { onSplit(document); setMenuOpen(false); }} className="flex items-center gap-2 px-4 py-2 text-sm text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-600 cursor-pointer"><span>✂️</span> Dividi</a>
                        <hr className="border-slate-200 dark:border-slate-600"/>
                        <a onClick={() => onDelete(id)} className="flex items-center gap-2 px-4 py-2 text-sm text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/50 cursor-pointer"><span>🗑️</span> Elimina</a>
                    </div>
                )}
            </div>
        </div>
      </div>
      <p className="text-sm text-slate-600 dark:text-slate-400 mt-2 mb-4 flex-grow pl-7">
        {summary}
      </p>
      <div className="text-xs text-slate-400 dark:text-slate-500 mb-4 pl-7">
        Ultima modifica: {date.toLocaleDateString('it-IT')} {date.toLocaleTimeString('it-IT')}
      </div>
      <div className="flex justify-between items-center mt-auto">
        <button 
          onClick={moveBack} 
          disabled={!canMoveBack}
          className="px-3 py-1 text-sm bg-slate-200 dark:bg-slate-700 rounded-md hover:bg-slate-300 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          ⬅️ Indietro
        </button>
        <button 
          onClick={moveForward} 
          disabled={!canMoveForward}
          className="px-3 py-1 text-sm bg-slate-200 dark:bg-slate-700 rounded-md hover:bg-slate-300 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Avanti ➡️
        </button>
      </div>
    </div>
  );
};
