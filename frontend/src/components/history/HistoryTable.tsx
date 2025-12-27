import React, { useState } from 'react';
import { Search, Filter } from 'lucide-react';
import type { HistoryItem } from '../../types';
import { cn } from '../../utils';
import { useTranslation } from 'react-i18next';

interface HistoryTableProps {
    data: HistoryItem[];
}

const HistoryTable: React.FC<HistoryTableProps> = ({ data }) => {
    const { t } = useTranslation();
    const [search, setSearch] = useState('');
    const [filter, setFilter] = useState<'All' | 'High' | 'Medium' | 'Low'>('All');

    const filteredData = data.filter((item) => {
        const matchesSearch = item.text.toLowerCase().includes(search.toLowerCase());
        const matchesFilter = filter === 'All' || item.level === filter;
        return matchesSearch && matchesFilter;
    });

    const getLevelBadge = (level: string) => {
        const styles = {
            High: 'bg-red-500/10 text-red-400 border-red-500/20',
            Medium: 'bg-yellow-500/10 text-yellow-400 border-yellow-500/20',
            Low: 'bg-green-500/10 text-green-400 border-green-500/20',
        };

        // Translate level
        let translatedLevel = level;
        if (level === 'High') translatedLevel = t('analysis.high_risk_label');
        if (level === 'Medium') translatedLevel = t('analysis.medium_risk_label');
        if (level === 'Low') translatedLevel = t('analysis.safe_label'); // Assuming Low corresponds to Safe or Low Risk

        return (
            <span className={cn('px-2 py-1 rounded text-xs font-medium border', styles[level as keyof typeof styles])}>
                {translatedLevel}
            </span>
        );
    };

    return (
        <div className="space-y-4">
            <div className="flex flex-col sm:flex-row gap-4 justify-between">
                <div className="relative flex-1 max-w-md">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-500 w-4 h-4" />
                    <input
                        type="text"
                        placeholder={t('history.search_placeholder')}
                        className="w-full pl-10 pr-4 py-2 bg-slate-900 border border-slate-800 rounded-lg text-slate-200 focus:ring-2 focus:ring-cyan-500 focus:border-transparent"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />
                </div>
                <div className="flex items-center space-x-2">
                    <Filter className="text-slate-500 w-4 h-4" />
                    <select
                        className="bg-slate-900 border border-slate-800 rounded-lg px-3 py-2 text-slate-200 focus:ring-2 focus:ring-cyan-500"
                        value={filter}
                        onChange={(e) => setFilter(e.target.value as any)}
                    >
                        <option value="All">{t('history.filter_all_risks')}</option>
                        <option value="High">{t('history.filter_high_risk')}</option>
                        <option value="Medium">{t('history.filter_medium_risk')}</option>
                        <option value="Low">{t('history.filter_low_risk')}</option>
                    </select>
                </div>
            </div>

            <div className="bg-slate-900 rounded-xl border border-slate-800 overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm">
                        <thead className="bg-slate-950 text-slate-400">
                            <tr>
                                <th className="px-6 py-3 font-medium">{t('history.table_id')}</th>
                                <th className="px-6 py-3 font-medium">{t('history.message_content')}</th>
                                <th className="px-6 py-3 font-medium">{t('history.table_score')}</th>
                                <th className="px-6 py-3 font-medium">{t('history.risk_level')}</th>
                                <th className="px-6 py-3 font-medium">{t('history.date')}</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-800">
                            {filteredData.length > 0 ? (
                                filteredData.map((item) => (
                                    <tr key={item.id} className="hover:bg-slate-800/50 transition-colors">
                                        <td className="px-6 py-4 font-mono text-slate-500">#{item.id}</td>
                                        <td className="px-6 py-4 max-w-md truncate text-slate-300" title={item.text}>
                                            {item.text}
                                        </td>
                                        <td className="px-6 py-4 font-mono font-bold text-slate-200">{item.score}</td>
                                        <td className="px-6 py-4">{getLevelBadge(item.level)}</td>
                                        <td className="px-6 py-4 text-slate-500">
                                            {new Date(item.timestamp).toLocaleDateString()}
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan={5} className="px-6 py-8 text-center text-slate-500">
                                        {t('history.no_records_matching')}
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default HistoryTable;
