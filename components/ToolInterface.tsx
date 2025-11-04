import React, { useState, useRef, useCallback, useEffect } from 'react';
import type { Tool } from '../types';
import { FileChip } from './FileChip';

interface ToolInterfaceProps {
    tool: Tool;
    onBack: () => void;
}

const formatBytes = (bytes: number, decimals = 2): string => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const dm = decimals < 0 ? 0 : decimals;
    const sizes = ['Bytes', 'KB', 'MB', 'GB', 'TB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(dm)) + ' ' + sizes[i];
};

export const ToolInterface: React.FC<ToolInterfaceProps> = ({ tool, onBack }) => {
    const [files, setFiles] = useState<File[]>([]);
    const [isProcessing, setIsProcessing] = useState(false);
    const [isDone, setIsDone] = useState(false);
    const [dragActive, setDragActive] = useState(false);
    const [downloadUrl, setDownloadUrl] = useState<string | null>(null);
    const inputRef = useRef<HTMLInputElement>(null);

    const handleFiles = useCallback((newFiles: FileList | null) => {
        if (!newFiles) return;

        const filesArray = Array.from(newFiles);
        if (tool.fileRequirement === 'single') {
            setFiles(filesArray.slice(0, 1));
        } else {
            setFiles(prevFiles => [...prevFiles, ...filesArray]);
        }
    }, [tool.fileRequirement]);

    const handleDrag = (e: React.DragEvent) => {
        e.preventDefault();
        e.stopPropagation();
        if (e.type === "dragenter" || e.type === "dragover") {
            setDragActive(true);
        } else if (e.type === "dragleave") {
            setDragActive(false);
        }
    };

    const handleDrop = (e: React.DragEvent) => {
        e.preventDefault();
        e.stopPropagation();
        setDragActive(false);
        if (e.dataTransfer.files && e.dataTransfer.files[0]) {
            handleFiles(e.dataTransfer.files);
        }
    };

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        handleFiles(e.target.files);
    };

    const removeFile = (index: number) => {
        setFiles(prevFiles => prevFiles.filter((_, i) => i !== index));
    };

    const startProcessing = () => {
        setIsProcessing(true);
        setIsDone(false);
        if (downloadUrl) {
            URL.revokeObjectURL(downloadUrl);
            setDownloadUrl(null);
        }

        // Simulate processing
        setTimeout(() => {
            const originalFileName = files[0]?.name.replace(/\.[^/.]+$/, "") || 'file';
            const dummyContent = `This is the processed result for: ${files.map(f => f.name).join(', ')}\nTool used: ${tool.title}`;
            const blob = new Blob([dummyContent], { type: 'text/plain' });
            const url = URL.createObjectURL(blob);
            
            setDownloadUrl(url);
            setIsProcessing(false);
            setIsDone(true);
        }, 3000);
    };

    const resetState = () => {
        setFiles([]);
        setIsProcessing(false);
        setIsDone(false);
        if (downloadUrl) {
            URL.revokeObjectURL(downloadUrl);
            setDownloadUrl(null);
        }
    };
    
    useEffect(() => {
        // Clean up the object URL on component unmount
        return () => {
            if (downloadUrl) {
                URL.revokeObjectURL(downloadUrl);
            }
        };
    }, [downloadUrl]);

    const renderState = () => {
        if (isProcessing) {
            return (
                <div className="text-center p-8">
                    <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-primary mx-auto"></div>
                    <p className="mt-4 text-lg font-medium text-gray-700">Processing your files...</p>
                    <p className="text-gray-500">Please wait a moment.</p>
                </div>
            );
        }

        if (isDone) {
            return (
                <div className="text-center p-8">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16 text-green-500 mx-auto" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <h3 className="mt-4 text-2xl font-bold text-gray-900">Task Completed!</h3>
                    <p className="mt-2 text-gray-600">Your files have been processed successfully.</p>
                    <div className="mt-6 flex flex-col sm:flex-row justify-center gap-4">
                        <a 
                           href={downloadUrl || '#'} 
                           download={files.length > 0 ? `${tool.id}-${files[0].name.replace(/\.[^/.]+$/, "")}.txt` : `${tool.id}-download.txt`}
                           className={`w-full sm:w-auto bg-primary text-white font-bold py-3 px-6 rounded-lg hover:bg-primary-700 transition-colors flex items-center justify-center gap-2 ${!downloadUrl ? 'opacity-50 cursor-not-allowed' : ''}`}
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                                <path fillRule="evenodd" d="M3 17a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm3.293-7.707a1 1 0 011.414 0L9 10.586V3a1 1 0 112 0v7.586l1.293-1.293a1 1 0 111.414 1.414l-3 3a1 1 0 01-1.414 0l-3-3a1 1 0 010-1.414z" clipRule="evenodd" />
                            </svg>
                            Download Files
                        </a>
                        <button onClick={resetState} className="w-full sm:w-auto bg-gray-200 text-gray-700 font-bold py-3 px-6 rounded-lg hover:bg-gray-300 transition-colors">
                            Process More Files
                        </button>
                    </div>
                </div>
            );
        }

        return (
            <>
                <div 
                    onDragEnter={handleDrag} 
                    onDragLeave={handleDrag} 
                    onDragOver={handleDrag} 
                    onDrop={handleDrop}
                    className={`relative border-2 border-dashed rounded-xl p-8 text-center transition-colors duration-300 ${dragActive ? 'border-primary bg-primary-50' : 'border-gray-300 bg-white'}`}
                >
                    <input
                        ref={inputRef}
                        type="file"
                        multiple={tool.fileRequirement === 'multiple'}
                        accept={tool.accept}
                        onChange={handleFileChange}
                        className="hidden"
                    />
                    <div className="flex flex-col items-center justify-center space-y-4">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                           <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M7 16a4 4 0 01-4-4V7a4 4 0 014-4h2.586a1 1 0 01.707.293l1.414 1.414a1 1 0 00.707.293h4.172a4 4 0 014 4v5a4 4 0 01-4 4H7z" />
                        </svg>
                        <p className="text-gray-500">Drag & drop your files here or</p>
                        <button
                            onClick={() => inputRef.current?.click()}
                            className="bg-primary text-white font-bold py-3 px-6 rounded-lg hover:bg-primary-700 transition-colors"
                        >
                            Select Files
                        </button>
                    </div>
                </div>

                {files.length > 0 && (
                    <div className="mt-8">
                        <h4 className="font-semibold text-gray-700 mb-4">Selected Files:</h4>
                        <div className="space-y-3">
                            {files.map((file, index) => (
                                <FileChip
                                    key={index}
                                    fileName={file.name}
                                    fileSize={formatBytes(file.size)}
                                    onRemove={() => removeFile(index)}
                                />
                            ))}
                        </div>
                        <div className="mt-8 text-center">
                            <button
                                onClick={startProcessing}
                                disabled={files.length === 0}
                                className="w-full sm:w-auto bg-red-600 text-white font-bold py-4 px-10 rounded-lg hover:bg-red-700 transition-colors disabled:bg-gray-300 disabled:cursor-not-allowed"
                            >
                                {tool.actionText}
                            </button>
                        </div>
                    </div>
                )}
            </>
        );
    };

    return (
        <div className="max-w-4xl mx-auto">
            <button onClick={onBack} className="flex items-center space-x-2 text-gray-600 hover:text-gray-900 mb-6 font-semibold">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M12.707 5.293a1 1 0 010 1.414L9.414 10l3.293 3.293a1 1 0 01-1.414 1.414l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
                <span>Back to Tools</span>
            </button>
            <div className="text-center mb-8">
                <div className="inline-block bg-primary-100 text-primary p-4 rounded-xl">
                    <tool.icon className="w-10 h-10" />
                </div>
                <h2 className="text-3xl font-bold mt-4 text-gray-900">{tool.title}</h2>
                <p className="text-gray-600 mt-2">{tool.description}</p>
            </div>
            <div className="bg-white p-6 md:p-8 rounded-2xl shadow-md border border-gray-200">
                {renderState()}
            </div>
        </div>
    );
};