import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Bot, ShieldCheck, Check, X, BrainCircuit, Scale, Info } from 'lucide-react';
import { useTranslation, Trans } from 'react-i18next';

interface ComparisonViewProps {
    input: string;
    ourResult: any;
}

const ComparisonView: React.FC<ComparisonViewProps> = ({ input, ourResult }) => {
    const { t } = useTranslation();
    const [aiThinking, setAiThinking] = useState(false);
    const [aiResult, setAiResult] = useState<any>(null);
    const [showExplanation, setShowExplanation] = useState(false);

    useEffect(() => {
        if (input && ourResult) {
            setAiThinking(true);
            setAiResult(null);

            setTimeout(() => {
                setAiThinking(false);
                const isFalseNegative = ourResult.level === 'High' || ourResult.level === 'Medium';

                setAiResult({
                    status: isFalseNegative ? 'Safe' : 'Safe',
                    confidence: isFalseNegative ? 0.85 : 0.92,
                    reasoning: isFalseNegative
                        ? t('comparison.ai_reasoning_risk')
                        : t('comparison.ai_reasoning_safe')
                });
            }, 2000);
        }
    }, [input, ourResult, t]);

    if (!ourResult) return null;

    return (
        <div className="mt-12 border-t border-slate-800 pt-12">
            <div className="flex items-center justify-between mb-8">
                <div className="flex items-center space-x-3">
                    <div className="p-2 bg-purple-500/10 rounded-lg text-purple-400">
                        <Scale className="w-6 h-6" />
                    </div>
                    <div>
                        <h2 className="text-2xl font-bold text-white">{t('comparison.title')}</h2>
                        <p className="text-slate-400">{t('comparison.subtitle')}</p>
                    </div>
                </div>
                <button
                    onClick={() => setShowExplanation(!showExplanation)}
                    className="flex items-center space-x-2 text-sm text-slate-400 hover:text-white transition-colors px-3 py-2 rounded-lg hover:bg-slate-800"
                >
                    <Info className="w-4 h-4" />
                    <span>{t('comparison.scientific_basis')}</span>
                </button>
            </div>

            {showExplanation && (
                <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    className="overflow-hidden mb-8"
                >
                    <div className="bg-slate-900/80 border border-indigo-500/30 rounded-xl p-6 relative">
                        <div className="absolute top-0 left-0 w-1 h-full bg-indigo-500" />
                        <h3 className="text-lg font-bold text-white mb-2 flex items-center">
                            <Info className="w-5 h-5 mr-2 text-indigo-400" />
                            {t('comparison.why_discrepancy')}
                        </h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-sm text-slate-300">
                            <div>
                                <h4 className="font-bold text-slate-200 mb-1">{t('comparison.probabilistic_model')}</h4>
                                <p className="mb-2">
                                    <Trans i18nKey="comparison.probabilistic_desc" components={{ span: <span className="text-red-400 font-mono" /> }} />
                                </p>
                                <p className="text-xs text-slate-500 italic">{t('comparison.probabilistic_ref')}</p>
                            </div>
                            <div>
                                <h4 className="font-bold text-slate-200 mb-1">{t('comparison.deterministic_model')}</h4>
                                <p className="mb-2">
                                    <Trans i18nKey="comparison.deterministic_desc" components={{ span: <span className="text-neon-teal font-mono" /> }} />
                                </p>
                                <p className="text-xs text-slate-500 italic">{t('comparison.deterministic_ref')}</p>
                            </div>
                        </div>
                    </div>
                </motion.div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Standard AI Side */}
                <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="bg-slate-900/50 border border-slate-800 rounded-2xl p-6 relative overflow-hidden"
                >
                    <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-slate-700 to-slate-800" />
                    <div className="flex items-center justify-between mb-6">
                        <div className="flex items-center space-x-3">
                            <div className="p-2 bg-slate-800 rounded-lg text-slate-400">
                                <Bot className="w-6 h-6" />
                            </div>
                            <h3 className="font-bold text-slate-300">{t('comparison.standard_ai')}</h3>
                        </div>
                        <span className="text-xs font-mono text-slate-500">{t('comparison.simulated')}</span>
                    </div>

                    {aiThinking ? (
                        <div className="flex flex-col items-center justify-center h-40 space-y-4">
                            <div className="w-8 h-8 border-2 border-slate-600 border-t-slate-400 rounded-full animate-spin" />
                            <p className="text-sm text-slate-500 animate-pulse">{t('comparison.analyzing_semantics')}</p>
                        </div>
                    ) : aiResult ? (
                        <div className="space-y-4">
                            <div className={`p-4 rounded-xl border ${aiResult.status === 'Safe' ? 'bg-green-500/5 border-green-500/20' : 'bg-red-500/5 border-red-500/20'}`}>
                                <div className="flex items-center justify-between mb-2">
                                    <span className={`font-bold ${aiResult.status === 'Safe' ? 'text-green-400' : 'text-red-400'}`}>
                                        {t('comparison.verdict')}: {aiResult.status === 'Safe' ? t('comparison.safe_verdict') : t('comparison.risk_verdict')}
                                    </span>
                                    <span className="text-xs text-slate-500">{t('comparison.confidence')}: {(aiResult.confidence * 100).toFixed(0)}%</span>
                                </div>
                                <p className="text-sm text-slate-400">{aiResult.reasoning}</p>
                            </div>

                            {/* Failure Indicator */}
                            {ourResult.level !== 'Safe' && aiResult.status === 'Safe' && (
                                <div className="flex items-center space-x-2 text-red-400 text-sm bg-red-500/10 p-3 rounded-lg border border-red-500/20">
                                    <X className="w-4 h-4" />
                                    <span className="font-bold">{t('comparison.false_negative')}</span>
                                </div>
                            )}
                        </div>
                    ) : (
                        <div className="h-40 flex items-center justify-center text-slate-600 text-sm">
                            {t('comparison.waiting')}
                        </div>
                    )}
                </motion.div>

                {/* FormalPhish Side */}
                <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="bg-slate-900/80 border border-neon-teal/30 rounded-2xl p-6 relative overflow-hidden shadow-[0_0_30px_-10px_rgba(45,212,191,0.1)]"
                >
                    <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-neon-teal to-indigo-500" />
                    <div className="flex items-center justify-between mb-6">
                        <div className="flex items-center space-x-3">
                            <div className="p-2 bg-neon-teal/10 rounded-lg text-neon-teal">
                                <BrainCircuit className="w-6 h-6" />
                            </div>
                            <h3 className="font-bold text-white">{t('comparison.formalphish_engine')}</h3>
                        </div>
                        <span className="text-xs font-mono text-neon-teal">{t('comparison.engine_type')}</span>
                    </div>

                    <div className="space-y-4">
                        <div className={`p-4 rounded-xl border ${ourResult.level === 'Safe' ? 'bg-green-500/10 border-green-500/30' : 'bg-red-500/10 border-red-500/30'}`}>
                            <div className="flex items-center justify-between mb-2">
                                <span className={`font-bold ${ourResult.level === 'Safe' ? 'text-green-400' : 'text-red-400'}`}>
                                    {t('comparison.verdict')}: {ourResult.level === 'Safe' ? t('comparison.safe_verdict') : `${ourResult.level.toUpperCase()} ${t('comparison.risk_verdict')}`}
                                </span>
                                <span className="text-xs text-slate-500">{t('comparison.precision')}</span>
                            </div>
                            <div className="space-y-1">
                                {ourResult.details.dfa.score > 0 && (
                                    <div className="text-xs text-slate-300 flex items-center"><Check className="w-3 h-3 mr-1 text-neon-teal" /> {t('comparison.pattern_match')}</div>
                                )}
                                {ourResult.details.cfg.score > 0 && (
                                    <div className="text-xs text-slate-300 flex items-center"><Check className="w-3 h-3 mr-1 text-neon-teal" /> {t('comparison.grammar_violation')}</div>
                                )}
                                {ourResult.details.two_dfa.score > 0 && (
                                    <div className="text-xs text-slate-300 flex items-center"><Check className="w-3 h-3 mr-1 text-neon-teal" /> {t('comparison.structural_anomaly')}</div>
                                )}
                                {ourResult.level === 'Safe' && (
                                    <div className="text-xs text-slate-300">{t('comparison.no_violations')}</div>
                                )}
                            </div>
                        </div>

                        {/* Success Indicator */}
                        {ourResult.level !== 'Safe' && aiResult?.status === 'Safe' && (
                            <div className="flex items-center space-x-2 text-neon-teal text-sm bg-neon-teal/10 p-3 rounded-lg border border-neon-teal/20">
                                <ShieldCheck className="w-4 h-4" />
                                <span className="font-bold">{t('comparison.threat_blocked')}</span>
                            </div>
                        )}
                    </div>
                </motion.div>
            </div>
        </div>
    );
};

export default ComparisonView;
