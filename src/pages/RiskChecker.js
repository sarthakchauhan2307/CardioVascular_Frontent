import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { checkRisk } from '../services/api';
import { Activity, AlertCircle, CheckCircle, User, Calendar, Ruler, Weight, Heart, Info, ChevronRight } from 'lucide-react';

// Helper Component for Text Inputs
const InputField = ({ label, name, value, onChange, placeholder, icon: Icon, unit }) => (
    <div>
        <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-1.5">
            {label}
        </label>

        <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
                <Icon className="h-5 w-5" />
            </div>

            <input
                type="text"
                inputMode="decimal"
                name={name}
                value={value ?? ""}
                onChange={onChange}
                placeholder={placeholder}
                data-type="number"
                className="block w-full pl-10 pr-12 py-3 bg-white dark:bg-slate-800 border border-gray-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary text-gray-900 dark:text-white placeholder-gray-400 transition-all font-medium"
            />

            {unit && (
                <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
                    <span className="text-gray-500 font-medium text-sm">{unit}</span>
                </div>
            )}
        </div>
    </div>
);


// Helper Component for Dropdowns
const SelectField = ({ label, name, value, onChange, icon: Icon, options }) => (
    <div>
        <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-1.5">{label}</label>
        <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
                <Icon className="h-5 w-5" />
            </div>
            <select
                name={name}
                value={value}
                onChange={onChange}
                className="block w-full pl-10 pr-4 py-3 bg-white dark:bg-slate-800 border border-gray-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary text-gray-900 dark:text-white transition-all font-medium appearance-none"
            >
                {options.map(opt => (
                    <option key={opt.value} value={opt.value}>{opt.label}</option>
                ))}
            </select>
            <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none text-gray-500">
                <svg className="h-5 w-5 fill-current" viewBox="0 0 20 20"><path d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" /></svg>
            </div>
        </div>
    </div>
);

const RiskChecker = () => {
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const [formData, setFormData] = useState({
        age: '',
        gender: '1', // 1: Female, 2: Male
        height: '',
        weight: '',
        ap_hi: '',
        ap_lo: '',
        cholesterol: '',
        gluc: '',
        smoke: '0',
        alco: '0',
        active: '1'
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        // For numeric inputs, restrict characters but allow typing
        if (e.target.dataset.type === 'number') {
            if (value === '' || /^\d*\.?\d*$/.test(value)) {
                setFormData({ ...formData, [name]: value });
            }
        } else {
            setFormData({ ...formData, [name]: value });
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        // Validate all fields
        const requiredFields = ['age', 'height', 'weight', 'ap_hi', 'ap_lo', 'cholesterol', 'gluc'];
        const missing = requiredFields.some(field => !formData[field]);
        if (missing) {
            setError("Please fill in all numeric fields properly.");
            setLoading(false);
            return;
        }

        try {
            const payload = {
                age_year: parseInt(formData.age),
                gender: parseInt(formData.gender),
                height: parseFloat(formData.height),
                weight: parseFloat(formData.weight),
                ap_hi: parseFloat(formData.ap_hi),
                ap_lo: parseFloat(formData.ap_lo),
                smoke: parseInt(formData.smoke),
                alco: parseInt(formData.alco),
                active: parseInt(formData.active),
                glucose: parseFloat(formData.gluc),
                cholesterol: parseFloat(formData.cholesterol)
            };

            const response = await checkRisk(payload);

            const probability = response.probability;
            let riskLevel = 'Low';
            if (probability >= 0.75) {
                riskLevel = 'High';
            } else if (probability >= 0.50) {
                riskLevel = 'Moderate';
            }

            const result = {
                ...response,
                riskLevel: riskLevel,
                probability: probability
            };

            navigate('/dashboard', { state: { result, inputData: formData } });
        } catch (err) {
            console.error(err);
            const msg = err.response?.data?.error || err.message || 'Failed to calculate risk.';
            setError(msg);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-gray-50 dark:bg-slate-900 py-10 px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl mx-auto">

                <div className="text-center mb-10">
                    <h1 className="text-3xl font-bold text-gray-900 dark:text-white sm:text-4xl">Check Your Heart Health</h1>
                    <p className="mt-3 text-lg text-gray-500 dark:text-gray-400">Complete the form below to get an instant AI-powered risk assessment.</p>
                </div>

                <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-xl border border-gray-200 dark:border-slate-700 overflow-hidden">
                    <div className="p-6 sm:p-10">
                        {error && (
                            <div className="mb-8 p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-xl flex items-center gap-3 text-red-700 dark:text-red-400">
                                <AlertCircle className="w-5 h-5 flex-shrink-0" />
                                <span className="font-medium">{error}</span>
                            </div>
                        )}

                        <form onSubmit={handleSubmit} className="space-y-8">

                            {/* Personal Details */}
                            <section>
                                <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-5 flex items-center gap-2 border-b border-gray-100 dark:border-slate-700 pb-2">
                                    <User className="w-5 h-5 text-primary" /> Personal Information
                                </h3>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <SelectField
                                        label="Gender"
                                        name="gender"
                                        value={formData.gender}
                                        onChange={handleChange}
                                        icon={User}
                                        options={[
                                            { value: '0', label: 'Female' },
                                            { value: '1', label: 'Male' }
                                        ]}
                                    />
                                    <InputField label="Age" name="age" value={formData.age} onChange={handleChange} placeholder="e.g. 45" icon={Calendar} unit="Years" />
                                    <InputField label="Height" name="height" value={formData.height} onChange={handleChange} placeholder="e.g. 175" icon={Ruler} unit="cm" />
                                    <InputField label="Weight" name="weight" value={formData.weight} onChange={handleChange} placeholder="e.g. 70" icon={Weight} unit="kg" />
                                </div>
                            </section>

                            {/* Vitals */}
                            <section>
                                <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-5 flex items-center gap-2 border-b border-gray-100 dark:border-slate-700 pb-2">
                                    <Activity className="w-5 h-5 text-primary" /> Clinical Metrics
                                </h3>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <InputField label="Systolic BP (High)" name="ap_hi" value={formData.ap_hi} onChange={handleChange} placeholder="120" icon={Activity} unit="mmHg" />
                                    <InputField label="Diastolic BP (Low)" name="ap_lo" value={formData.ap_lo} onChange={handleChange} placeholder="80" icon={Activity} unit="mmHg" />
                                    <InputField label="Cholesterol" name="cholesterol" value={formData.cholesterol} onChange={handleChange} placeholder="Normal: <200" icon={Heart} unit="mg/dL" />
                                    <InputField label="Glucose level" name="gluc" value={formData.gluc} onChange={handleChange} placeholder="Normal: <100" icon={Activity} unit="mg/dL" />
                                </div>
                            </section>

                            {/* Lifestyle */}
                            <section>
                                <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-5 flex items-center gap-2 border-b border-gray-100 dark:border-slate-700 pb-2">
                                    <Info className="w-5 h-5 text-primary" /> Lifestyle Factors
                                </h3>
                                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                    <SelectField
                                        label="Smoking Habit"
                                        name="smoke"
                                        value={formData.smoke}
                                        onChange={handleChange}
                                        icon={CheckCircle}
                                        options={[
                                            { value: '0', label: 'Non-Smoker' },
                                            { value: '1', label: 'Smoker' }
                                        ]}
                                    />
                                    <SelectField
                                        label="Alcohol Consumption"
                                        name="alco"
                                        value={formData.alco}
                                        onChange={handleChange}
                                        icon={CheckCircle}
                                        options={[
                                            { value: '0', label: 'Non-Drinker' },
                                            { value: '1', label: 'Drinker' }
                                        ]}
                                    />
                                    <SelectField
                                        label="Physical Activity"
                                        name="active"
                                        value={formData.active}
                                        onChange={handleChange}
                                        icon={Activity}
                                        options={[
                                            { value: '1', label: 'Active' },
                                            { value: '0', label: 'Sedentary' }
                                        ]}
                                    />
                                </div>
                            </section>

                            <div className="pt-6 border-t border-gray-100 dark:border-slate-700">
                                <button
                                    type="submit"
                                    disabled={loading}
                                    className="w-full bg-primary hover:bg-primary/90 text-white font-bold py-4 px-6 rounded-xl shadow-lg hover:shadow-primary/30 transition-all transform hover:scale-[1.01] flex items-center justify-center gap-3 text-lg disabled:opacity-70 disabled:cursor-not-allowed"
                                >
                                    {loading ? (
                                        <>
                                            <Activity className="animate-spin w-6 h-6" />
                                            Analyzing Health Data...
                                        </>
                                    ) : (
                                        <>
                                            Calculate Risk Profile
                                            <ChevronRight className="w-6 h-6" />
                                        </>
                                    )}
                                </button>
                            </div>

                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default RiskChecker;
