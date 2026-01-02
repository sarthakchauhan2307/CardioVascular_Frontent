import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Activity, ShieldCheck, HeartPulse, ArrowRight, ShieldAlert, Cpu, Heart } from 'lucide-react';

const Home = () => {
    const container = {
        hidden: { opacity: 0 },
        show: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1
            }
        }
    };

    const item = {
        hidden: { opacity: 0, y: 20 },
        show: { opacity: 1, y: 0 }
    };

    // Simple CountUp Component
    const CountUp = ({ end, duration = 2, suffix = '' }) => {
        const [count, setCount] = React.useState(0);

        React.useEffect(() => {
            let start = 0;
            const increment = end / (duration * 60);
            const timer = setInterval(() => {
                start += increment;
                if (start >= end) {
                    setCount(end);
                    clearInterval(timer);
                } else {
                    setCount(Math.floor(start));
                }
            }, 1000 / 60);
            return () => clearInterval(timer);
        }, [end, duration]);

        return <span>{count}{suffix}</span>;
    };


    return (
        <div className="min-h-[calc(100vh-64px)] overflow-x-hidden">
            {/* Hero Section */}
            <section className="relative pt-20 pb-32 overflow-hidden">
                {/* Animated Background */}
                <div className="absolute inset-0 -z-10">
                    <div className="absolute top-[-10%] left-[-10%] w-96 h-96 bg-purple-300/30 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob"></div>
                    <div className="absolute top-[-10%] right-[-10%] w-96 h-96 bg-yellow-300/30 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob animation-delay-2000"></div>
                    <div className="absolute -bottom-8 left-20 w-96 h-96 bg-pink-300/30 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob animation-delay-4000"></div>
                    <div className="absolute inset-0 bg-gradient-to-br from-white/40 via-transparent to-transparent dark:from-slate-950/80"></div>
                </div>


                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                    >
                        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/80 dark:bg-slate-800/80 backdrop-blur-md text-primary mb-8 border border-primary/20 shadow-sm hover:shadow-md transition-all cursor-default">
                            <span className="relative flex h-3 w-3">
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-sky-400 opacity-75"></span>
                                <span className="relative inline-flex rounded-full h-3 w-3 bg-primary"></span>
                            </span>
                            <span className="text-sm font-semibold tracking-wide uppercase">AI-Powered Health Analysis</span>
                        </div>

                        <h1 className="text-5xl md:text-7xl font-extrabold mb-8 leading-tight">
                            <span className="bg-clip-text text-transparent bg-gradient-to-r from-slate-800 via-slate-600 to-slate-800 dark:from-white dark:via-slate-200 dark:to-white">
                                Protect Your
                            </span>
                            <br />
                            <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary via-sky-500 to-primary animate-gradient-x">
                                Heart Future
                            </span>
                        </h1>
                        <p className="text-xl md:text-2xl text-slate-600 dark:text-slate-300 mb-12 max-w-3xl mx-auto leading-relaxed font-light">
                            Don't leave your health to chance. Use our advanced <span className="font-semibold text-slate-800 dark:text-white">Random Forest AI</span> to assess your cardiovascular risk in seconds with clinical-grade precision.
                        </p>

                        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                            <Link
                                to="/check-risk"
                                className="group relative inline-flex items-center justify-center px-8 py-4 text-lg font-bold text-white transition-all duration-200 bg-primary font-pj rounded-full focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary hover:bg-sky-500 shadow-lg shadow-primary/30 hover:scale-105"
                            >
                                Check My Risk Now
                                <ArrowRight className="w-5 h-5 ml-2 transition-transform group-hover:translate-x-1" />
                            </Link>
                            {/* <Link
                                to="#" // Anchor to Learn More
                                className="inline-flex items-center justify-center px-8 py-4 text-lg font-bold text-slate-700 dark:text-white transition-all duration-200 bg-white dark:bg-slate-800 border-2 border-slate-200 dark:border-slate-700 rounded-full hover:bg-slate-50 dark:hover:bg-slate-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-slate-200"
                            >
                                Learn How It Works
                            </Link> */}
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Info Cards Section */}
            <section className="py-24 -mt-10 relative z-10">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {[
                            { icon: Activity, title: 'Detailed Analysis', desc: 'We analyze multiple health parameters including blood pressure, cholesterol, and lifestyle factors.', color: 'text-sky-500', bg: 'bg-sky-50 dark:bg-sky-900/10' },
                            { icon: ShieldCheck, title: 'High Accuracy', desc: 'Powered by a robust Random Forest algorithm with K-Fold validation, ensuring reliable predictions.', color: 'text-emerald-500', bg: 'bg-emerald-50 dark:bg-emerald-900/10' },
                            { icon: HeartPulse, title: 'Instant Results', desc: 'Get your risk assessment immediately along with personalized recommendations for a healthier life.', color: 'text-rose-500', bg: 'bg-rose-50 dark:bg-rose-900/10' },
                        ].map((feature, idx) => (
                            <motion.div
                                key={idx}
                                whileHover={{ y: -8 }}
                                className="p-8 bg-white dark:bg-slate-900 rounded-3xl shadow-xl border border-gray-100 dark:border-slate-800 transition-all duration-300 hover:shadow-2xl group"
                            >
                                <div className={`w-14 h-14 ${feature.bg} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                                    <feature.icon className={`w-7 h-7 ${feature.color}`} />
                                </div>
                                <h3 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white group-hover:text-primary transition-colors">{feature.title}</h3>
                                <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                                    {feature.desc}
                                </p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* About Section - Modernized */}
            <section className="py-24 bg-white dark:bg-slate-950 relative overflow-hidden">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                    <div className="grid md:grid-cols-2 gap-20 items-center">
                        <motion.div
                            initial={{ opacity: 0, x: -50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6 }}
                        >
                            <h2 className="text-4xl md:text-5xl font-bold mb-8 text-gray-900 dark:text-white leading-tight">
                                Understanding <br />
                                <span className="text-primary">Cardiovascular Disease</span>
                            </h2>
                            <div className="space-y-6 text-lg text-slate-600 dark:text-slate-300">
                                <p>
                                    Cardiovascular diseases (CVDs) remain the leading cause of death globally. Early identification of risk factors like hypertension and high cholesterol is crucial for prevention.
                                </p>
                                <p>
                                    Our tool empowers you with knowledge, allowing for timely intervention and lifestyle adjustments.
                                </p>

                                <div className="pt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
                                    {[
                                        'Hypertension Analysis',
                                        'Glucose Monitoring',
                                        'Cholesterol Checks',
                                        'Lifestyle Assessment'
                                    ].map((item, i) => (
                                        <div key={i} className="flex items-center gap-3 p-3 rounded-lg bg-gray-50 dark:bg-slate-900 border border-gray-100 dark:border-slate-800">
                                            <div className="w-2 h-2 rounded-full bg-primary" />
                                            <span className="font-medium text-slate-700 dark:text-slate-200">{item}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, x: 50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6 }}
                            className="relative"
                        >
                            <div className="absolute -inset-4 bg-gradient-to-r from-primary to-sky-400 rounded-3xl opacity-20 blur-2xl -z-10 animate-pulse"></div>
                            <img
                                src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80"
                                alt="Medical Analysis"
                                className="relative rounded-3xl shadow-2xl border-4 border-white dark:border-slate-800 transform rotate-2 hover:rotate-0 transition-transform duration-500"
                            />
                            {/* Floating Card */}
                            <div className="absolute -bottom-8 -left-8 bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-xl border border-gray-100 dark:border-slate-700 max-w-xs hidden md:block animate-bounce-slow">
                                <div className="flex items-center gap-4 mb-3">
                                    <div className="p-3 bg-red-100 text-red-600 rounded-full">
                                        <Heart className="w-6 h-6 fill-current" />
                                    </div>
                                    <div>
                                        <div className="text-sm text-gray-500">Daily Check</div>
                                        <div className="font-bold text-gray-900 dark:text-white">Heart Health</div>
                                    </div>
                                </div>
                                <div className="w-full bg-gray-200 rounded-full h-2">
                                    <div className="bg-primary h-2 rounded-full" style={{ width: '85%' }}></div>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Features Grid - Already good, just tweaking background */}
            <section className="py-24 bg-gray-50 dark:bg-slate-900/50">
                {/* No changes needed to content, just ensuring it flows well */}
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary to-violet-500">Advanced Features</h2>
                        <p className="mt-4 text-slate-600 dark:text-slate-400">Everything you need for comprehensive monitoring</p>
                    </div>
                    <motion.div
                        variants={container}
                        initial="hidden"
                        whileInView="show"
                        viewport={{ once: true }}
                        className="grid md:grid-cols-3 gap-8"
                    >
                        {/* Keeping existing feature cards but perhaps adding hover Glow if I could (already has border hover) */}
                        <motion.div variants={item} className="p-6 bg-white dark:bg-slate-800 rounded-2xl shadow-sm hover:shadow-xl border border-gray-200 dark:border-slate-700 hover:border-sky-500/30 transition-all duration-300">
                            <div className="w-12 h-12 bg-sky-500/10 rounded-xl flex items-center justify-center mb-4 text-sky-500">
                                <Activity className="w-6 h-6" />
                            </div>
                            <h3 className="text-xl font-bold mb-2 text-gray-900 dark:text-white">Track Vitals</h3>
                            <p className="text-gray-600 dark:text-slate-400">Monitor key health indicators like blood pressure and cholesterol levels effectively.</p>
                        </motion.div>

                        <motion.div variants={item} className="p-6 bg-white dark:bg-slate-800 rounded-2xl shadow-sm hover:shadow-xl border border-gray-200 dark:border-slate-700 hover:border-violet-500/30 transition-all duration-300">
                            <div className="w-12 h-12 bg-violet-500/10 rounded-xl flex items-center justify-center mb-4 text-violet-500">
                                <Cpu className="w-6 h-6" />
                            </div>
                            <h3 className="text-xl font-bold mb-2 text-gray-900 dark:text-white">Advanced AI</h3>
                            <p className="text-gray-600 dark:text-slate-400">Our model achieves consistent performance with ~73% accuracy across multiple validation folds.</p>
                        </motion.div>

                        <motion.div variants={item} className="p-6 bg-white dark:bg-slate-800 rounded-2xl shadow-sm hover:shadow-xl border border-gray-200 dark:border-slate-700 hover:border-emerald-500/30 transition-all duration-300">
                            <div className="w-12 h-12 bg-emerald-500/10 rounded-xl flex items-center justify-center mb-4 text-emerald-500">
                                <ShieldAlert className="w-6 h-6" />
                            </div>
                            <h3 className="text-xl font-bold mb-2 text-gray-900 dark:text-white">Instant Results</h3>
                            <p className="text-gray-600 dark:text-slate-400">Get immediate feedback on your risk factors without waiting for lab appointments.</p>
                        </motion.div>
                    </motion.div>
                </div>
            </section>

            {/* How It Works Section - Kept largely same but refined */}
            <section className="py-24 bg-white dark:bg-slate-950">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900 dark:text-white">How It Works</h2>
                        <p className="text-gray-600 dark:text-slate-400">Simple steps to assess your cardiovascular health.</p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-8">
                        {[
                            { step: '01', title: 'Enter Data', desc: 'Input your basic health metrics like age, gender, blood pressure, and cholesterol levels.' },
                            { step: '02', title: 'AI Analysis', desc: 'Our trained Random Forest model processes your data against patterns from thousands of records.' },
                            { step: '03', title: 'Get Results', desc: 'Receive an instant probability score and personalized advice based on your risk profile.' }
                        ].map((item, idx) => (
                            <div key={idx} className="relative p-8 bg-gray-50 dark:bg-slate-900/50 rounded-3xl border border-gray-100 dark:border-slate-800 hover:bg-white dark:hover:bg-slate-800 hover:shadow-2xl transition-all duration-300 group">
                                <span className="absolute -top-6 left-8 text-7xl font-black text-gray-200 dark:text-slate-800 z-0 transition-colors duration-300 group-hover:text-primary/10">{item.step}</span>
                                <div className="relative z-10 pt-4">
                                    <h3 className="text-xl font-bold mb-3 text-gray-900 dark:text-white">{item.title}</h3>
                                    <p className="text-slate-600 dark:text-slate-400">{item.desc}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Global Impact / Stats Section - With CountUp */}
            <section className="py-24 text-white relative overflow-hidden">
                <div className="absolute inset-0 bg-slate-900">
                    <div className="absolute inset-0 bg-primary/20 mix-blend-overlay"></div>
                </div>

                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
                    <h2 className="text-3xl md:text-4xl font-bold mb-16">The Global Impact of Heart Disease</h2>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8 divide-x divide-white/10">
                        <div className="p-4">
                            <div className="text-4xl md:text-6xl font-black mb-2 text-transparent bg-clip-text bg-gradient-to-br from-white to-sky-300">
                                <CountUp end={17.9} suffix="M" />
                            </div>
                            <div className="text-sky-200 font-medium tracking-wide">Deaths Annually</div>
                        </div>
                        <div className="p-4">
                            <div className="text-4xl md:text-6xl font-black mb-2 text-transparent bg-clip-text bg-gradient-to-br from-white to-sky-300">
                                <CountUp end={31} suffix="%" />
                            </div>
                            <div className="text-sky-200 font-medium tracking-wide">Of All Deaths</div>
                        </div>
                        <div className="p-4">
                            <div className="text-4xl md:text-6xl font-black mb-2 text-transparent bg-clip-text bg-gradient-to-br from-white to-sky-300">
                                <CountUp end={80} suffix="%" />
                            </div>
                            <div className="text-sky-200 font-medium tracking-wide">Preventable</div>
                        </div>
                        <div className="p-4 border-r-0">
                            <div className="text-4xl md:text-6xl font-black mb-2 text-transparent bg-clip-text bg-gradient-to-br from-white to-sky-300">
                                #1
                            </div>
                            <div className="text-sky-200 font-medium tracking-wide">Cause of Death</div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Home;
