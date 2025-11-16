import React, { useState, useEffect } from 'react';
import { type Document } from '../types';

interface SplitModalProps {
    isOpen: boolean;
    onClose: () => void;
    onSubmit: (originalDoc: Document, newFileNames: string[]) => void;
    documentToSplit: Document | null;
}

export const SplitModal: React.FC<SplitModalProps> = ({ isOpen, onClose, onSubmit, documentToSplit }) => {
    const [newFileNames, setNewFileNames] = useState('');

    useEffect(() => {
        if (isOpen) {
            setNewFileNames('');
        }
    }, [isOpen]);

    if (!isOpen || !documentToSplit) return null;

    const handleSubmit = () => {
        const names = newFileNames.split('\n').map(name => name.trim()).filter(Boolean);
        if (names.length > 0) {
            onSubmit(documentToSplit, names);
        }
    };

    const parsedNames = newFileNames.split('\n').map(name => name.trim()).filter(Boolean);

    return (
        <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50 p-4">
            <div className="bg-white dark:bg-slate-800 rounded-lg shadow-2xl p-6 w-full max-w-lg">
                <div className="flex justify-between items-center mb-4">
                    <h2 className="text-xl font-bold text-slate-800 dark:text-slate-100">Dividi Documento</h2>
                    <button onClick={onClose} className="text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200 text-2xl">&times;</button>
                </div>
                
                <p className="text-sm text-slate-600 dark:text-slate-400 mb-4">
                    Stai per dividere il documento <span className="font-semibold">{documentToSplit.name}</span>.
                    Inserisci i nomi per i nuovi file, uno per riga.
                </p>

                <div>
                    <label htmlFor="new-files" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                        Nomi dei nuovi documenti
                    </label>
                    <textarea
                        id="new-files"
                        value={newFileNames}
                        onChange={(e) => setNewFileNames(e.target.value)}
                        className="w-full p-2 border border-slate-300 dark:border-slate-600 rounded-md bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-200 focus:ring-2 focus:ring-blue-500"
                        rows={4}
                        placeholder="Capitolo_1.pdf&#10;Appendice_A.pdf&#10;Bibliografia.pdf"
                    />
                </div>

                <div className="flex justify-end gap-4 pt-6">
                    <button onClick={onClose} className="bg-slate-200 dark:bg-slate-600 text-slate-800 dark:text-slate-200 py-2 px-4 rounded-md hover:bg-slate-300">
                        Annulla
                    </button>
                    <button
                        onClick={handleSubmit}
                        disabled={parsedNames.length === 0}
                        className="bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 disabled:bg-slate-400"
                    >
                        Dividi in {parsedNames.length} file
                    </button>
                </div>
            </div>
        </div>
    );
};