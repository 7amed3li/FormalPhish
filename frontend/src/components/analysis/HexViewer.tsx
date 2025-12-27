import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Binary, Eye } from 'lucide-react';
import { useTranslation } from 'react-i18next';

interface HexViewerProps {
    text: string;
}

const HexViewer: React.FC<HexViewerProps> = ({ text }) => {
    const { t } = useTranslation();
    const [hoverIndex, setHoverIndex] = useState<number | null>(null);

    if (!text) return null;

    const bytes = new TextEncoder().encode(text);
    const hexArray = Array.from(bytes).map(b => b.toString(16).padStart(2, '0').toUpperCase());

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-slate-900/50 border border-slate-800 rounded-xl p-4 backdrop-blur-sm font-mono text-xs"
        >
            <div className="flex items-center justify-between mb-4">
                <div className="flex items-center space-x-2">
                    <Binary className="w-4 h-4 text-neon-teal" />
                    <h3 className="text-sm font-bold text-slate-300 uppercase">
                        {t('forensics.hex_title')}
                    </h3>
                </div>
                <div className="flex items-center space-x-2 text-slate-500">
                    <Eye className="w-3 h-3" />
                    <span>{bytes.length} Bytes</span>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 h-[200px] overflow-y-auto scrollbar-thin scrollbar-thumb-slate-700 scrollbar-track-transparent pr-2">
                {/* Hex View */}
                <div className="bg-black/40 p-3 rounded border border-slate-800/50">
                    <div className="grid grid-cols-8 gap-x-2 gap-y-1">
                        {hexArray.map((hex, i) => (
                            <span
                                key={i}
                                onMouseEnter={() => setHoverIndex(i)}
                                onMouseLeave={() => setHoverIndex(null)}
                                className={`cursor-crosshair transition-colors ${hoverIndex === i ? 'text-neon-teal bg-neon-teal/10 font-bold' : 'text-slate-400'
                                    }`}
                            >
                                {hex}
                            </span>
                        ))}
                    </div>
                </div>

                {/* ASCII View */}
                <div className="bg-black/40 p-3 rounded border border-slate-800/50">
                    <div className="grid grid-cols-8 gap-x-2 gap-y-1">
                        {text.split('').map((char, i) => {
                            const isPrintable = /^[\x20-\x7E]*$/.test(char);
                            return (
                                <span
                                    key={i}
                                    onMouseEnter={() => setHoverIndex(i)}
                                    onMouseLeave={() => setHoverIndex(null)}
                                    className={`cursor-crosshair text-center transition-colors ${hoverIndex === i ? 'text-neon-teal bg-neon-teal/10 font-bold' :
                                            !isPrintable ? 'text-red-500 opacity-50' : 'text-slate-300'
                                        }`}
                                >
                                    {isPrintable ? char : '.'}
                                </span>
                            );
                        })}
                    </div>
                </div>
            </div>

            <div className="mt-2 flex justify-between items-center text-[10px] text-slate-500">
                <span>{t('forensics.hex_desc')}</span>
                {hoverIndex !== null && (
                    <span className="text-neon-teal">
                        Offset: {hoverIndex} | Hex: {hexArray[hoverIndex]} | Char: {JSON.stringify(text[hoverIndex])}
                    </span>
                )}
            </div>
        </motion.div>
    );
};

export default HexViewer;
