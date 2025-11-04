
import type React from 'react';

export interface Tool {
    id: string;
    title: string;
    description: string;
    icon: React.FC<{ className?: string }>;
    actionText: string;
    fileRequirement: 'single' | 'multiple';
    accept: string;
}
