import React from 'react';
import { useStatistics } from '../hooks/useStatistics';
import { useTranslation } from 'react-i18next';
import Dashboard from '../components/statistics/Dashboard';

const Statistics: React.FC = () => {
    const { stats, loading, error } = useStatistics();
    const { t } = useTranslation();

    if (loading) {
        return (
            <div className="flex justify-center items-center h-96">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-neon-teal"></div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="max-w-7xl mx-auto px-4 py-8">
                <div className="bg-red-500/10 border border-red-500/20 rounded-lg p-4 text-red-400 text-center">
                    {t('statistics.error')}
                </div>
            </div>
        );
    }

    return (
        <div className="max-w-7xl mx-auto px-4">
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-white mb-2">{t('statistics.title')}</h1>
                <p className="text-slate-400">{t('statistics.subtitle')}</p>
            </div>

            {stats && <Dashboard stats={stats} />}
        </div>
    );
};

export default Statistics;
