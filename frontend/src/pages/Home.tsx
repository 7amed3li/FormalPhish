import React from 'react';
import { Link } from 'react-router-dom';
import { Zap, ArrowRight, Cpu, Shield } from 'lucide-react';
import { motion, useScroll, useTransform, useMotionTemplate, useMotionValue } from 'framer-motion';
import { useTranslation } from 'react-i18next';

const Home: React.FC = () => {
    const { t } = useTranslation();
    const { scrollY } = useScroll();
    const y1 = useTransform(scrollY, [0, 500], [0, 200]);
    const y2 = useTransform(scrollY, [0, 500], [0, -150]);

    return (
        <div className="relative min-h-screen overflow-hidden selection:bg-neon-teal/30">
            {/* Dynamic Background Grid */}
            <div className="absolute inset-0 -z-20 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]" />

            {/* Ambient Glows */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[500px] bg-neon-violet/20 rounded-full blur-[120px] -z-10 opacity-40 animate-pulse-slow" />
            <div className="absolute top-[20%] right-0 w-[600px] h-[600px] bg-neon-teal/10 rounded-full blur-[100px] -z-10 opacity-20" />

            <div className="max-w-7xl mx-auto px-6 pt-20 pb-32">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

                    {/* Left Column: Hero Text */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                        className="relative z-10"
                    >
                        <div className="inline-flex items-center px-4 py-1.5 rounded-full border border-neon-teal/30 bg-neon-teal/5 text-neon-teal text-xs font-mono mb-8 backdrop-blur-sm">
                            <span className="relative flex h-2 w-2 mr-3">
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-neon-teal opacity-75"></span>
                                <span className="relative inline-flex rounded-full h-2 w-2 bg-neon-teal"></span>
                            </span>
                            {t('common.system_online')}
                            <span className="mx-2 text-neon-teal/30">|</span>
                            <span className="text-neon-violet">v2.4.0-RC1</span>
                        </div>

                        <h1 className="text-7xl md:text-8xl font-display font-bold leading-[0.9] mb-8 tracking-tighter">
                            <span className="text-white block mb-2">{t('home.hero_title_prefix')}</span>
                            <span className="bg-gradient-to-r from-neon-teal via-white to-neon-violet bg-clip-text text-transparent relative">
                                {t('home.hero_title_suffix')}
                                <div className="absolute -inset-1 bg-neon-teal/20 blur-xl opacity-30 -z-10" />
                            </span>
                        </h1>

                        <p className="text-xl text-slate-400 mb-12 max-w-lg leading-relaxed border-l-2 border-neon-teal/50 pl-6">
                            {t('home.hero_desc')}
                        </p>

                        <div className="flex flex-col sm:flex-row gap-5">
                            <Link
                                to="/analysis"
                                className="group relative inline-flex items-center justify-center px-8 py-4 text-lg font-bold text-black bg-white rounded-xl overflow-hidden transition-all hover:scale-105 hover:shadow-[0_0_40px_-10px_rgba(255,255,255,0.3)]"
                            >
                                <div className="absolute inset-0 bg-gradient-to-r from-neon-teal to-neon-violet opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                                <span className="relative z-10 flex items-center group-hover:text-white transition-colors">
                                    <Zap className="w-5 h-5 mr-2 fill-current" />
                                    {t('home.start_scan')}
                                </span>
                            </Link>

                            <Link
                                to="/playground"
                                className="group inline-flex items-center justify-center px-8 py-4 text-lg font-medium text-white border border-white/10 bg-white/5 hover:bg-white/10 rounded-xl transition-all backdrop-blur-sm hover:border-neon-teal/50"
                            >
                                <span className="flex items-center">
                                    {t('navbar.playground')} <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform text-neon-teal" />
                                </span>
                            </Link>
                        </div>

                        {/* Stats / Trust Indicators */}
                        <div className="mt-16 grid grid-cols-3 gap-8 border-t border-white/10 pt-8">
                            <div>
                                <div className="text-3xl font-display font-bold text-white mb-1">99.9%</div>
                                <div className="text-xs font-mono text-slate-500 uppercase tracking-wider">Accuracy</div>
                            </div>
                            <div>
                                <div className="text-3xl font-display font-bold text-white mb-1">50ms</div>
                                <div className="text-xs font-mono text-slate-500 uppercase tracking-wider">Latency</div>
                            </div>
                            <div>
                                <div className="text-3xl font-display font-bold text-white mb-1">24/7</div>
                                <div className="text-xs font-mono text-slate-500 uppercase tracking-wider">Monitoring</div>
                            </div>
                        </div>
                    </motion.div>

                    {/* Right Column: Interactive Visuals */}
                    <div className="relative hidden lg:block h-[600px]">
                        <motion.div style={{ y: y1 }} className="absolute top-0 right-0 z-20">
                            <FeatureCard
                                icon={Shield}
                                title={t('home.features.formal')}
                                desc={t('home.features.formal_desc')}
                                color="text-neon-violet"
                                className="w-72"
                            />
                        </motion.div>

                        <motion.div style={{ y: y2 }} className="absolute bottom-20 left-10 z-30">
                            <FeatureCard
                                icon={Cpu}
                                title={t('home.features.ai_core')}
                                desc={t('home.features.ai_core_desc')}
                                color="text-neon-pink"
                                className="w-72"
                            />
                        </motion.div>

                        {/* Central Visual Element */}
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px]">
                            <div className="absolute inset-0 border border-slate-800/50 rounded-full animate-[spin_30s_linear_infinite]" />
                            <div className="absolute inset-10 border border-dashed border-slate-700/50 rounded-full animate-[spin_20s_linear_infinite_reverse]" />
                            <div className="absolute inset-20 border border-slate-800/50 rounded-full animate-[spin_10s_linear_infinite]" />

                            {/* Glowing Core */}
                            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 bg-gradient-to-br from-neon-teal to-neon-violet rounded-full blur-2xl opacity-50 animate-pulse" />
                            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-24 h-24 bg-white rounded-full mix-blend-overlay opacity-50" />
                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
};

// Spotlight Card Component
const FeatureCard = ({ icon: Icon, title, desc, color, className }: any) => {
    const mouseX = useMotionValue(0);
    const mouseY = useMotionValue(0);

    function handleMouseMove({ currentTarget, clientX, clientY }: React.MouseEvent) {
        const { left, top } = currentTarget.getBoundingClientRect();
        mouseX.set(clientX - left);
        mouseY.set(clientY - top);
    }

    return (
        <div
            className={`group relative border border-white/10 bg-slate-900/50 overflow-hidden rounded-xl px-8 py-8 shadow-2xl backdrop-blur-xl ${className}`}
            onMouseMove={handleMouseMove}
        >
            <motion.div
                className="pointer-events-none absolute -inset-px rounded-xl opacity-0 transition duration-300 group-hover:opacity-100"
                style={{
                    background: useMotionTemplate`
                        radial-gradient(
                          650px circle at ${mouseX}px ${mouseY}px,
                          rgba(255,255,255,0.1),
                          transparent 80%
                        )
                    `,
                }}
            />
            <div className="relative">
                <div className={`inline-flex p-3 rounded-lg bg-white/5 mb-4 ring-1 ring-white/10 ${color}`}>
                    <Icon className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-white mb-2">{title}</h3>
                <p className="text-sm text-slate-400 leading-relaxed">{desc}</p>
            </div>
        </div>
    );
};

export default Home;
