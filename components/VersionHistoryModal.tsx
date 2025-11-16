import React from 'react';
import { type Document } from '../types';

interface VersionHistoryModalProps {
    isOpen: boolean;
    onClose: () => void;
    document: Document | null;
}

export const VersionHistoryModal: React.FC<VersionHistoryModalProps> = ({ isOpen, onClose, document }) => {
    if (!isOpen || !document) return null;

    const reversedVersions = [...document.versions].reverse();

    return (
        <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50 p-4">
            <div className="bg-white dark:bg-slate-800 rounded-lg shadow-2xl p-6 w-full max-w-2xl max-h-[90vh] flex flex-col">
                <div className="flex justify-between items-center mb-4 flex-shrink-0">
                    <div>
                        <h2 className="text-xl font-bold text-slate-800 dark:text-slate-100">Cronologia Versioni</h2>
                        <p className="text-sm text-slate-600 dark:text-slate-400 break-all">{document.name}</p>
                    </div>
                    <button onClick={onClose} className="text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200 text-2xl">&times;</button>
                </div>
                
                <div className="overflow-y-auto space-y-4 pr-2">
                    {reversedVersions.map((version, index) => (
                        <div key={version.versionNumber} className={`p-4 rounded-lg border-l-4 ${index === 0 ? 'bg-blue-50 dark:bg-blue-900/50 border-blue-500' : 'bg-slate-50 dark:bg-slate-700/50 border-slate-400'}`}>
                            <div className="flex justify-between items-center mb-2">
                                <div className="flex items-center gap-3">
                                    <span className={`text-sm font-bold px-3 py-1 rounded-full ${index === 0 ? 'bg-blue-200 text-blue-800 dark:bg-blue-800 dark:text-blue-100' : 'bg-slate-200 text-slate-800 dark:bg-slate-600 dark:text-slate-100'}`}>
                                        v{version.versionNumber}
                                    </span>
                                    <span className="font-semibold text-slate-800 dark:text-slate-200">{version.status}</span>
                                </div>
                                <span className="text-xs text-slate-500 dark:text-slate-400">
                                    {version.date.toLocaleString('it-IT')}
                                </span>
                            </div>
                            <p className="text-sm text-slate-700 dark:text-slate-300 italic">
                                "{version.changeReason}"
                            </p>
                        </div>
                    ))}
                </div>

                <div className="flex justify-end pt-6 flex-shrink-0">
                    <button onClick={onClose} className="bg-slate-200 dark:bg-slate-600 text-slate-800 dark:text-slate-200 py-2 px-4 rounded-md hover:bg-slate-300">
                        Chiudi
                    </button>
                </div>
            </div>
        </div>
    );
};
