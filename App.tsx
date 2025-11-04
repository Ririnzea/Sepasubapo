
import React, { useState } from 'react';
import { Header } from './components/Header';
import { ToolGrid } from './components/ToolGrid';
import { ToolInterface } from './components/ToolInterface';
import { PDF_TOOLS } from './constants';
import type { Tool } from './types';

const App: React.FC = () => {
    const [selectedTool, setSelectedTool] = useState<Tool | null>(null);

    const handleSelectTool = (tool: Tool) => {
        setSelectedTool(tool);
    };

    const handleGoBack = () => {
        setSelectedTool(null);
    };

    return (
        <div className="min-h-screen bg-gray-50 font-sans text-gray-800">
            <Header />
            <main className="container mx-auto px-4 py-8 md:py-12">
                {selectedTool ? (
                    <ToolInterface tool={selectedTool} onBack={handleGoBack} />
                ) : (
                    <>
                        <div className="text-center mb-12">
                            <h1 className="text-4xl md:text-5xl font-bold text-gray-900">
                                The All-in-One PDF Toolkit
                            </h1>
                            <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">
                                Everything you need to work with PDF files, right in your browser. Simple, fast, and free.
                            </p>
                        </div>
                        <ToolGrid tools={PDF_TOOLS} onSelectTool={handleSelectTool} />
                    </>
                )}
            </main>
            <footer className="text-center py-6 text-gray-500 text-sm">
                <p>&copy; {new Date().getFullYear()} Sepasubapo. All rights reserved.</p>
            </footer>
        </div>
    );
};

export default App;
