import React from 'react';
import { Loader2 } from 'lucide-react';

const LoadingSpinner: React.FC = () => {
    return (
        <div className="flex justify-center items-center h-full min-h-[200px]">
            <Loader2 className="h-8 w-8 text-cyan-500 animate-spin" />
        </div>
    );
};

export default LoadingSpinner;
