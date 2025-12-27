import React from 'react';
import HistoryTable from '../components/history/HistoryTable';
import LoadingSpinner from '../components/common/LoadingSpinner';
import { useHistory } from '../hooks/useHistory';
import { RefreshCw } from 'lucide-react';

import { useTranslation } from 'react-i18next';

const History: React.FC = () => {
    const { history, loading, error, refetch } = useHistory();
    const { t } = useTranslation();

    return (
        <div className="max-w-6xl mx-auto">
            <div className="flex justify-between items-center mb-8">
                <div>
                    <h1 className="text-3xl font-bold text-white mb-2">{t('history.title')}</h1>
                    <p className="text-slate-400">{t('history.subtitle')}</p>
                </div>
                <button
                    onClick={refetch}
                    className="p-2 bg-slate-800 hover:bg-slate-700 rounded-lg text-slate-300 transition-colors"
                    title={t('history.refresh')}
                >
                    <RefreshCw className="w-5 h-5" />
                </button>
            </div>

            {loading ? (
                <LoadingSpinner />
            ) : error ? (
                <div className="text-center text-red-400 py-12">{error}</div>
            ) : (
                <HistoryTable data={history} />
            )}
        </div>
    );
};

export default History;
