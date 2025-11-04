
import React from 'react';
import type { Tool } from '../types';
import { ToolCard } from './ToolCard';

interface ToolGridProps {
    tools: Tool[];
    onSelectTool: (tool: Tool) => void;
}

export const ToolGrid: React.FC<ToolGridProps> = ({ tools, onSelectTool }) => {
    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {tools.map(tool => (
                <ToolCard key={tool.id} tool={tool} onSelectTool={onSelectTool} />
            ))}
        </div>
    );
};
