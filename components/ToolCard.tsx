
import React from 'react';
import type { Tool } from '../types';

interface ToolCardProps {
    tool: Tool;
    onSelectTool: (tool: Tool) => void;
}

export const ToolCard: React.FC<ToolCardProps> = ({ tool, onSelectTool }) => {
    return (
        <button
            onClick={() => onSelectTool(tool)}
            className="group bg-white p-6 rounded-xl border border-gray-200 hover:border-primary-300 hover:shadow-lg transition-all duration-300 ease-in-out text-left flex items-start space-x-4"
        >
            <div className="flex-shrink-0 bg-primary-50 text-primary p-3 rounded-lg group-hover:bg-primary transition-colors duration-300">
                <tool.icon className="w-8 h-8 text-primary group-hover:text-white transition-colors duration-300" />
            </div>
            <div>
                <h3 className="text-lg font-semibold text-gray-900">{tool.title}</h3>
                <p className="mt-1 text-gray-500">{tool.description}</p>
            </div>
        </button>
    );
};
