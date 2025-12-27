import React, { useEffect, useState } from 'react';
import { AlertTriangle, AlertOctagon, ShieldCheck } from 'lucide-react';
import { motion, useSpring, useTransform, animate } from 'framer-motion';
import type { AnalysisResult } from '../../types';
import { cn } from '../../utils';
import { useTranslation } from 'react-i18next';

interface ResultDisplayProps {
    result: AnalysisResult;
}

const AnimatedCounter = ({ value }: { value: number }) => {
    const count = useSpring(0, { duration: 2000, bounce: 0 });
    const rounded = useTransform(count, (latest) => Math.round(latest));
    const [displayValue, setDisplayValue] = useState(0);

    useEffect(() => {
        const controls = animate(count, value, { duration: 1.5, ease: "circOut" });
        return controls.stop;
    }, [value]);

    useEffect(() => {
        return rounded.on("change", (v) => setDisplayValue(v));
    }, [rounded]);

    return <span>{displayValue}</span>;
};

const ResultDisplay: React.FC<ResultDisplayProps> = ({ result }) => {
    const { t } = useTranslation();

    const getLevelConfig = (level: string) => {
        switch (level) {
            case 'High':
                return {
                    color: 'text-red-500',
                    bg: 'bg-red-500/10',
                    border: 'border-red-500/50',
                    shadow: 'shadow-[0_0_30px_-5px_rgba(239,68,68,0.4)]',
                    icon: AlertOctagon,
                    label: t('analysis.high_risk_label'),
                };
            case 'Medium':
                return {
                    color: 'text-yellow-500',
                    bg: 'bg-yellow-500/10',
                    border: 'border-yellow-500/50',
                    shadow: 'shadow-[0_0_30px_-5px_rgba(234,179,8,0.4)]',
                    icon: AlertTriangle,
                    label: t('analysis.medium_risk_label'),
                };
            default:
                return {
                    color: 'text-neon-teal',
                    bg: 'bg-neon-teal/10',
                    border: 'border-neon-teal/50',
                    shadow: 'shadow-[0_0_30px_-5px_rgba(45,212,191,0.4)]',
                    icon: ShieldCheck,
                    label: t('analysis.safe_label'),
                };
        }
    };

    const config = getLevelConfig(result.level);
    const Icon = config.icon;

    return (
        <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ type: "spring", duration: 0.8 }}
            className={cn(
                'relative p-8 rounded-2xl border-2 mb-8 overflow-hidden',
                config.bg,
                config.border,
                config.shadow
            )}
        >
            {/* Background Pulse Effect */}
            <motion.div
                className={cn("absolute inset-0 opacity-20", config.bg)}
                animate={{ opacity: [0.1, 0.3, 0.1] }}
                transition={{ duration: 2, repeat: Infinity }}
            />

            <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-6">
                <div className="flex items-center space-x-6">
                    <motion.div
                        initial={{ scale: 0, rotate: -180 }}
                        animate={{ scale: 1, rotate: 0 }}
                        transition={{ type: "spring", stiffness: 200, damping: 15, delay: 0.2 }}
                        className={cn('p-4 rounded-full bg-slate-950 border-2', config.border, config.color)}
                    >
                        <Icon className="w-10 h-10" />
                    </motion.div>

                    <div>
                        <motion.h3
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.4 }}
                            className={cn('text-3xl font-black tracking-tight uppercase mb-1', config.color)}
                        >
                            {config.label}
                        </motion.h3>

                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.6 }}
                            className="flex items-center space-x-2 text-slate-400"
                        >
                            <span className="text-sm font-mono uppercase tracking-wider">{t('analysis.total_threat_score')}</span>
                            <div className="h-px w-12 bg-slate-700" />
                        </motion.div>
                    </div>
                </div>

                <div className="flex flex-col items-center md:items-end">
                    <motion.div
                        className="text-6xl font-black font-mono text-white flex items-baseline"
                        initial={{ scale: 0.5, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{ delay: 0.5, type: "spring" }}
                    >
                        <AnimatedCounter value={result.score} />
                        <span className="text-2xl text-slate-500 ml-1">/10</span>
                    </motion.div>
                    <div className="text-xs font-mono text-slate-500 mt-1">
                        {t('analysis.analysis_id')}: {Math.random().toString(36).substr(2, 9).toUpperCase()}
                    </div>
                </div>
            </div>
        </motion.div>
    );
};

export default ResultDisplay;
