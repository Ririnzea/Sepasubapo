
import React from 'react';

interface FileChipProps {
    fileName: string;
    fileSize: string;
    onRemove: () => void;
}

export const FileChip: React.FC<FileChipProps> = ({ fileName, fileSize, onRemove }) => {
    return (
        <div className="bg-gray-100 border border-gray-200 rounded-lg p-3 flex items-center justify-between animate-fade-in">
            <div className="flex items-center space-x-3 overflow-hidden">
                <div className="flex-shrink-0">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                    </svg>
                </div>
                <div className="truncate">
                    <p className="text-sm font-medium text-gray-800 truncate" title={fileName}>{fileName}</p>
                    <p className="text-xs text-gray-500">{fileSize}</p>
                </div>
            </div>
            <button
                onClick={onRemove}
                className="flex-shrink-0 ml-4 p-1 rounded-full text-gray-400 hover:bg-gray-200 hover:text-gray-600 transition-colors"
                aria-label={`Remove ${fileName}`}
            >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
                </svg>
            </button>
        </div>
    );
};
