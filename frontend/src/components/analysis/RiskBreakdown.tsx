import React from 'react';
import { motion } from 'framer-motion';
import type { AnalysisResult } from '../../types';
import { Code, Globe, Type, Check, X } from 'lucide-react';
import { useTranslation } from 'react-i18next';

interface RiskBreakdownProps {
    details: AnalysisResult['details'];
}

const container = {
    hidden: { opacity: 0 },
    show: {
        opacity: 1,
        transition: {
            staggerChildren: 0.2,
            delayChildren: 0.5
        }
    }
};

const itemVariant = {
    hidden: { opacity: 0, y: 50 },
    show: {
        opacity: 1,
        y: 0,
        transition: {
            type: "spring",
            stiffness: 100,
            damping: 12
        } as any
    }
};

const RiskBreakdown: React.FC<RiskBreakdownProps> = ({ details }) => {
    const { t } = useTranslation();

    const items = [
        {
            title: t('analysis.dfa_title'),
            icon: Type,
            score: details.dfa.score,
            description: t('analysis.dfa_desc'),
            findings: details.dfa.details,
        },
        {
            title: t('analysis.two_dfa_title'),
            icon: Globe,
            score: details.two_dfa.score,
            description: t('analysis.two_dfa_desc'),
            findings: details.two_dfa.details,
        },
        {
            title: t('analysis.cfg_title'),
            icon: Code,
            score: details.cfg.score,
            description: t('analysis.cfg_desc'),
            findings: details.cfg.details,
        },
    ];

    return (
        <motion.div
            variants={container}
            initial="hidden"
            animate="show"
            className="grid grid-cols-1 md:grid-cols-3 gap-6"
        >
            {items.map((item) => (
                <motion.div
                    key={item.title}
                    variants={itemVariant}
                    className="group bg-slate-900/50 backdrop-blur-sm p-6 rounded-xl border border-slate-800 hover:border-neon-teal/50 hover:bg-slate-800/50 transition-all duration-300 hover:shadow-[0_0_20px_-5px_rgba(45,212,191,0.1)]"
                >
                    <div className="flex items-center justify-between mb-4">
                        <div className="p-3 bg-slate-950 rounded-lg text-neon-teal group-hover:scale-110 transition-transform duration-300 border border-slate-800 group-hover:border-neon-teal/30">
                            <item.icon className="w-6 h-6" />
                        </div>
                        <div className={`flex items-center space-x-2 font-mono font-bold text-lg ${item.score > 0 ? 'text-red-400' : 'text-neon-teal'}`}>
                            <span>{item.score > 0 ? '+' : ''}{item.score}</span>
                        </div>
                    </div>

                    <h4 className="font-bold text-slate-200 mb-2 text-lg">{item.title}</h4>
                    <p className="text-xs text-slate-500 mb-6 leading-relaxed">{item.description}</p>

                    <div className="space-y-3">
                        {item.findings.length > 0 ? (
                            item.findings.map((finding, i) => (
                                <motion.div
                                    key={i}
                                    initial={{ opacity: 0, x: -10 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: 1 + (i * 0.1) }}
                                    className="flex items-start space-x-2 text-xs bg-red-500/5 text-red-300 px-3 py-2 rounded-lg border border-red-500/10"
                                >
                                    <X className="w-3 h-3 mt-0.5 flex-shrink-0" />
                                    <span>{finding}</span>
                                </motion.div>
                            ))
                        ) : (
                            <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ delay: 1 }}
                                className="flex items-center space-x-2 text-xs bg-neon-teal/5 text-neon-teal px-3 py-2 rounded-lg border border-neon-teal/10"
                            >
                                <Check className="w-3 h-3" />
                                <span>{t('analysis.no_threats')}</span>
                            </motion.div>
                        )}
                    </div>
                </motion.div>
            ))}
        </motion.div>
    );
};

export default RiskBreakdown;
