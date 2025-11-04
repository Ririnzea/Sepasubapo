
import React from 'react';
import type { Tool } from './types';

// SVG Icons as React Components
const MergeIcon: React.FC<{ className?: string }> = ({ className = "w-8 h-8" }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4" />
    </svg>
);

const SplitIcon: React.FC<{ className?: string }> = ({ className = "w-8 h-8" }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 10h18M3 14h18" />
    </svg>
);

const CompressIcon: React.FC<{ className?: string }> = ({ className = "w-8 h-8" }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 1v4m0 0h-4m4 0l-5-5" />
    </svg>
);

const PdfToWordIcon: React.FC<{ className?: string }> = ({ className = "w-8 h-8" }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 2v5h5" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M4 12h2.5l1.5 3 1.5-3H12" />
    </svg>
);

const WordToPdfIcon: React.FC<{ className?: string }> = ({ className = "w-8 h-8" }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 2v5h5" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M10 18H8v-2h2a1 1 0 001-1v-1a1 1 0 00-1-1H8V9h3" />
    </svg>
);

const PdfToJpgIcon: React.FC<{ className?: string }> = ({ className = "w-8 h-8" }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
    </svg>
);

export const PDF_TOOLS: Tool[] = [
    {
        id: 'merge-pdf',
        title: 'Merge PDF',
        description: 'Combine multiple PDFs into one single document.',
        icon: MergeIcon,
        actionText: 'Merge PDF',
        fileRequirement: 'multiple',
        accept: '.pdf',
    },
    {
        id: 'split-pdf',
        title: 'Split PDF',
        description: 'Extract one or more pages from your PDF.',
        icon: SplitIcon,
        actionText: 'Split PDF',
        fileRequirement: 'single',
        accept: '.pdf',
    },
    {
        id: 'compress-pdf',
        title: 'Compress PDF',
        description: 'Reduce the file size of your PDF while optimizing for quality.',
        icon: CompressIcon,
        actionText: 'Compress PDF',
        fileRequirement: 'single',
        accept: '.pdf',
    },
    {
        id: 'pdf-to-word',
        title: 'PDF to Word',
        description: 'Convert your PDF files to editable DOCX documents.',
        icon: PdfToWordIcon,
        actionText: 'Convert to Word',
        fileRequirement: 'multiple',
        accept: '.pdf',
    },
    {
        id: 'word-to-pdf',
        title: 'Word to PDF',
        description: 'Convert DOCX documents to PDF files easily.',
        icon: WordToPdfIcon,
        actionText: 'Convert to PDF',
        fileRequirement: 'multiple',
        accept: '.doc,.docx',
    },
    {
        id: 'pdf-to-jpg',
        title: 'PDF to JPG',
        description: 'Extract all images from a PDF or convert pages to JPG.',
        icon: PdfToJpgIcon,
        actionText: 'Convert to JPG',
        fileRequirement: 'single',
        accept: '.pdf',
    },
];
