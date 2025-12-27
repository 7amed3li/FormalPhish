import React from 'react';
import { Send, Eraser } from 'lucide-react';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';

interface MessageInputProps {
    onAnalyze: (text: string) => void;
    loading: boolean;
    text: string;
    onTextChange: (text: string) => void;
}

const MessageInput: React.FC<MessageInputProps> = ({ onAnalyze, loading, text, onTextChange }) => {
    const { t } = useTranslation();

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (text.trim()) {
            onAnalyze(text);
        }
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-glass backdrop-blur-md p-6 rounded-2xl border border-glass-border shadow-2xl"
        >
            <form onSubmit={handleSubmit}>
                <div className="mb-4">
                    <label htmlFor="message" className="block text-sm font-display font-medium text-slate-400 mb-2">
                        {t('analysis.input_label')}
                    </label>
                    <textarea
                        id="message"
                        rows={5}
                        className="w-full bg-void/50 border border-slate-800 rounded-xl p-4 text-slate-200 focus:ring-2 focus:ring-neon-teal focus:border-transparent transition-all resize-none placeholder:text-slate-700 font-mono text-sm"
                        placeholder={t('analysis.placeholder')}
                        value={text}
                        onChange={(e) => onTextChange(e.target.value)}
                    />
                </div>
                <div className="flex justify-end space-x-3">
                    <button
                        type="button"
                        onClick={() => onTextChange('')}
                        className="flex items-center px-4 py-2 text-sm font-medium text-slate-400 hover:text-white transition-colors"
                        disabled={loading}
                    >
                        <Eraser className="w-4 h-4 mr-2" />
                        {t('common.clear')}
                    </button>
                    <button
                        type="submit"
                        disabled={loading || !text.trim()}
                        className="group relative flex items-center px-6 py-2 bg-white text-black rounded-lg font-bold overflow-hidden transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        <div className="absolute inset-0 bg-gradient-to-r from-neon-teal to-neon-violet opacity-0 group-hover:opacity-100 transition-opacity" />
                        <span className="relative z-10 flex items-center group-hover:text-white">
                            {loading ? (
                                <>
                                    <div className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin mr-2" />
                                    {t('common.analyzing')}
                                </>
                            ) : (
                                <>
                                    <Send className="w-4 h-4 mr-2" />
                                    {t('analysis.analyze_button')}
                                </>
                            )}
                        </span>
                    </button>
                </div>
            </form>
        </motion.div>
    );
};

export default MessageInput;
