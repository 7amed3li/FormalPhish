import React, { createContext, useContext, useState, useCallback } from 'react';
import { api, type AnalysisResult } from '../services/api';

interface AnalysisContextType {
    result: AnalysisResult | null;
    loading: boolean;
    error: string | null;
    analyzeContent: (text: string) => Promise<void>;
    clearResult: () => void;
}

const AnalysisContext = createContext<AnalysisContextType | undefined>(undefined);

export const AnalysisProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [result, setResult] = useState<AnalysisResult | null>(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const analyzeContent = useCallback(async (text: string) => {
        setLoading(true);
        setError(null);
        try {
            const data = await api.analyze(text);
            setResult(data);
        } catch (err: any) {
            setError(err.message || 'Analysis failed');
            console.error(err);
        } finally {
            setLoading(false);
        }
    }, []);

    const clearResult = useCallback(() => {
        setResult(null);
        setError(null);
    }, []);

    return (
        <AnalysisContext.Provider value={{ result, loading, error, analyzeContent, clearResult }}>
            {children}
        </AnalysisContext.Provider>
    );
};

export const useAnalysis = () => {
    const context = useContext(AnalysisContext);
    if (context === undefined) {
        throw new Error('useAnalysis must be used within an AnalysisProvider');
    }
    return context;
};
