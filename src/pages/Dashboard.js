import React, { useState } from 'react';
import { useLocation, Link, Navigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, Legend, Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, RadialBarChart, RadialBar } from 'recharts';
import { AlertTriangle, CheckCircle, Activity, ArrowLeft, Grid, Download, ShieldAlert, Heart, Scale, Dumbbell, Wine, Flame } from 'lucide-react';

const Dashboard = () => {
    const location = useLocation();
    const { result, inputData } = location.state || {};

    if (!result || !inputData) {
        // For development visualization w/o form sumbit (remove later)
        // return <Navigate to="/check-risk" replace />;
    }

    // Handing missing data gracefully for direct access (dev mode) or invalid state
    // Handing missing data gracefully for direct access (dev mode) or invalid state
    const safeData = inputData || { age: 50, gender: 1, height: 165, weight: 70, ap_hi: 120, ap_lo: 80, gluc: 100, cholesterol: 180, smoke: '0', alco: '0', active: '1' };
    const safeResult = result || { prediction: 0, probability: 0.1 };

    // BMI Calculation
    const heightM = safeData.height / 100;
    const bmi = (safeData.weight / (heightM * heightM)).toFixed(1);
    let bmiCategory = 'Normal';
    let bmiColor = '#10b981';
    if (bmi < 18.5) { bmiCategory = 'Underweight'; bmiColor = '#3b82f6'; }
    else if (bmi >= 25 && bmi < 29.9) { bmiCategory = 'Overweight'; bmiColor = '#f59e0b'; }
    else if (bmi >= 30) { bmiCategory = 'Obese'; bmiColor = '#f43f5e'; }

    // Lifestyle Flags
    const isSmoker = String(safeData.smoke) === '1';
    const isDrinker = String(safeData.alco) === '1';
    const isActive = String(safeData.active) === '1';

    const hasRisk = safeResult.risk === true; // Fallback or remove if unused
    const riskLevel = safeResult.riskLevel || (hasRisk ? "High" : "Low");
    const probability = safeResult.probability ? (safeResult.probability * 100).toFixed(1) : (riskLevel === 'High' ? '75.0' : '15.0');

    // Define color schema based on risk level
    let riskColor = '#10b981'; // Emerald (Low)
    let riskBg = 'bg-emerald-100 dark:bg-emerald-900/10';
    let riskBorder = 'border-emerald-200 dark:border-emerald-500/30';
    let riskIconColor = 'text-emerald-500';
    let riskTextColor = 'text-emerald-700 dark:text-emerald-400'; // Adjusted for dark mode text visibility

    if (riskLevel === 'High') {
        riskColor = '#f43f5e'; // Rose
        riskBg = 'bg-rose-100 dark:bg-rose-900/10';
        riskBorder = 'border-rose-200 dark:border-rose-500/30';
        riskIconColor = 'text-rose-500';
        riskTextColor = 'text-rose-700 dark:text-rose-400';
    } else if (riskLevel === 'Moderate') {
        riskColor = '#f59e0b'; // Amber
        riskBg = 'bg-amber-100 dark:bg-amber-900/10';
        riskBorder = 'border-amber-200 dark:border-amber-500/30';
        riskIconColor = 'text-amber-500';
        riskTextColor = 'text-amber-700 dark:text-amber-400';
    }

    const data = [
        { name: 'Risk', value: parseFloat(probability), color: riskColor },
        { name: 'Health', value: 100 - parseFloat(probability), color: '#334155' },
    ];

    const bpData = [
        { name: 'Your Glucose', value: safeData.gluc, type: 'You' },
        { name: 'Systolic Pressure', value: safeData.ap_hi, type: 'You' },
        { name: 'Diastolic Pressure', value: safeData.ap_lo, type: 'You' },
        { name: 'Your Cholesterol', value: safeData.cholesterol, type: 'You' },
    ];

    // Specific Confusion Matrix values provided by user
    const confusionMatrix = [
        [8180, 2173], // [TN, FP]
        [3185, 6729]  // [FN, TP]
    ];
    const [openedImage, setOpenedImage] = useState(null);
    const cvAccuracies = [0.72910961, 0.73621494, 0.73503072, 0.73717711, 0.72605477];

    return (
        <div className="min-h-[calc(100vh-64px)] py-12 px-4 sm:px-6 lg:px-8 bg-gray-50 dark:bg-slate-950 transition-colors duration-300">
            {/* Image Modal */}
            {openedImage && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="fixed inset-0 z-[60] flex items-center justify-center bg-black/90 p-4 backdrop-blur-sm"
                    onClick={() => setOpenedImage(null)}
                >
                    <motion.img
                        initial={{ scale: 0.9 }}
                        animate={{ scale: 1 }}
                        src={openedImage}
                        alt="Full View"
                        className="max-w-full max-h-screen rounded-lg shadow-2xl cursor-zoom-out"
                    />
                    <button className="absolute top-4 right-4 text-white hover:text-rose-500">
                        <Grid className="w-8 h-8 rotate-45" /> {/* Using Grid as 'X' roughly or just use X icon if imported */}
                    </button>
                </motion.div>
            )}

            <div className="max-w-7xl mx-auto space-y-8">

                {/* Header Section */}
                <div className="flex flex-col md:flex-row items-center justify-between gap-4">
                    <div>
                        <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary to-sky-400">
                            Assessment Dashboard
                        </h1>
                        <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">Review your AI-generated health report</p>
                    </div>
                    <div className="flex items-center gap-3">
                        <Link to="/check-risk" className="flex items-center text-gray-500 dark:text-gray-400 hover:text-primary dark:hover:text-white transition-colors px-4 py-2 rounded-lg hover:bg-gray-100 dark:hover:bg-slate-800">
                            <ArrowLeft className="w-4 h-4 mr-2" /> Re-check
                        </Link>
                    </div>
                </div>

                {/* Score & Risk Overview */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Health Score Card */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="bg-white dark:bg-surface p-6 rounded-2xl shadow-lg border border-gray-100 dark:border-white/5 flex flex-col items-center justify-center relative overflow-hidden"
                    >
                        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary to-sky-400"></div>
                        <h3 className="text-slate-500 dark:text-slate-400 font-medium mb-4 uppercase tracking-wider text-xs">Heart Health Score</h3>
                        <div className="relative">
                            <svg className="w-40 h-40 transform -rotate-90">
                                <circle
                                    className="text-gray-100 dark:text-slate-800"
                                    strokeWidth="12"
                                    stroke="currentColor"
                                    fill="transparent"
                                    r="70"
                                    cx="80"
                                    cy="80"
                                />
                                <circle
                                    className="text-primary transition-all duration-1000 ease-out"
                                    strokeWidth="12"
                                    strokeDasharray={440}
                                    strokeDashoffset={440 - (440 * (100 - parseFloat(probability))) / 100}
                                    strokeLinecap="round"
                                    stroke="currentColor"
                                    fill="transparent"
                                    r="70"
                                    cx="80"
                                    cy="80"
                                />
                            </svg>
                            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-center">
                                <span className="text-4xl font-bold text-gray-900 dark:text-white">{(100 - parseFloat(probability)).toFixed(0)}</span>
                                <span className="block text-xs text-gray-400">/ 100</span>
                            </div>
                        </div>
                        <p className="mt-4 text-center text-sm text-slate-500">
                            Higher is better. Based on your risk probability.
                        </p>
                    </motion.div>

                    {/* Main Result Card */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className={`lg:col-span-2 p-8 rounded-2xl border shadow-lg ${riskBg} ${riskBorder} flex flex-col md:flex-row items-center gap-8 relative overflow-hidden`}
                    >
                        {/* Watermark Icon */}
                        <div className="absolute -right-10 -bottom-10 opacity-5 pointer-events-none">
                            {riskLevel === 'High' && <AlertTriangle className="w-64 h-64" />}
                            {riskLevel === 'Moderate' && <Activity className="w-64 h-64" />}
                            {riskLevel === 'Low' && <CheckCircle className="w-64 h-64" />}
                        </div>

                        <div className="flex-1 relative z-10">
                            <div className="flex items-center gap-3 mb-4">
                                <div className={`p-3 rounded-full bg-white/50 dark:bg-black/20 backdrop-blur-sm ${riskIconColor}`}>
                                    {riskLevel === 'High' && <AlertTriangle className="w-8 h-8" />}
                                    {riskLevel === 'Moderate' && <Activity className="w-8 h-8" />}
                                    {riskLevel === 'Low' && <CheckCircle className="w-8 h-8" />}
                                </div>

                                <h2 className={`text-3xl font-bold ${riskTextColor}`}>
                                    {riskLevel} Risk Detected
                                </h2>
                            </div>
                            <p className="text-lg text-gray-700 dark:text-gray-300 leading-relaxed">
                                Our AI analysis indicates a <span className={`font-bold ${riskTextColor}`}>{probability}% probability</span> of cardiovascular issues.
                                <span className="block mt-2 text-sm opacity-80">This assessment is based on your provided vitals and lifestyle factors compared against global heart health datasets.</span>
                            </p>

                            <div className="mt-6 flex flex-wrap gap-2">
                                {riskLevel === 'High' && (
                                    <div className="flex items-start gap-3 p-4 bg-white/60 dark:bg-black/20 rounded-xl border border-rose-200/50 backdrop-blur-sm w-full">
                                        <ShieldAlert className="w-5 h-5 text-rose-600 flex-shrink-0 mt-0.5" />
                                        <div className="text-sm text-rose-800 dark:text-rose-200">
                                            <strong>Immediate Action Recommended:</strong> Please consult a cardiologist. High-risk indicators detected.
                                        </div>
                                    </div>
                                )}
                                {riskLevel === 'Moderate' && (
                                    <div className="flex items-start gap-3 p-4 bg-white/60 dark:bg-black/20 rounded-xl border border-amber-200/50 backdrop-blur-sm w-full">
                                        <Activity className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
                                        <div className="text-sm text-amber-800 dark:text-amber-200">
                                            <strong>Lifestyle Changes Needed:</strong> You are in a cautionary zone. Improve diet and exercise to lower risk.
                                        </div>
                                    </div>
                                )}

                                {/* Lifestyle Specifics */}
                                {isSmoker && (
                                    <div className="flex items-start gap-3 p-4 bg-white/60 dark:bg-black/20 rounded-xl border border-orange-200/50 backdrop-blur-sm flex-1 min-w-[200px]">
                                        <Flame className="w-5 h-5 text-orange-600 flex-shrink-0 mt-0.5" />
                                        <div className="text-sm text-orange-800 dark:text-orange-200">
                                            <strong>Smoking Risk:</strong> Smoking significantly damages blood vessels. Quitting is the #1 way to lower your risk.
                                        </div>
                                    </div>
                                )}
                                {isDrinker && (
                                    <div className="flex items-start gap-3 p-4 bg-white/60 dark:bg-black/20 rounded-xl border border-purple-200/50 backdrop-blur-sm flex-1 min-w-[200px]">
                                        <Wine className="w-5 h-5 text-purple-600 flex-shrink-0 mt-0.5" />
                                        <div className="text-sm text-purple-800 dark:text-purple-200">
                                            <strong>Alcohol Intake:</strong> Limiting alcohol protects your heart muscle and prevents high blood pressure.
                                        </div>
                                    </div>
                                )}
                                {!isActive && (
                                    <div className="flex items-start gap-3 p-4 bg-white/60 dark:bg-black/20 rounded-xl border border-blue-200/50 backdrop-blur-sm flex-1 min-w-[200px]">
                                        <Dumbbell className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                                        <div className="text-sm text-blue-800 dark:text-blue-200">
                                            <strong>Sedentary Lifestyle:</strong> Increasing activity to 150 mins/week can lower BP and cholesterol naturally.
                                        </div>
                                    </div>
                                )}

                                {riskLevel === 'Low' && !isSmoker && isActive && (
                                    <div className="flex items-start gap-3 p-4 bg-white/60 dark:bg-black/20 rounded-xl border border-emerald-200/50 backdrop-blur-sm w-full">
                                        <Heart className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" />
                                        <div className="text-sm text-emerald-800 dark:text-emerald-200">
                                            <strong>Great Job:</strong> Maintain your healthy lifestyle. Regular check-ups are still advised.
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>

                        <div className="w-56 h-56 relative flex-shrink-0">
                            <ResponsiveContainer width="100%" height="100%">
                                <PieChart>
                                    <Pie
                                        data={data}
                                        cx="50%"
                                        cy="50%"
                                        innerRadius={60}
                                        outerRadius={80}
                                        paddingAngle={5}
                                        dataKey="value"
                                        stroke="none"
                                        cornerRadius={4} // Rounded corners for pie
                                    >
                                        {data.map((entry, index) => (
                                            <Cell key={`cell-${index}`} fill={entry.color} />
                                        ))}
                                    </Pie>
                                    <Tooltip />
                                </PieChart>
                            </ResponsiveContainer>
                            <div className="absolute inset-0 flex items-center justify-center flex-col pointer-events-none">
                                <span className={`text-3xl font-bold ${riskIconColor}`}>{probability}%</span>
                                <span className="text-xs text-gray-500 uppercase tracking-widest font-semibold">Risk</span>
                            </div>
                        </div>
                    </motion.div>
                </div>

                {/* Model Performance & Vitals Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

                    {/* Vitals Charts */}
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.2 }}
                        className="space-y-6"
                    >
                        {/* Bar Chart: Values */}
                        <div className="p-6 bg-white dark:bg-surface rounded-2xl border border-gray-100 dark:border-white/5 shadow-lg">
                            <h3 className="text-xl font-bold mb-6 flex items-center gap-2 text-gray-900 dark:text-white">
                                <Activity className="w-5 h-5 text-primary" />
                                Vitals Analysis
                            </h3>
                            <div className="h-72">
                                <ResponsiveContainer width="100%" height="100%">
                                    <BarChart data={bpData}>
                                        <XAxis dataKey="name" stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
                                        <YAxis stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
                                        <Tooltip
                                            contentStyle={{ backgroundColor: 'var(--bg-surface)', border: 'none', borderRadius: '8px', color: 'var(--text-primary)' }}
                                            cursor={{ fill: 'transparent' }}
                                        />
                                        <Bar dataKey="value" fill="#0ea5e9" radius={[4, 4, 0, 0]} barSize={40}>
                                            {
                                                bpData.map((entry, index) => (
                                                    <Cell key={`cell-${index}`} fill={entry.type === 'You' ? (entry.value > (index === 0 ? 140 : 200) ? '#f43f5e' : '#0ea5e9') : '#64748b'} />
                                                ))
                                            }
                                        </Bar>
                                    </BarChart>
                                </ResponsiveContainer>
                            </div>
                        </div>

                        {/* Radar Chart: Comparison */}
                        <div className="p-6 bg-white dark:bg-surface rounded-2xl border border-gray-100 dark:border-white/5 shadow-lg">
                            <h3 className="text-lg font-bold mb-4 text-gray-900 dark:text-white">Health Profile Shape</h3>
                            <div className="h-72 w-full">
                                <ResponsiveContainer width="100%" height="100%">
                                    <RadarChart cx="50%" cy="50%" outerRadius="80%" data={[
                                        { subject: 'Systolic BP', A: safeData.ap_hi, B: 120, fullMark: 200 },
                                        { subject: 'Diastolic BP', A: safeData.ap_lo, B: 80, fullMark: 120 },
                                        { subject: 'Glucose', A: safeData.gluc, B: 100, fullMark: 200 },
                                        { subject: 'Cholesterol', A: safeData.cholesterol, B: 180, fullMark: 300 },
                                    ]}>
                                        <PolarGrid stroke="#e2e8f0" />
                                        <PolarAngleAxis dataKey="subject" tick={{ fill: '#94a3b8', fontSize: 12 }} />
                                        <PolarRadiusAxis angle={30} domain={[0, 250]} tick={false} axisLine={false} />
                                        <Radar
                                            name="You"
                                            dataKey="A"
                                            stroke="#0ea5e9"
                                            strokeWidth={2}
                                            fill="#0ea5e9"
                                            fillOpacity={0.4}
                                        />
                                        <Radar
                                            name="Ideal"
                                            dataKey="B"
                                            stroke="#10b981"
                                            strokeWidth={2}
                                            fill="#10b981"
                                            fillOpacity={0.1}
                                        />
                                        <Legend wrapperStyle={{ fontSize: '12px', paddingTop: '10px' }} />
                                        <Tooltip contentStyle={{ backgroundColor: 'var(--bg-surface)', borderRadius: '8px', border: 'none' }} />
                                    </RadarChart>
                                </ResponsiveContainer>
                            </div>
                            <p className="text-xs text-center text-gray-500 mt-2">Comparison of your metrics (Blue) vs Ideal levels (Green)</p>
                        </div>

                        {/* Body Metrics: BMI */}
                        <div className="p-6 bg-white dark:bg-surface rounded-2xl border border-gray-100 dark:border-white/5 shadow-lg">
                            <h3 className="text-lg font-bold mb-4 text-gray-900 dark:text-white flex items-center gap-2">
                                <Scale className="w-5 h-5 text-gray-500" />
                                Body Analysis
                            </h3>
                            <div className="flex items-center gap-6">
                                <div className="relative w-24 h-24 flex items-center justify-center rounded-full border-4" style={{ borderColor: bmiColor }}>
                                    <div className="text-center">
                                        <span className="block text-2xl font-bold text-gray-900 dark:text-white">{bmi}</span>
                                        <span className="text-[10px] text-gray-500 uppercase">BMI</span>
                                    </div>
                                </div>
                                <div>
                                    <div className="text-sm text-gray-500 mb-1">Weight Status</div>
                                    <div className="text-xl font-bold" style={{ color: bmiColor }}>{bmiCategory}</div>
                                    <div className="text-xs text-slate-400 mt-2">
                                        Height: {safeData.height}cm | Weight: {safeData.weight}kg
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Radial Bar Chart: Severity Monitor */}
                        <div className="p-6 bg-white dark:bg-surface rounded-2xl border border-gray-100 dark:border-white/5 shadow-lg">
                            <h3 className="text-lg font-bold mb-4 text-gray-900 dark:text-white">Metric Severity Monitor</h3>
                            <div className="h-64 w-full">
                                <ResponsiveContainer width="100%" height="100%">
                                    <RadialBarChart cx="50%" cy="50%" innerRadius="10%" outerRadius="100%" barSize={15} data={[
                                        { name: 'Systolic BP', value: Math.min(100, (safeData.ap_hi / 180) * 100), fill: safeData.ap_hi > 140 ? '#f43f5e' : '#0ea5e9' },
                                        { name: 'Diastolic BP', value: Math.min(100, (safeData.ap_lo / 100) * 100), fill: safeData.ap_lo > 90 ? '#f43f5e' : '#8b5cf6' },
                                        { name: 'Glucose', value: Math.min(100, (safeData.gluc / 200) * 100), fill: safeData.gluc > 120 ? '#f43f5e' : '#10b981' },
                                        { name: 'Cholesterol', value: Math.min(100, (safeData.cholesterol / 250) * 100), fill: safeData.cholesterol > 200 ? '#f43f5e' : '#f59e0b' },
                                    ]}>
                                        <RadialBar
                                            minAngle={15}
                                            label={{ position: 'insideStart', fill: '#fff', fontSize: '10px' }}
                                            background
                                            clockWise
                                            dataKey="value"
                                        />
                                        <Legend iconSize={10} layout="vertical" verticalAlign="middle" wrapperStyle={{ right: 0, fontSize: '12px' }} />
                                        <Tooltip contentStyle={{ backgroundColor: 'var(--bg-surface)', borderRadius: '8px', border: 'none' }} />
                                    </RadialBarChart>
                                </ResponsiveContainer>
                            </div>
                            <p className="text-xs text-center text-gray-500 mt-2">Relative severity of each metric (normalized)</p>
                        </div>
                    </motion.div>

                    {/* Model Metrics */}
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.3 }}
                        className="space-y-6"
                    >
                        {/* Accuracy Card */}
                        <div className="p-6 bg-white dark:bg-surface rounded-2xl border border-gray-100 dark:border-white/5 shadow-lg">
                            <h3 className="text-xl font-bold mb-4 text-gray-900 dark:text-white">Model Metrics</h3>
                            <div className="grid grid-cols-2 gap-4">
                                <div className="p-4 bg-gray-50 dark:bg-background rounded-xl text-center">
                                    <span className="block text-3xl font-bold text-primary">73.56%</span>
                                    <span className="text-sm text-gray-500">Overall Accuracy</span>
                                </div>
                                <div className="space-y-2">
                                    <h4 className="text-xs font-semibold text-gray-500 uppercase">CV Accuracies (5 K-Fold)</h4>
                                    <div className="text-xs space-y-1 text-gray-600 dark:text-gray-400">
                                        {cvAccuracies.map((val, idx) => (
                                            <div key={idx} className="flex justify-between">
                                                <span>Fold {idx + 1}:</span>
                                                <span className="font-mono text-primary">{(val * 100).toFixed(2)}%</span>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Confusion Matrix & Correlation & ROC */}
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6">
                            <div className="p-6 bg-white dark:bg-surface rounded-2xl border border-gray-100 dark:border-white/5 shadow-lg">
                                <h3 className="text-lg font-bold mb-4 flex items-center gap-2 text-gray-900 dark:text-white">
                                    <Grid className="w-5 h-5 text-gray-400" />
                                    Confusion Matrix
                                </h3>

                                <div className="relative flex justify-center py-4">
                                    {/* Axis Labels */}
                                    <div className="absolute -left-2 top-1/2 -translate-y-1/2 -rotate-90 text-xs font-bold text-gray-500">Actual</div>
                                    <div className="absolute top-0 left-1/2 -translate-x-1/2 text-xs font-bold text-gray-500">Predicted</div>

                                    <div className="grid grid-cols-2 gap-2">
                                        {/* Row 0 */}
                                        <div className="bg-emerald-100 dark:bg-emerald-900/30 p-4 rounded-lg flex flex-col items-center justify-center border border-emerald-200 dark:border-emerald-500/20 w-24 h-24" title="True Negative">
                                            <span className="text-xl font-bold text-emerald-700 dark:text-emerald-400">{confusionMatrix[0][0]}</span>
                                            <span className="text-[10px] uppercase text-emerald-600/70 dark:text-emerald-400/50">TN</span>
                                        </div>
                                        <div className="bg-rose-100 dark:bg-rose-900/20 p-4 rounded-lg flex flex-col items-center justify-center border border-rose-200 dark:border-rose-500/20 w-24 h-24" title="False Positive">
                                            <span className="text-xl font-bold text-rose-700 dark:text-rose-400">{confusionMatrix[0][1]}</span>
                                            <span className="text-[10px] uppercase text-rose-600/70 dark:text-rose-400/50">FP</span>
                                        </div>

                                        {/* Row 1 */}
                                        <div className="bg-rose-100 dark:bg-rose-900/20 p-4 rounded-lg flex flex-col items-center justify-center border border-rose-200 dark:border-rose-500/20 w-24 h-24" title="False Negative">
                                            <span className="text-xl font-bold text-rose-700 dark:text-rose-400">{confusionMatrix[1][0]}</span>
                                            <span className="text-[10px] uppercase text-rose-600/70 dark:text-rose-400/50">FN</span>
                                        </div>
                                        <div className="bg-emerald-100 dark:bg-emerald-900/30 p-4 rounded-lg flex flex-col items-center justify-center border border-emerald-200 dark:border-emerald-500/20 w-24 h-24" title="True Positive">
                                            <span className="text-xl font-bold text-emerald-700 dark:text-emerald-400">{confusionMatrix[1][1]}</span>
                                            <span className="text-[10px] uppercase text-emerald-600/70 dark:text-emerald-400/50">TP</span>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* ROC Curve */}
                            <div className="p-6 bg-white dark:bg-surface rounded-2xl border border-gray-100 dark:border-white/5 shadow-lg flex flex-col">
                                <div className="flex items-center justify-between mb-4">
                                    <h3 className="text-lg font-bold flex items-center gap-2 text-gray-900 dark:text-white">
                                        <Activity className="w-5 h-5 text-gray-400" />
                                        ROC Curve
                                    </h3>
                                    <button className="text-xs text-primary hover:text-sky-400 font-medium" onClick={() => setOpenedImage("/roc_curve.png")}>
                                        View Full Size
                                    </button>
                                </div>
                                <div
                                    className="flex-1 flex items-center justify-center bg-gray-50 dark:bg-black/20 rounded-xl overflow-hidden p-2 cursor-zoom-in group border border-gray-100 dark:border-white/5 transition-all hover:border-primary/50"
                                    onClick={() => setOpenedImage("/roc_curve.png")}
                                    title="Click to expand"
                                >
                                    <img
                                        src="/roc_curve.png"
                                        alt="ROC Curve"
                                        className="max-h-64 object-contain rounded-lg group-hover:scale-105 transition-transform duration-500"
                                    />
                                </div>
                            </div>

                        <div className="col-span-1 md:col-span-2 p-6 bg-white dark:bg-surface rounded-2xl border border-gray-100 dark:border-white/5 shadow-lg flex flex-col">
                                <h3 className="text-lg font-bold mb-4 flex items-center gap-2 text-gray-900 dark:text-white">
                                    <Activity className="w-5 h-5 text-gray-400" />
                                    Classification Report
                                </h3>
                                
                                <div className="overflow-x-auto">
                                    <table className="w-full text-sm text-center">
                                        <thead>
                                            <tr className="border-b border-gray-100 dark:border-white/10 text-gray-500 dark:text-gray-400">
                                                <th className="py-3 px-2 text-left font-medium">Metric</th>
                                                <th className="py-3 px-2 font-medium">Precision</th>
                                                <th className="py-3 px-2 font-medium">Recall</th>
                                                <th className="py-3 px-2 font-medium">F1-Score</th>
                                                <th className="py-3 px-2 font-medium">Support</th>
                                            </tr>
                                        </thead>
                                        <tbody className="divide-y divide-gray-100 dark:divide-white/5">
                                            <tr className="hover:bg-gray-50 dark:hover:bg-white/5 transition-colors">
                                                <td className="py-3 px-2 text-left font-medium text-gray-900 dark:text-white">Class 0 (No Risk)</td>
                                                <td className="py-3 px-2 text-emerald-600 dark:text-emerald-400">0.71</td>
                                                <td className="py-3 px-2 text-emerald-600 dark:text-emerald-400">0.81</td>
                                                <td className="py-3 px-2 text-emerald-600 dark:text-emerald-400">0.76</td>
                                                <td className="py-3 px-2 text-gray-600 dark:text-gray-400">10,353</td>
                                            </tr>
                                            <tr className="hover:bg-gray-50 dark:hover:bg-white/5 transition-colors">
                                                <td className="py-3 px-2 text-left font-medium text-gray-900 dark:text-white">Class 1 (Risk)</td>
                                                <td className="py-3 px-2 text-rose-600 dark:text-rose-400">0.77</td>
                                                <td className="py-3 px-2 text-rose-600 dark:text-rose-400">0.65</td>
                                                <td className="py-3 px-2 text-rose-600 dark:text-rose-400">0.70</td>
                                                <td className="py-3 px-2 text-gray-600 dark:text-gray-400">9,914</td>
                                            </tr>
                                            <tr className="bg-gray-50/50 dark:bg-white/5 font-medium border-t-2 border-gray-100 dark:border-white/10">
                                                <td className="py-3 px-2 text-left text-gray-900 dark:text-white">Accuracy</td>
                                                <td className="py-3 px-2" colSpan="2"></td>
                                                <td className="py-3 px-2 text-primary">0.73</td>
                                                <td className="py-3 px-2 text-gray-600 dark:text-gray-400">20,267</td>
                                            </tr>
                                            <tr className="hover:bg-gray-50 dark:hover:bg-white/5 transition-colors">
                                                <td className="py-3 px-2 text-left font-medium text-gray-900 dark:text-white">Macro Avg</td>
                                                <td className="py-3 px-2 text-gray-600 dark:text-gray-400">0.74</td>
                                                <td className="py-3 px-2 text-gray-600 dark:text-gray-400">0.73</td>
                                                <td className="py-3 px-2 text-gray-600 dark:text-gray-400">0.73</td>
                                                <td className="py-3 px-2 text-gray-600 dark:text-gray-400">20,267</td>
                                            </tr>
                                            <tr className="hover:bg-gray-50 dark:hover:bg-white/5 transition-colors">
                                                <td className="py-3 px-2 text-left font-medium text-gray-900 dark:text-white">Weighted Avg</td>
                                                <td className="py-3 px-2 text-gray-600 dark:text-gray-400">0.74</td>
                                                <td className="py-3 px-2 text-gray-600 dark:text-gray-400">0.73</td>
                                                <td className="py-3 px-2 text-gray-600 dark:text-gray-400">0.73</td>
                                                <td className="py-3 px-2 text-gray-600 dark:text-gray-400">20,267</td>
                                            </tr>
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                            
                            {/* Feature Correlation - Full width on mobile/md, but maybe share space with others in large if needed. Keeping as is or moving below */}
                            <div className="col-span-1 md:col-span-2 p-6 bg-white dark:bg-surface rounded-2xl border border-gray-100 dark:border-white/5 shadow-lg flex flex-col">
                                <div className="flex items-center justify-between mb-4">
                                    <h3 className="text-lg font-bold flex items-center gap-2 text-gray-900 dark:text-white">
                                        <Activity className="w-5 h-5 text-gray-400" />
                                        Feature Correlation
                                    </h3>
                                    <button className="text-xs text-primary hover:text-sky-400 font-medium" onClick={() => setOpenedImage("/correlation_matrix.png")}>
                                        View Full Size
                                    </button>
                                </div>
                                <div
                                    className="flex-1 flex items-center justify-center bg-gray-50 dark:bg-black/20 rounded-xl overflow-hidden p-2 cursor-zoom-in group border border-gray-100 dark:border-white/5 transition-all hover:border-primary/50"
                                    onClick={() => setOpenedImage("/correlation_matrix.png")}
                                    title="Click to expand"
                                >
                                    <img
                                        src="/correlation_matrix.png"
                                        alt="Correlation Matrix"
                                        className="max-h-80 object-contain rounded-lg group-hover:scale-105 transition-transform duration-500"
                                    />
                                </div>
                            </div>
                        </div>
                    </motion.div>

                </div>

            </div>
        </div>
    );
};

export default Dashboard;
