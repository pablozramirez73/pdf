import React, { useState, useEffect } from 'react';
import { WorkflowStatus } from '../types';

interface UpdateStatusModalProps {
    isOpen: boolean;
    onClose: () => void;
    onSubmit: (reason: string) => void;
    newStatus: WorkflowStatus | null;
}

export const UpdateStatusModal: React.FC<UpdateStatusModalProps> = ({ isOpen, onClose, onSubmit, newStatus }) => {
    const [reason, setReason] = useState('');

    useEffect(() => {
        if (isOpen) {
            setReason('');
        }
    }, [isOpen]);

    if (!isOpen) return null;

    const handleSubmit = () => {
        if (reason.trim()) {
            onSubmit(reason);
        }
    };

    return (
        <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50 p-4">
            <div className="bg-white dark:bg-slate-800 rounded-lg shadow-2xl p-6 w-full max-w-md">
                <div className="flex justify-between items-center mb-4">
                    <h2 className="text-xl font-bold text-slate-800 dark:text-slate-100">Aggiorna Stato</h2>
                    <button onClick={onClose} className="text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200 text-2xl">&times;</button>
                </div>
                <p className="text-slate-600 dark:text-slate-300 mb-4">
                    Stai spostando il documento a: <span className="font-semibold text-blue-600 dark:text-blue-400">{newStatus}</span>.
                </p>
                <div>
                    <label htmlFor="change-reason" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                        Motivo della modifica
                    </label>
                    <textarea
                        id="change-reason"
                        value={reason}
                        onChange={(e) => setReason(e.target.value)}
                        className="w-full p-2 border border-slate-300 dark:border-slate-600 rounded-md bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-200 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                        rows={3}
                        placeholder="Es: Approvato dopo revisione finale del team legale."
                    />
                </div>
                <div className="flex justify-end gap-4 pt-6">
                    <button onClick={onClose} className="bg-slate-200 dark:bg-slate-600 text-slate-800 dark:text-slate-200 py-2 px-4 rounded-md hover:bg-slate-300">
                        Annulla
                    </button>
                    <button
                        onClick={handleSubmit}
                        disabled={!reason.trim()}
                        className="bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 disabled:bg-slate-400 disabled:cursor-not-allowed"
                    >
                        Conferma
                    </button>
                </div>
            </div>
        </div>
    );
};
