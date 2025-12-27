import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Shield, Activity, History, BarChart2, Globe, Zap } from 'lucide-react';
import { cn } from '../../utils';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';

const Navbar: React.FC = () => {
    const location = useLocation();
    const { t, i18n } = useTranslation();

    const navItems = [
        { path: '/', label: t('navbar.home'), icon: Shield },
        { path: '/analysis', label: t('navbar.analysis'), icon: Activity },
        { path: '/playground', label: t('navbar.playground'), icon: Zap },
        { path: '/history', label: t('navbar.history'), icon: History },
        { path: '/statistics', label: t('navbar.statistics'), icon: BarChart2 },
    ];

    const toggleLanguage = () => {
        const newLang = i18n.language === 'tr' ? 'en' : 'tr';
        i18n.changeLanguage(newLang);
    };

    return (
        <div className="fixed top-6 left-0 right-0 z-40 flex justify-center px-4">
            <motion.nav
                initial={{ y: -100, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ type: "spring", stiffness: 100, damping: 20 }}
                className="bg-glass backdrop-blur-xl border border-glass-border rounded-full px-6 py-3 shadow-2xl shadow-neon-violet/10 flex items-center space-x-8"
            >
                <Link to="/" className="flex items-center space-x-2 group">
                    <div className="relative">
                        <Shield className="h-6 w-6 text-neon-teal group-hover:drop-shadow-[0_0_8px_rgba(0,240,255,0.5)] transition-all duration-300" />
                        <div className="absolute inset-0 bg-neon-teal/20 blur-lg rounded-full opacity-0 group-hover:opacity-100 transition-opacity" />
                    </div>
                    <span className="font-display font-bold text-lg tracking-wide bg-gradient-to-r from-white to-slate-400 bg-clip-text text-transparent">
                        {t('navbar.title')}
                    </span>
                </Link>

                <div className="hidden md:flex items-center space-x-1">
                    {navItems.map((item) => {
                        const Icon = item.icon;
                        const isActive = location.pathname === item.path;
                        return (
                            <Link
                                key={item.path}
                                to={item.path}
                                className={cn(
                                    'relative px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 flex items-center group overflow-hidden',
                                    isActive
                                        ? 'text-white'
                                        : 'text-slate-400 hover:text-white'
                                )}
                            >
                                {isActive && (
                                    <motion.div
                                        layoutId="nav-pill"
                                        className="absolute inset-0 bg-white/10 rounded-full"
                                        transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                                    />
                                )}
                                <Icon className={cn("h-4 w-4 mr-2 transition-transform duration-300 group-hover:scale-110", isActive && "text-neon-teal")} />
                                <span className="relative z-10">{item.label}</span>
                            </Link>
                        );
                    })}
                </div>

                <button
                    onClick={toggleLanguage}
                    className="relative px-3 py-2 rounded-full text-sm font-medium text-slate-400 hover:text-white transition-colors flex items-center hover:bg-white/5"
                >
                    <Globe className="h-4 w-4 mr-2" />
                    <span className="font-mono">{i18n.language.toUpperCase()}</span>
                </button>
            </motion.nav>
        </div>
    );
};

export default Navbar;
