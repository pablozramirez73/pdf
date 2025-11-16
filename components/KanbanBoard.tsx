import React from 'react';
import { KanbanColumn } from './KanbanColumn';
import { type Document, WorkflowStatus } from '../types';

interface KanbanBoardProps {
  documents: Document[];
  onUpdateDocumentStatus: (docId: string, newStatus: WorkflowStatus) => void;
  onDeleteDocument: (docId: string) => void;
  onShowHistory: (doc: Document) => void;
  onSplitDocument: (doc: Document) => void;
  selectedDocIds: string[];
  onToggleSelection: (docId: string) => void;
}

export const KanbanBoard: React.FC<KanbanBoardProps> = (props) => {
  const { 
    documents, 
    onUpdateDocumentStatus, 
    onDeleteDocument, 
    onShowHistory, 
    onSplitDocument, 
    selectedDocIds, 
    onToggleSelection 
  } = props;
  
  const statuses = Object.values(WorkflowStatus);

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {statuses.map(status => (
        <KanbanColumn
          key={status}
          status={status}
          documents={documents.filter(doc => doc.versions[doc.versions.length - 1].status === status)}
          onUpdateDocumentStatus={onUpdateDocumentStatus}
          onDeleteDocument={onDeleteDocument}
          onShowHistory={onShowHistory}
          onSplitDocument={onSplitDocument}
          selectedDocIds={selectedDocIds}
          onToggleSelection={onToggleSelection}
        />
      ))}
    </div>
  );
};