import React from 'react';
import {
    Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis,
    AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
    PieChart, Pie, Cell, Legend
} from 'recharts';
import { motion } from 'framer-motion';
import { Shield, AlertTriangle, CheckCircle, Activity } from 'lucide-react';
import { useTranslation } from 'react-i18next';

interface DashboardProps {
    stats: {
        total_scans: number;
        high_risk_count: number;
        medium_risk_count: number;
        low_risk_count: number;
    };
}

const Dashboard: React.FC<DashboardProps> = ({ stats }) => {
    const { t } = useTranslation();

    // Mock data for charts (since backend only provides simple counts for now)
    // In a real scenario, we'd fetch time-series data from the backend.
    const activityData = [
        { name: '00:00', scans: 4 },
        { name: '04:00', scans: 1 },
        { name: '08:00', scans: 12 },
        { name: '12:00', scans: 35 },
        { name: '16:00', scans: 28 },
        { name: '20:00', scans: 15 },
        { name: '23:59', scans: 8 },
    ];

    const radarData = [
        { subject: 'DFA', A: 120, fullMark: 150 },
        { subject: 'CFG', A: 98, fullMark: 150 },
        { subject: '2DFA', A: 86, fullMark: 150 },
        { subject: 'Regex', A: 99, fullMark: 150 },
        { subject: 'Heuristic', A: 85, fullMark: 150 },
        { subject: 'AI', A: 65, fullMark: 150 },
    ];

    const pieData = [
        { name: t('statistics.safe'), value: stats.low_risk_count, color: '#10B981' }, // Emerald-500
        { name: t('statistics.medium_risk'), value: stats.medium_risk_count, color: '#F59E0B' }, // Amber-500
        { name: t('statistics.high_risk'), value: stats.high_risk_count, color: '#EF4444' }, // Red-500
    ];

    return (
        <div className="space-y-8">
            {/* Summary Cards */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                    className="bg-slate-900/50 border border-slate-800 p-6 rounded-2xl flex items-center space-x-4"
                >
                    <div className="p-3 bg-indigo-500/10 rounded-xl text-indigo-400">
                        <Activity className="w-6 h-6" />
                    </div>
                    <div>
                        <p className="text-slate-400 text-sm">{t('statistics.total_scans')}</p>
                        <h3 className="text-2xl font-bold text-white">{stats.total_scans}</h3>
                    </div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="bg-slate-900/50 border border-slate-800 p-6 rounded-2xl flex items-center space-x-4"
                >
                    <div className="p-3 bg-red-500/10 rounded-xl text-red-400">
                        <AlertTriangle className="w-6 h-6" />
                    </div>
                    <div>
                        <p className="text-slate-400 text-sm">{t('statistics.high_risk')}</p>
                        <h3 className="text-2xl font-bold text-white">{stats.high_risk_count}</h3>
                    </div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                    className="bg-slate-900/50 border border-slate-800 p-6 rounded-2xl flex items-center space-x-4"
                >
                    <div className="p-3 bg-amber-500/10 rounded-xl text-amber-400">
                        <Shield className="w-6 h-6" />
                    </div>
                    <div>
                        <p className="text-slate-400 text-sm">{t('statistics.medium_risk')}</p>
                        <h3 className="text-2xl font-bold text-white">{stats.medium_risk_count}</h3>
                    </div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 }}
                    className="bg-slate-900/50 border border-slate-800 p-6 rounded-2xl flex items-center space-x-4"
                >
                    <div className="p-3 bg-emerald-500/10 rounded-xl text-emerald-400">
                        <CheckCircle className="w-6 h-6" />
                    </div>
                    <div>
                        <p className="text-slate-400 text-sm">{t('statistics.safe')}</p>
                        <h3 className="text-2xl font-bold text-white">{stats.low_risk_count}</h3>
                    </div>
                </motion.div>
            </div>

            {/* Charts Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Activity Area Chart */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.5 }}
                    className="bg-slate-900 border border-slate-800 rounded-2xl p-6"
                >
                    <h3 className="text-lg font-bold text-white mb-6">{t('statistics.analysis_volume')}</h3>
                    <div className="h-[300px] w-full">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={activityData}>
                                <defs>
                                    <linearGradient id="colorScans" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#2DD4BF" stopOpacity={0.3} />
                                        <stop offset="95%" stopColor="#2DD4BF" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                                <XAxis dataKey="name" stroke="#64748b" />
                                <YAxis stroke="#64748b" />
                                <Tooltip
                                    contentStyle={{ backgroundColor: '#0f172a', borderColor: '#1e293b', color: '#f8fafc' }}
                                    itemStyle={{ color: '#2DD4BF' }}
                                />
                                <Area type="monotone" dataKey="scans" stroke="#2DD4BF" fillOpacity={1} fill="url(#colorScans)" />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </motion.div>

                {/* Radar Chart */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.6 }}
                    className="bg-slate-900 border border-slate-800 rounded-2xl p-6"
                >
                    <h3 className="text-lg font-bold text-white mb-6">{t('statistics.engine_efficiency')}</h3>
                    <div className="h-[300px] w-full">
                        <ResponsiveContainer width="100%" height="100%">
                            <RadarChart cx="50%" cy="50%" outerRadius="80%" data={radarData}>
                                <PolarGrid stroke="#334155" />
                                <PolarAngleAxis dataKey="subject" tick={{ fill: '#94a3b8' }} />
                                <PolarRadiusAxis angle={30} domain={[0, 150]} tick={false} axisLine={false} />
                                <Radar name="Efficiency" dataKey="A" stroke="#8b5cf6" fill="#8b5cf6" fillOpacity={0.3} />
                                <Tooltip
                                    contentStyle={{ backgroundColor: '#0f172a', borderColor: '#1e293b', color: '#f8fafc' }}
                                />
                            </RadarChart>
                        </ResponsiveContainer>
                    </div>
                </motion.div>

                {/* Pie Chart */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.7 }}
                    className="bg-slate-900 border border-slate-800 rounded-2xl p-6 lg:col-span-2"
                >
                    <h3 className="text-lg font-bold text-white mb-6">{t('statistics.distribution')}</h3>
                    <div className="h-[300px] w-full flex justify-center">
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                                <Pie
                                    data={pieData}
                                    cx="50%"
                                    cy="50%"
                                    innerRadius={80}
                                    outerRadius={120}
                                    paddingAngle={5}
                                    dataKey="value"
                                >
                                    {pieData.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={entry.color} stroke="rgba(0,0,0,0)" />
                                    ))}
                                </Pie>
                                <Tooltip
                                    contentStyle={{ backgroundColor: '#0f172a', borderColor: '#1e293b', color: '#f8fafc' }}
                                />
                                <Legend />
                            </PieChart>
                        </ResponsiveContainer>
                    </div>
                </motion.div>
            </div>
        </div>
    );
};

export default Dashboard;
