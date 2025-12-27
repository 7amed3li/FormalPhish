import React, { createContext, useContext, useState, useCallback, useEffect } from 'react';
import { api, type Stats } from '../services/api';

interface StatisticsContextType {
    stats: Stats | null;
    loading: boolean;
    error: string | null;
    fetchStats: () => Promise<void>;
}

const StatisticsContext = createContext<StatisticsContextType | undefined>(undefined);

export const StatisticsProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [stats, setStats] = useState<Stats | null>(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const fetchStats = useCallback(async () => {
        setLoading(true);
        try {
            const data = await api.getStatistics();
            setStats(data);
        } catch (err: any) {
            setError(err.message || 'Failed to fetch statistics');
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        fetchStats();
    }, [fetchStats]);

    return (
        <StatisticsContext.Provider value={{ stats, loading, error, fetchStats }}>
            {children}
        </StatisticsContext.Provider>
    );
};

export const useStatistics = () => {
    const context = useContext(StatisticsContext);
    if (context === undefined) {
        throw new Error('useStatistics must be used within a StatisticsProvider');
    }
    return context;
};
