import React, { createContext, useContext, useState, useCallback, useEffect } from 'react';
import { api, type HistoryItem } from '../services/api';

interface HistoryContextType {
    history: HistoryItem[];
    loading: boolean;
    error: string | null;
    refetch: () => Promise<void>;
}

const HistoryContext = createContext<HistoryContextType | undefined>(undefined);

export const HistoryProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [history, setHistory] = useState<HistoryItem[]>([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const fetchHistory = useCallback(async () => {
        setLoading(true);
        try {
            const data = await api.getHistory();
            setHistory(data);
        } catch (err: any) {
            setError(err.message || 'Failed to fetch history');
        } finally {
            setLoading(false);
        }
    }, []);

    // Initial fetch
    useEffect(() => {
        fetchHistory();
    }, [fetchHistory]);

    return (
        <HistoryContext.Provider value={{ history, loading, error, refetch: fetchHistory }}>
            {children}
        </HistoryContext.Provider>
    );
};

export const useHistory = () => {
    const context = useContext(HistoryContext);
    if (context === undefined) {
        throw new Error('useHistory must be used within a HistoryProvider');
    }
    return context;
};
