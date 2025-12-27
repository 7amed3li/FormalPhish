import React, { useMemo } from 'react';
import {
    LineChart,
    Line,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    ReferenceLine
} from 'recharts';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { Activity } from 'lucide-react';

interface EntropyChartProps {
    text: string;
}

const calculateEntropy = (str: string): number => {
    const len = str.length;
    const frequencies = new Map<string, number>();
    for (const char of str) {
        frequencies.set(char, (frequencies.get(char) || 0) + 1);
    }

    let entropy = 0;
    for (const count of frequencies.values()) {
        const p = count / len;
        entropy -= p * Math.log2(p);
    }
    return entropy;
};

const EntropyChart: React.FC<EntropyChartProps> = ({ text }) => {
    const { t } = useTranslation();

    const data = useMemo(() => {
        if (!text) return [];

        const windowSize = 10;
        const points = [];

        for (let i = 0; i <= text.length - windowSize; i += 5) {
            const chunk = text.slice(i, i + windowSize);
            points.push({
                index: i,
                entropy: calculateEntropy(chunk),
                chunk: chunk.replace(/\n/g, '↵')
            });
        }
        return points;
    }, [text]);

    if (!text || text.length < 10) return null;

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-slate-900/50 border border-slate-800 rounded-xl p-4 backdrop-blur-sm"
        >
            <div className="flex items-center justify-between mb-4">
                <div className="flex items-center space-x-2">
                    <Activity className="w-4 h-4 text-purple-400" />
                    <h3 className="text-sm font-mono font-bold text-slate-300 uppercase">
                        {t('forensics.entropy_title')}
                    </h3>
                </div>
                <div className="text-xs font-mono text-slate-500">
                    Shannon Entropy (Bits)
                </div>
            </div>

            <div className="h-[200px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={data}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                        <XAxis
                            dataKey="index"
                            stroke="#475569"
                            tick={{ fontSize: 10 }}
                            tickFormatter={(val) => `Pos ${val}`}
                        />
                        <YAxis
                            stroke="#475569"
                            tick={{ fontSize: 10 }}
                            domain={[0, 8]}
                        />
                        <Tooltip
                            contentStyle={{ backgroundColor: '#0f172a', borderColor: '#1e293b', fontSize: '12px' }}
                            itemStyle={{ color: '#c084fc' }}
                            labelStyle={{ color: '#94a3b8' }}
                            formatter={(value: number) => [value.toFixed(2), 'Entropy']}
                            labelFormatter={(label) => `Position: ${label}`}
                        />
                        <ReferenceLine y={4.5} stroke="#ef4444" strokeDasharray="3 3" label={{ value: 'High Randomness', fill: '#ef4444', fontSize: 10 }} />
                        <Line
                            type="monotone"
                            dataKey="entropy"
                            stroke="#c084fc"
                            strokeWidth={2}
                            dot={false}
                            activeDot={{ r: 4, fill: '#c084fc' }}
                        />
                    </LineChart>
                </ResponsiveContainer>
            </div>
            <p className="text-[10px] text-slate-500 mt-2 font-mono">
                {t('forensics.entropy_desc')}
            </p>
        </motion.div>
    );
};

export default EntropyChart;
