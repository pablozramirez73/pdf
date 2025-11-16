import React from 'react';
import { DocumentCard } from './DocumentCard';
import { type Document, WorkflowStatus } from '../types';

interface KanbanColumnProps {
  status: WorkflowStatus;
  documents: Document[];
  onUpdateDocumentStatus: (docId: string, newStatus: WorkflowStatus) => void;
  onDeleteDocument: (docId: string) => void;
  onShowHistory: (doc: Document) => void;
  onSplitDocument: (doc: Document) => void;
  selectedDocIds: string[];
  onToggleSelection: (docId: string) => void;
}

const statusConfig = {
    [WorkflowStatus.ToReview]: {
        emoji: '👀',
        color: 'bg-blue-500',
        textColor: 'text-blue-800 dark:text-blue-200',
        bgColor: 'bg-blue-100 dark:bg-blue-900/50'
    },
    [WorkflowStatus.InProgress]: {
        emoji: '⏳',
        color: 'bg-yellow-500',
        textColor: 'text-yellow-800 dark:text-yellow-200',
        bgColor: 'bg-yellow-100 dark:bg-yellow-900/50'
    },
    [WorkflowStatus.Approved]: {
        emoji: '✅',
        color: 'bg-green-500',
        textColor: 'text-green-800 dark:text-green-200',
        bgColor: 'bg-green-100 dark:bg-green-900/50'
    },
    [WorkflowStatus.Rejected]: {
        emoji: '❌',
        color: 'bg-red-500',
        textColor: 'text-red-800 dark:text-red-200',
        bgColor: 'bg-red-100 dark:bg-red-900/50'
    }
}

export const KanbanColumn: React.FC<KanbanColumnProps> = (props) => {
    const { status, documents, onUpdateDocumentStatus, onDeleteDocument, onShowHistory, onSplitDocument, selectedDocIds, onToggleSelection } = props;
    const config = statusConfig[status];

    return (
        <div className={`rounded-xl p-4 ${config.bgColor}`}>
            <h2 className={`font-bold text-lg mb-4 flex items-center gap-2 ${config.textColor}`}>
                <span className={`text-xl`}>{config.emoji}</span>
                {status}
                <span className="text-sm font-medium bg-slate-300 dark:bg-slate-700 text-slate-600 dark:text-slate-300 rounded-full px-2 py-0.5">
                    {documents.length}
                </span>
            </h2>
            <div className="space-y-4 h-full">
                {documents.sort((a,b) => b.versions[b.versions.length - 1].date.getTime() - a.versions[a.versions.length - 1].date.getTime()).map(doc => (
                    <DocumentCard 
                        key={doc.id} 
                        document={doc} 
                        onUpdateStatus={onUpdateDocumentStatus}
                        onDelete={onDeleteDocument}
                        onShowHistory={onShowHistory}
                        onSplit={onSplitDocument}
                        isSelected={selectedDocIds.includes(doc.id)}
                        onToggleSelection={onToggleSelection}
                    />
                ))}
            </div>
        </div>
    );
};