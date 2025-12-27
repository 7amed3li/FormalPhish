import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Calculator, Sigma, ArrowRight } from 'lucide-react';
import { useTranslation } from 'react-i18next';

interface MathProofModalProps {
    isOpen: boolean;
    onClose: () => void;
}

const MathProofModal: React.FC<MathProofModalProps> = ({ isOpen, onClose }) => {
    const { t } = useTranslation();

    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                        className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50"
                    />
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.9, y: 20 }}
                        className="fixed inset-0 z-50 flex items-center justify-center p-4 pointer-events-none"
                    >
                        <div className="bg-slate-900 border border-slate-700 rounded-2xl w-full max-w-3xl max-h-[90vh] overflow-y-auto shadow-2xl pointer-events-auto">
                            <div className="sticky top-0 bg-slate-900/95 backdrop-blur border-b border-slate-800 p-6 flex justify-between items-center z-10">
                                <div className="flex items-center space-x-3">
                                    <div className="p-2 bg-indigo-500/10 rounded-lg text-indigo-400">
                                        <Calculator className="w-6 h-6" />
                                    </div>
                                    <div>
                                        <h2 className="text-xl font-bold text-white">{t('math_proof.title')}</h2>
                                        <p className="text-sm text-slate-400">{t('math_proof.subtitle')}</p>
                                    </div>
                                </div>
                                <button
                                    onClick={onClose}
                                    className="p-2 hover:bg-slate-800 rounded-lg text-slate-400 hover:text-white transition-colors"
                                >
                                    <X className="w-5 h-5" />
                                </button>
                            </div>

                            <div className="p-8 space-y-8">
                                {/* DFA Definition */}
                                <section className="space-y-4">
                                    <div className="flex items-center space-x-2 text-indigo-400 mb-2">
                                        <Sigma className="w-5 h-5" />
                                        <h3 className="font-bold uppercase tracking-wider text-sm">{t('math_proof.dfa_def')}</h3>
                                    </div>
                                    <div className="bg-slate-950 p-6 rounded-xl border border-slate-800 font-mono text-slate-300 space-y-4">
                                        <p className="text-lg">
                                            A = (Q, Σ, δ, q₀, F)
                                        </p>
                                        <div className="space-y-2 text-sm text-slate-400 pl-4 border-l-2 border-slate-800">
                                            <p><span className="text-indigo-400">Q</span> = {'{q₀, q₁, q₂, ..., qₙ}'} (Finite set of states)</p>
                                            <p><span className="text-indigo-400">Σ</span> = ASCII (Input alphabet)</p>
                                            <p><span className="text-indigo-400">q₀</span> = Initial State (Safe)</p>
                                            <p><span className="text-indigo-400">F</span> = {'{q_risk}'} (Set of accepting/risk states)</p>
                                        </div>
                                    </div>
                                </section>

                                {/* Transition Function */}
                                <section className="space-y-4">
                                    <div className="flex items-center space-x-2 text-indigo-400 mb-2">
                                        <ArrowRight className="w-5 h-5" />
                                        <h3 className="font-bold uppercase tracking-wider text-sm">{t('math_proof.transition_func')}</h3>
                                    </div>
                                    <div className="bg-slate-950 p-6 rounded-xl border border-slate-800 font-mono text-sm overflow-x-auto">
                                        <table className="w-full text-left">
                                            <thead>
                                                <tr className="border-b border-slate-800 text-slate-500">
                                                    <th className="pb-2">{t('math_proof.current_state')}</th>
                                                    <th className="pb-2">{t('math_proof.input_symbol')}</th>
                                                    <th className="pb-2">{t('math_proof.next_state')}</th>
                                                    <th className="pb-2">{t('math_proof.semantics')}</th>
                                                </tr>
                                            </thead>
                                            <tbody className="text-slate-300">
                                                <tr className="border-b border-slate-800/50">
                                                    <td className="py-2 text-indigo-400">q₀</td>
                                                    <td className="py-2">'h'</td>
                                                    <td className="py-2 text-indigo-400">q₁</td>
                                                    <td className="py-2 text-slate-500">{t('math_proof.start_protocol')}</td>
                                                </tr>
                                                <tr className="border-b border-slate-800/50">
                                                    <td className="py-2 text-indigo-400">q₁</td>
                                                    <td className="py-2">'t'</td>
                                                    <td className="py-2 text-indigo-400">q₂</td>
                                                    <td className="py-2 text-slate-500">{t('math_proof.protocol_seq')}</td>
                                                </tr>
                                                <tr className="border-b border-slate-800/50">
                                                    <td className="py-2 text-indigo-400">...</td>
                                                    <td className="py-2">...</td>
                                                    <td className="py-2 text-indigo-400">...</td>
                                                    <td className="py-2 text-slate-500">...</td>
                                                </tr>
                                                <tr>
                                                    <td className="py-2 text-red-400">q_n</td>
                                                    <td className="py-2">Any</td>
                                                    <td className="py-2 text-red-400">q_risk</td>
                                                    <td className="py-2 text-red-500">{t('math_proof.threat_detected')}</td>
                                                </tr>
                                            </tbody>
                                        </table>
                                    </div>
                                </section>

                                {/* CFG Grammar */}
                                <section className="space-y-4">
                                    <div className="flex items-center space-x-2 text-indigo-400 mb-2">
                                        <Code className="w-5 h-5" /> {/* Using Code icon as placeholder for Grammar icon */}
                                        <h3 className="font-bold uppercase tracking-wider text-sm">{t('math_proof.cfg_grammar')}</h3>
                                    </div>
                                    <div className="bg-slate-950 p-6 rounded-xl border border-slate-800 font-mono text-slate-300">
                                        <p className="mb-4">G = (V, Σ, R, S)</p>
                                        <div className="space-y-2 text-sm">
                                            <p>S → <span className="text-yellow-400">Urgency</span> | <span className="text-yellow-400">Threat</span> | <span className="text-yellow-400">Action</span></p>
                                            <p><span className="text-yellow-400">Urgency</span> → "immediately" | "now" | "24 hours"</p>
                                            <p><span className="text-yellow-400">Action</span> → "click" | "login" | "verify"</p>
                                        </div>
                                    </div>
                                </section>
                            </div>

                            <div className="p-6 border-t border-slate-800 bg-slate-900/50 text-center">
                                <p className="text-xs text-slate-500">
                                    {t('math_proof.footer')}
                                </p>
                            </div>
                        </div>
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
};

// Placeholder for Code icon import if not available in lucide-react (it is available)
import { Code } from 'lucide-react';

export default MathProofModal;
