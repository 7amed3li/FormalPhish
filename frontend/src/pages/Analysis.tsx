import React, { useState, useEffect } from 'react';
import MessageInput from '../components/analysis/MessageInput';
import ResultDisplay from '../components/analysis/ResultDisplay';
import RiskBreakdown from '../components/analysis/RiskBreakdown';
import AutomataVisualizer from '../components/analysis/AutomataVisualizer';
import LiveTerminal from '../components/analysis/LiveTerminal';
import MathProofModal from '../components/analysis/MathProofModal';
import { useAnalysis } from '../hooks/useAnalysis';
import { useTranslation } from 'react-i18next';
import { generatePDFReport } from '../utils/pdfGenerator';
import { FileDown, Calculator, Volume2, VolumeX } from 'lucide-react';
import ComparisonView from '../components/analysis/ComparisonView';
import EntropyChart from '../components/analysis/EntropyChart';
import HexViewer from '../components/analysis/HexViewer';
import { sonification } from '../utils/sonification';

const Analysis: React.FC = () => {
    const { analyzeContent, result, loading, error } = useAnalysis();
    const { t } = useTranslation();
    const [text, setText] = useState('');
    const [isProofModalOpen, setIsProofModalOpen] = useState(false);
    const [isMuted, setIsMuted] = useState(false);

    useEffect(() => {
        sonification.setMute(isMuted);
    }, [isMuted]);

    // Sonification Effect for Result
    useEffect(() => {
        if (result) {
            if (result.level === 'High' || result.level === 'Medium') {
                sonification.playRiskTone(result.level === 'High' ? 1.0 : 0.5);
            } else {
                sonification.playSafeTone();
            }
        }
    }, [result]);

    const handleTextChange = (newText: string) => {
        setText(newText);
        // Play subtle safe tone on typing to give feedback
        if (newText.length > 0 && newText.length % 5 === 0) {
            sonification.playSafeTone();
        }
    };

    return (
        <div className="max-w-7xl mx-auto px-4">
            <div className="mb-8 flex justify-between items-end">
                <div>
                    <h1 className="text-3xl font-bold text-white mb-2">{t('analysis.title')}</h1>
                    <p className="text-slate-400">{t('analysis.subtitle')}</p>
                </div>
                <div className="flex space-x-3">
                    <button
                        onClick={() => setIsMuted(!isMuted)}
                        className={`flex items-center px-3 py-2 rounded-lg border transition-colors ${isMuted
                            ? 'bg-slate-800 text-slate-500 border-slate-700'
                            : 'bg-neon-teal/10 text-neon-teal border-neon-teal/30'}`}
                    >
                        {isMuted ? <VolumeX className="w-4 h-4 mr-2" /> : <Volume2 className="w-4 h-4 mr-2" />}
                        {isMuted ? t('sonification.disable') : t('sonification.enable')}
                    </button>
                    <button
                        onClick={() => setIsProofModalOpen(true)}
                        className="flex items-center px-4 py-2 bg-indigo-500/10 hover:bg-indigo-500/20 text-indigo-400 rounded-lg transition-colors text-sm font-medium border border-indigo-500/20"
                    >
                        <Calculator className="w-4 h-4 mr-2" />
                        {t('analysis.view_proof')}
                    </button>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
                <div className="lg:col-span-2 space-y-6">
                    <MessageInput
                        onAnalyze={analyzeContent}
                        loading={loading}
                        text={text}
                        onTextChange={handleTextChange}
                    />

                    {/* Visualizer Section */}
                    <div className="space-y-2">
                        <h3 className="text-sm font-mono text-slate-400 uppercase tracking-wider">{t('analysis.realtime_viz')}</h3>
                        <AutomataVisualizer input={text} isAnalyzing={loading} />
                    </div>

                    {/* Deep Forensics Section */}
                    {text.length > 0 && (
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 animate-in fade-in slide-in-from-bottom-4 duration-700">
                            <EntropyChart text={text} />
                            <HexViewer text={text} />
                        </div>
                    )}
                </div>

                <div className="lg:col-span-1">
                    <div className="sticky top-24 space-y-2">
                        <h3 className="text-sm font-mono text-slate-400 uppercase tracking-wider">{t('analysis.system_logs')}</h3>
                        <LiveTerminal input={text} isAnalyzing={loading} />
                    </div>
                </div>
            </div>

            {error && (
                <div className="mt-6 p-4 bg-red-500/10 border border-red-500/20 rounded-lg text-red-400 text-center">
                    {error}
                </div>
            )}

            {result && (
                <div className="mt-8 space-y-6 border-t border-slate-800 pt-8">
                    <div className="flex justify-between items-center mb-6">
                        <h2 className="text-2xl font-bold text-white">{t('analysis.result_title')}</h2>
                        <button
                            onClick={() => generatePDFReport(result, text)}
                            className="flex items-center px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-lg transition-colors text-sm font-medium border border-slate-700"
                        >
                            <FileDown className="w-4 h-4 mr-2" />
                            {t('analysis.export_pdf')}
                        </button>
                    </div>
                    <ResultDisplay result={result} />
                    <RiskBreakdown details={result.details} />

                    <ComparisonView input={text} ourResult={result} />
                </div>
            )}

            <MathProofModal isOpen={isProofModalOpen} onClose={() => setIsProofModalOpen(false)} />
        </div>
    );
};

export default Analysis;
