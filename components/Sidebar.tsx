import React, { useState } from 'react';
import { type Space } from '../types';

interface SidebarProps {
  isOpen: boolean;
  spaces: Space[];
  activeSpaceId: string;
  onSelectSpace: (spaceId: string) => void;
  onAddSpace: (name: string) => void;
  onMoveDocumentToSpace: (docId: string, spaceId: string | null) => void;
  allFilesId: string;
}

const SpaceItem: React.FC<{
  spaceId: string | null;
  name: string;
  isActive: boolean;
  icon: string;
  onSelect: () => void;
  onMoveDocumentToSpace: (docId: string, spaceId: string | null) => void;
}> = ({ spaceId, name, isActive, icon, onSelect, onMoveDocumentToSpace }) => {
  const [isDragOver, setIsDragOver] = useState(false);

  const handleDragOver = (e: React.DragEvent<HTMLLIElement>) => {
    e.preventDefault();
    setIsDragOver(true);
  };

  const handleDragLeave = () => {
    setIsDragOver(false);
  };

  const handleDrop = (e: React.DragEvent<HTMLLIElement>) => {
    e.preventDefault();
    setIsDragOver(false);
    const docId = e.dataTransfer.getData('documentId');
    if (docId) {
      onMoveDocumentToSpace(docId, spaceId);
    }
  };

  return (
    <li
      onClick={onSelect}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      className={`flex items-center gap-3 p-2 rounded-lg cursor-pointer transition-all duration-200 ${
        isActive
          ? 'bg-blue-600 text-white'
          : 'hover:bg-slate-200 dark:hover:bg-slate-700'
      } ${
        isDragOver
          ? 'outline-dashed outline-2 outline-offset-2 outline-blue-500'
          : ''
      }`}
    >
      <span className="text-lg">{icon}</span>
      <span className="font-medium">{name}</span>
    </li>
  );
};

export const Sidebar: React.FC<SidebarProps> = ({
  isOpen,
  spaces,
  activeSpaceId,
  onSelectSpace,
  onAddSpace,
  onMoveDocumentToSpace,
  allFilesId
}) => {
  const [newSpaceName, setNewSpaceName] = useState('');

  const handleAddSpace = (e: React.FormEvent) => {
    e.preventDefault();
    if (newSpaceName.trim()) {
      onAddSpace(newSpaceName.trim());
      setNewSpaceName('');
    }
  };

  return (
    <aside
      className={`bg-slate-100 dark:bg-slate-800 shadow-lg transition-all duration-300 ease-in-out flex-shrink-0 flex flex-col ${
        isOpen ? 'w-64 p-4' : 'w-0'
      } overflow-hidden`}
    >
      <h2 className="text-lg font-bold text-slate-800 dark:text-slate-100 mb-4">Spazi di Lavoro</h2>
      <nav className="flex-1">
        <ul className="space-y-2">
          <SpaceItem
            spaceId={allFilesId}
            name="Tutti i file"
            icon="🗂️"
            isActive={activeSpaceId === allFilesId}
            onSelect={() => onSelectSpace(allFilesId)}
            onMoveDocumentToSpace={onMoveDocumentToSpace}
          />
          <hr className="border-slate-300 dark:border-slate-600 my-2" />
          {spaces.map(space => (
            <SpaceItem
              key={space.id}
              spaceId={space.id}
              name={space.name}
              icon="📁"
              isActive={activeSpaceId === space.id}
              onSelect={() => onSelectSpace(space.id)}
              onMoveDocumentToSpace={onMoveDocumentToSpace}
            />
          ))}
        </ul>
      </nav>
      <form onSubmit={handleAddSpace} className="mt-4">
        <input
          type="text"
          value={newSpaceName}
          onChange={e => setNewSpaceName(e.target.value)}
          placeholder="Nuovo spazio..."
          className="w-full p-2 border border-slate-300 dark:border-slate-600 rounded-md bg-white dark:bg-slate-700 text-sm focus:ring-2 focus:ring-blue-500"
        />
        <button type="submit" className="w-full mt-2 bg-blue-600 text-white py-2 rounded-md text-sm font-semibold hover:bg-blue-700 disabled:bg-slate-400">
          Aggiungi Spazio
        </button>
      </form>
    </aside>
  );
};
