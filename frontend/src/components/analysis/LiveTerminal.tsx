import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Terminal } from 'lucide-react';
import { useTranslation } from 'react-i18next';

interface LogEntry {
    id: number;
    timestamp: string;
    type: 'INFO' | 'DEBUG' | 'TRACE' | 'WARN' | 'SUCCESS';
    message: string;
}

interface LiveTerminalProps {
    input: string;
    isAnalyzing: boolean;
}

const LiveTerminal: React.FC<LiveTerminalProps> = ({ input, isAnalyzing }) => {
    const { t } = useTranslation();
    const [logs, setLogs] = useState<LogEntry[]>([]);
    const scrollRef = useRef<HTMLDivElement>(null);

    // Auto-scroll to bottom
    useEffect(() => {
        if (scrollRef.current) {
            scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
        }
    }, [logs]);

    // Initial System Boot Log
    useEffect(() => {
        setLogs([
            { id: 0, timestamp: new Date().toLocaleTimeString(), type: 'INFO', message: t('terminal.init') },
            { id: 1, timestamp: new Date().toLocaleTimeString(), type: 'INFO', message: t('terminal.dfa_ready') },
            { id: 2, timestamp: new Date().toLocaleTimeString(), type: 'INFO', message: t('terminal.cfg_ready') },
        ]);
    }, [t]);

    // Simulate logs based on input
    useEffect(() => {
        if (!input) return;

        const newLog: LogEntry = {
            id: Date.now(),
            timestamp: new Date().toLocaleTimeString(),
            type: 'TRACE',
            message: `${t('terminal.processing_token')}: "${input.slice(-5)}..."`,
        };

        setLogs((prev) => [...prev.slice(-20), newLog]); // Keep last 20 logs

        if (input.length > 10 && Math.random() > 0.7) {
            setLogs((prev) => [...prev, {
                id: Date.now() + 1,
                timestamp: new Date().toLocaleTimeString(),
                type: 'DEBUG',
                message: `${t('terminal.state_transition')}: q${Math.floor(Math.random() * 3)} -> q${Math.floor(Math.random() * 3)}`,
            }]);
        }

    }, [input, t]);

    // Analyzing logs
    useEffect(() => {
        if (isAnalyzing) {
            setLogs((prev) => [...prev, {
                id: Date.now(),
                timestamp: new Date().toLocaleTimeString(),
                type: 'WARN',
                message: t('terminal.deep_analysis'),
            }]);
        }
    }, [isAnalyzing, t]);

    const getLogColor = (type: string) => {
        switch (type) {
            case 'INFO': return 'text-blue-400';
            case 'DEBUG': return 'text-slate-400';
            case 'TRACE': return 'text-purple-400';
            case 'WARN': return 'text-yellow-400';
            case 'SUCCESS': return 'text-green-400';
            default: return 'text-slate-300';
        }
    };

    return (
        <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="h-[300px] bg-black/80 backdrop-blur-md rounded-xl border border-slate-800 flex flex-col font-mono text-xs overflow-hidden shadow-2xl"
        >
            {/* Header */}
            <div className="flex items-center justify-between px-4 py-2 bg-slate-900/50 border-b border-slate-800">
                <div className="flex items-center space-x-2">
                    <Terminal className="w-3 h-3 text-slate-400" />
                    <span className="text-slate-400 font-bold">{t('terminal.title')}</span>
                </div>
                <div className="flex space-x-1">
                    <div className="w-2 h-2 rounded-full bg-red-500/20" />
                    <div className="w-2 h-2 rounded-full bg-yellow-500/20" />
                    <div className="w-2 h-2 rounded-full bg-green-500/20" />
                </div>
            </div>

            {/* Logs Area */}
            <div ref={scrollRef} className="flex-1 p-4 overflow-y-auto space-y-1 scrollbar-thin scrollbar-thumb-slate-700 scrollbar-track-transparent">
                {logs.map((log) => (
                    <div key={log.id} className="flex space-x-2">
                        <span className="text-slate-600">[{log.timestamp}]</span>
                        <span className={`font-bold ${getLogColor(log.type)}`}>[{log.type}]</span>
                        <span className="text-slate-300">{log.message}</span>
                    </div>
                ))}
                <div className="animate-pulse text-neon-teal">_</div>
            </div>
        </motion.div>
    );
};

export default LiveTerminal;
