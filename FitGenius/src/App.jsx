import React, { useState, useCallback, useMemo, createContext, useContext, useEffect } from 'react';
import './styles.css'; 

const translations = {
  en: {
    appTitle: "FitGenius",
    appDescription: "Your AI-Powered Fitness and Diet Planner",
    personalInfo: "Personal Info",
    fitnessGoals: "Fitness Goals",
    dietaryNeeds: "Dietary Needs",
    weight: "Weight",
    height: "Height",
    kg: "kg",
    lbs: "lbs",
    cm: "cm",
    ft_in: "ft/in",
    age: "Age",
    gender: "Gender",
    male: "Male",
    female: "Female",
    other: "Other",
    primaryGoal: "Primary Goal",
    buildMuscle: "Build Muscle",
    loseWeight: "Lose Weight",
    increaseStrength: "Increase Strength",
    generalFitness: "General Fitness",
    fitnessLevel: "Fitness Level",
    beginner: "Beginner",
    intermediate: "Intermediate",
    advanced: "Advanced",
    daysPerWeek: "Days per Week",
    days: (d) => `${d} Days`,
    equipment: "Available Equipment",
    gym: "Full Gym",
    homeGym: "Home Gym (Dumbbells, Bands)",
    bodyweight: "Bodyweight Only",
    includeDiet: "Include a Personalized Diet Plan",
    dietaryPreference: "Dietary Preference",
    anything: "Anything",
    nonVegetarian: "Non-Vegetarian",
    vegetarian: "Vegetarian",
    vegan: "Vegan",
    allergies: "Allergies or Foods to Avoid",
    back: "Back",
    next: "Next",
    generatePlan: "Generate My Plan",
    generating: "Generating...",
    generationFailed: "Generation Failed",
    startOver: "Start Over",
    yourPlan: "Your Personalized Plan",
    todaysPlan: "Today's Plan",
    progressHistory: "Progress & History",
    planDescription: "Here is your generated plan. Check off items as you complete them.",
    workoutPlan: "Workout Plan",
    dietPlan: "Diet Plan",
    printOrSave: "Print / Save as PDF",
    createNewPlan: "Create a New Plan",
    bmiCalculator: "BMI Calculator",
    bmiResult: (bmi, category) => `Your BMI: ${bmi} (${category})`,
    underweight: "Underweight",
    normalWeight: "Normal Weight",
    overweight: "Overweight",
    obese: "Obese",
    enterMetrics: "Enter weight and height to see BMI.",
    waterIntake: "Daily Water Intake Goal",
    waterResult: (liters, ounces) => `~${liters} liters / ${ounces} ounces`,
    logWeight: "Log Today's Weight",
    currentWeight: "Current Weight",
    log: "Log",
    weightHistory: "Weight History",
    noHistory: "No weight history yet. Log your weight to get started!",
    weightChart: "Weight Progress Chart",
  },
  hi: {
    appTitle: "फिटजीनियस",
    appDescription: "आपका एआई-संचालित फिटनेस और आहार योजनाकार",
    personalInfo: "व्यक्तिगत जानकारी",
    fitnessGoals: "फिटनेस लक्ष्य",
    dietaryNeeds: "आहार संबंधी आवश्यकताएँ",
    weight: "वजन",
    height: "ऊंचाई",
    kg: "किग्रा",
    lbs: "पाउंड",
    cm: "सेमी",
    ft_in: "फीट/इंच",
    age: "आयु",
    gender: "लिंग",
    male: "पुरुष",
    female: "महिला",
    other: "अन्य",
    primaryGoal: "प्राथमिक लक्ष्य",
    buildMuscle: "मांसपेशियां बनाना",
    loseWeight: "वजन कम करना",
    increaseStrength: "ताकत बढ़ाना",
    generalFitness: "सामान्य फिटनेस",
    fitnessLevel: "फिटनेस स्तर",
    beginner: "शुरुआती",
    intermediate: "मध्यम",
    advanced: "उन्नत",
    daysPerWeek: "प्रति सप्ताह दिन",
    days: (d) => `${d} दिन`,
    equipment: "उपलब्ध उपकरण",
    gym: "जिम",
    homeGym: "होम जिम (डम्बल, बैंड)",
    bodyweight: "केवल बॉडीवेट",
    includeDiet: "एक व्यक्तिगत आहार योजना शामिल करें",
    dietaryPreference: "आहार वरीयता",
    anything: "कुछ भी",
    nonVegetarian: "मांसाहारी",
    vegetarian: "शाकाहारी",
    vegan: "वेगन",
    allergies: "एलर्जी या खाद्य पदार्थ जिनसे बचें",
    back: "वापस",
    next: "अगला",
    generatePlan: "मेरी योजना बनाएं",
    generating: "बनाया जा रहा है...",
    generationFailed: "योजना बनाने में विफल",
    startOver: "फिर से शुरू करें",
    yourPlan: "आपकी व्यक्तिगत योजना",
    todaysPlan: "आज की योजना",
    progressHistory: "प्रगति और इतिहास",
    planDescription: "यह आपकी उत्पन्न योजना है। जैसे ही आप उन्हें पूरा करते हैं, आइटम चेक करें।",
    workoutPlan: "वर्कआउट योजना",
    dietPlan: "आहार योजना",
    printOrSave: "प्रिंट / पीडीएफ के रूप में सहेजें",
    createNewPlan: "एक नई योजना बनाएं",
    bmiCalculator: "बीएमआई कैलकुलेटर",
    bmiResult: (bmi, category) => `आपका बीएमआई: ${bmi} (${category})`,
    underweight: "कम वजन",
    normalWeight: "सामान्य वजन",
    overweight: "अधिक वजन",
    obese: "मोटापा",
    enterMetrics: "बीएमआई देखने के लिए वजन और ऊंचाई दर्ज करें।",
    waterIntake: "दैनिक पानी का सेवन लक्ष्य",
    waterResult: (liters, ounces) => `~${liters} लीटर / ${ounces} औंस`,
    logWeight: "आज का वज़न दर्ज करें",
    currentWeight: "वर्तमान वज़न",
    log: "दर्ज करें",
    weightHistory: "वजन का इतिहास",
    noHistory: "अभी तक कोई वजन इतिहास नहीं है। आरंभ करने के लिए अपना वजन दर्ज करें!",
    weightChart: "वजन प्रगति चार्ट",
  }
};

const LanguageContext = createContext();
const LanguageProvider = ({ children }) => {
    const [language, setLanguage] = useState('en');
    const t = useCallback((key, ...args) => {
        let template = translations[language][key] || translations['en'][key];
        return typeof template === 'function' ? template(...args) : template;
    }, [language]);
    return <LanguageContext.Provider value={{ language, setLanguage, t }}>{children}</LanguageContext.Provider>;
};
const useTranslation = () => useContext(LanguageContext);

const useStickyState = (defaultValue, key) => {
    const [value, setValue] = useState(() => {
        try {
            const stickyValue = window.localStorage.getItem(key);
            return stickyValue !== null ? JSON.parse(stickyValue) : defaultValue;
        } catch (error) {
            console.error("Error parsing sticky state from localStorage", error);
            return defaultValue;
        }
    });
    useEffect(() => {
        try {
            window.localStorage.setItem(key, JSON.stringify(value));
        } catch (error) {
            console.error("Error setting sticky state to localStorage", error);
        }
    }, [key, value]);
    return [value, setValue];
};

const Card = ({ children, className = '' }) => <div className={`card ${className}`}>{children}</div>;
const CardHeader = ({ children, className = '' }) => <div className={`card-header ${className}`}>{children}</div>;
const CardTitle = ({ children, className = '' }) => <h2 className={`card-title ${className}`}>{children}</h2>;
const CardDescription = ({ children, className = '' }) => <p className={`card-description ${className}`}>{children}</p>;
const CardContent = ({ children, className = '' }) => <div className={`card-content ${className}`}>{children}</div>;
const CardFooter = ({ children, className = '' }) => <div className={`card-footer ${className}`}>{children}</div>;
const Button = ({ children, onClick, disabled = false, variant = 'primary', className = '' }) => (
    <button onClick={onClick} disabled={disabled} className={`btn btn-${variant} ${className}`}>{children}</button>
);
const Loader = ({text}) => (
    <div className="loader-container">
        <svg className="loader-svg" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
        </svg>
        <p>{text}</p>
    </div>
);
const Input = ({ label, id, type = 'text', value, onChange, placeholder, required = false }) => (
  <div className="form-group">
    <label htmlFor={id}>{label} {required && <span style={{color: 'red'}}>*</span>}</label>
    <input id={id} type={type} value={value} onChange={onChange} placeholder={placeholder} required={required} className="form-input" />
  </div>
);
const Select = ({ label, id, value, onChange, children, required = false }) => (
  <div className="form-group">
    <label htmlFor={id}>{label} {required && <span style={{color: 'red'}}>*</span>}</label>
    <select id={id} value={value} onChange={onChange} required={required} className="form-select">{children}</select>
  </div>
);
const Checkbox = ({ label, id, checked, onChange }) => (
    <div className="checkbox-group">
        <input type="checkbox" id={id} checked={checked} onChange={onChange} className="form-checkbox" />
        <label htmlFor={id}>{label}</label>
    </div>
);
const Stepper = ({ currentStep, steps }) => (
    <nav className="stepper" aria-label="Progress">
        <ol>
            {steps.map((step, index) => (
                <li key={step} className={`stepper-item ${index === currentStep ? 'active' : ''}`}>
                    {index > 0 && <div className="stepper-separator">{'>'}</div>}
                    <div className="step-indicator">{index + 1}</div>
                    <span className="step-label">{step}</span>
                </li>
            ))}
        </ol>
    </nav>
);

function FitGeniusApp() {
    const { t, setLanguage, language } = useTranslation();
    
    const [formData, setFormData] = useStickyState({
        weightKg: '', heightCm: '', age: '', gender: 'male',
        goal: 'build-muscle', level: 'intermediate', days: '4',
        equipment: 'gym', includeDiet: true, dietType: 'non-vegetarian', allergies: ''
    }, 'fitgenius-formData');
    
    const [generatedPlan, setGeneratedPlan] = useStickyState(null, 'fitgenius-plan');
    const [progressData, setProgressData] = useStickyState({ completed: {}, weightHistory: [] }, 'fitgenius-progress');
    
    const [view, setView] = useState(generatedPlan ? 'dashboard' : 'form'); 
    const [step, setStep] = useState(0);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState(null);

    const handleGeneratePlan = useCallback(async () => {
        setIsLoading(true);
        setError(null);
        
        const prompt = `
          You are FitGenius, an expert fitness coach. Create a comprehensive workout and diet plan based on the following user profile.
          - Profile: ${formData.age} year old ${formData.gender}, weighing ${formData.weightKg}kg at ${formData.heightCm}cm tall.
          - Primary Goal: ${formData.goal}.
          - Experience Level: ${formData.level}.
          - Workout Frequency: ${formData.days} days per week.
          - Available Equipment: ${formData.equipment}.
          - Diet Plan: ${formData.includeDiet ? `Generate a ${formData.dietType} diet plan. The user has the following allergies or foods to avoid: ${formData.allergies || 'none'}` : 'No diet plan is requested.'}
        `;
        
        const responseSchema = {
            type: "OBJECT",
            properties: {
                workoutPlan: { type: "ARRAY", items: { type: "OBJECT", properties: { day: { type: "STRING" }, focus: { type: "STRING" }, exercises: { type: "ARRAY", items: { type: "OBJECT", properties: { name: { type: "STRING" }, sets: { type: "STRING" }, reps: { type: "STRING" }, notes: { type: "STRING" } } } } } } },
                dietPlan: { 
                    type: "OBJECT", 
                    nullable: true, 
                    properties: { 
                        intro: { type: "STRING" }, 
                        schedule: { type: "ARRAY", items: { type: "OBJECT", properties: { day: { type: "STRING" }, meals: { type: "ARRAY", items: { type: "OBJECT", properties: { name: { type: "STRING" }, items: { type: "ARRAY", items: { type: "STRING" } } } } } } } } 
                    } 
                }
            },
            required: ["workoutPlan", "dietPlan"]
        };

        try {
            const apiKey = import.meta.env.VITE_GEMINI_API_KEY ;
            if (!apiKey) {
                console.warn("API key is missing. Using mock data.");
                const mockPlan = { workoutPlan: [{day: "Day 1", focus: "Full Body Strength", exercises: [{name: "Squats", sets: "3", reps: "8-12"}, {name: "Push-ups", sets: "3", reps: "As many as possible"}]}], dietPlan: {intro: "Aim for 2500 calories", schedule: [{day: "Day 1", meals: [{name: "Breakfast", items: ["Oats", "Berries"]}]}]} };
                setGeneratedPlan(mockPlan);
                setProgressData({ completed: {}, weightHistory: progressData.weightHistory });
                setView('dashboard');
                return;
            }
            const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`;
            
            const payload = {
                contents: [{ role: "user", parts: [{ text: prompt }] }],
                generation_config: {
                    response_mime_type: "application/json",
                    response_schema: responseSchema
                }
            };

            const response = await fetch(apiUrl, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) });
            
            if (!response.ok) {
                const errorBody = await response.json();
                console.error("API Error Body:", errorBody);
                throw new Error(errorBody.error.message);
            }

            const result = await response.json();
            if (result.candidates?.[0]?.content?.parts?.[0]) {
                const text = result.candidates[0].content.parts[0].text;
                const plan = JSON.parse(text);
                setGeneratedPlan(plan);
                setProgressData({ completed: {}, weightHistory: progressData.weightHistory }); 
                setView('dashboard');
            } else { 
                throw new Error('Could not parse plan from API response.'); 
            }
        } catch (err) {
            setError(err.message);
        } finally {
            setIsLoading(false);
        }
    }, [formData, setGeneratedPlan, setProgressData, progressData.weightHistory]);

    if (isLoading) return <Loader text={t('generating')}/>;

    return (
        <div className="app-container">
            <div className="main-content">
                <header className="app-header">
                    <h1>{t('appTitle')}</h1>
                    <p>{t('appDescription')}</p>
                    <div className="language-selector-wrapper">
                        <select onChange={(e) => setLanguage(e.target.value)} value={language} className="form-select">
                            <option value="en">English</option>
                            <option value="hi">हिन्दी</option>
                        </select>
                    </div>
                </header>

                {view === 'form' && (
                    <FormWizard
                        t={t}
                        step={step} setStep={setStep}
                        formData={formData} setFormData={setFormData}
                        onSubmit={handleGeneratePlan}
                        error={error}
                    />
                )}

                {view === 'dashboard' && generatedPlan && (
                    <Dashboard
                        t={t}
                        plan={generatedPlan}
                        progressData={progressData}
                        setProgressData={setProgressData}
                        onStartOver={() => { setView('form'); setStep(0); }}
                    />
                )}
            </div>
        </div>
    );
}

const FormWizard = ({ t, step, setStep, formData, setFormData, onSubmit, error }) => {
    const steps = useMemo(() => [t('personalInfo'), t('fitnessGoals'), t('dietaryNeeds')], [t]);
    const [weightUnit, setWeightUnit] = useState('kg');
    const [heightUnit, setHeightUnit] = useState('cm');
    const [displayWeight, setDisplayWeight] = useState(formData.weightKg);
    const [displayHeight, setDisplayHeight] = useState({ ft: '', in: '' });

    useEffect(() => {
        if (weightUnit === 'lbs') {
            setDisplayWeight(formData.weightKg ? (formData.weightKg * 2.20462).toFixed(1) : '');
        } else {
            setDisplayWeight(formData.weightKg);
        }
    }, [weightUnit, formData.weightKg]);

    useEffect(() => {
        if (heightUnit === 'ft_in') {
            if (formData.heightCm) {
                const totalInches = formData.heightCm / 2.54;
                const ft = Math.floor(totalInches / 12);
                const inch = (totalInches % 12).toFixed(1);
                setDisplayHeight({ ft: String(ft), in: String(inch) });
            } else {
                setDisplayHeight({ ft: '', in: '' });
            }
        }
    }, [heightUnit, formData.heightCm]);

    const handleWeightChange = (e) => {
        const value = e.target.value;
        setDisplayWeight(value);
        if (weightUnit === 'lbs') {
            setFormData(f => ({ ...f, weightKg: value ? (value / 2.20462).toFixed(2) : '' }));
        } else {
            setFormData(f => ({ ...f, weightKg: value }));
        }
    };
    
    const handleHeightCmChange = (e) => {
        setFormData(f => ({ ...f, heightCm: e.target.value }));
    };

    const handleHeightFtInChange = (e) => {
        const { id, value } = e.target;
        const newDisplayHeight = { ...displayHeight, [id]: value };
        setDisplayHeight(newDisplayHeight);

        const ft = newDisplayHeight.ft || 0;
        const inch = newDisplayHeight.in || 0;
        if(ft || inch) {
            const totalInches = (parseFloat(ft) * 12) + parseFloat(inch);
            setFormData(f => ({ ...f, heightCm: (totalInches * 2.54).toFixed(2) }));
        } else {
            setFormData(f => ({...f, heightCm: ''}));
        }
    };

    const handleChange = (e) => {
        const { id, value, type, checked } = e.target;
        setFormData(prev => ({ ...prev, [id]: type === 'checkbox' ? checked : value }));
    };
    
    const validateStep = () => {
        if (step === 0) return formData.weightKg && formData.heightCm && formData.age;
        if (step === 2 && formData.includeDiet) return formData.dietType;
        return true;
    };
    
    const renderStepContent = () => {
        switch(step) {
          case 0: return (
            <>
              <div className="form-grid">
                <div className="form-group">
                  <label>{t('weight')}</label>
                  <div className="input-with-unit">
                    <input type="number" value={displayWeight} onChange={handleWeightChange} placeholder={weightUnit === 'kg' ? 'e.g., 75' : 'e.g., 165'} className="form-input" />
                    <div className="unit-toggle-group">
                      <button onClick={() => setWeightUnit('kg')} className={`unit-toggle-btn ${weightUnit === 'kg' ? 'active' : ''}`}>{t('kg')}</button>
                      <button onClick={() => setWeightUnit('lbs')} className={`unit-toggle-btn ${weightUnit === 'lbs' ? 'active' : ''}`}>{t('lbs')}</button>
                    </div>
                  </div>
                </div>
                <div className="form-group">
                   <label>{t('height')}</label>
                   <div className="input-with-unit">
                     {heightUnit === 'cm' ? (
                       <input type="number" value={formData.heightCm} onChange={handleHeightCmChange} placeholder="e.g., 180" className="form-input" />
                     ) : (
                       <div style={{display: 'flex', width: '100%'}}>
                         <input type="number" id="ft" value={displayHeight.ft} onChange={handleHeightFtInChange} placeholder="ft" className="form-input" style={{borderTopRightRadius: 0, borderBottomRightRadius: 0, borderRight: 'none'}} />
                         <input type="number" id="in" value={displayHeight.in} onChange={handleHeightFtInChange} placeholder="in" className="form-input" style={{borderRadius: 0}}/>
                       </div>
                     )}
                     <div className="unit-toggle-group">
                       <button onClick={() => setHeightUnit('cm')} className={`unit-toggle-btn ${heightUnit === 'cm' ? 'active' : ''}`}>{t('cm')}</button>
                       <button onClick={() => setHeightUnit('ft_in')} className={`unit-toggle-btn ${heightUnit === 'ft_in' ? 'active' : ''}`}>{t('ft_in')}</button>
                     </div>
                   </div>
                </div>
              </div>
              <div className="form-grid mt-6">
                <Input label={t('age')} id="age" type="number" value={formData.age} onChange={handleChange} required />
                <Select label={t('gender')} id="gender" value={formData.gender} onChange={handleChange} required><option value="male">{t('male')}</option><option value="female">{t('female')}</option><option value="other">{t('other')}</option></Select>
              </div>
              <div className="form-grid mt-6">
                <ToolCard title={t('bmiCalculator')}><BMICalculator t={t} weight={formData.weightKg} height={formData.heightCm} /></ToolCard>
                <ToolCard title={t('waterIntake')}><WaterIntake t={t} weight={formData.weightKg} /></ToolCard>
              </div>
            </>
          );
          case 1: return (
            <div className="form-grid">
              <Select label={t('primaryGoal')} id="goal" value={formData.goal} onChange={handleChange} required><option value="build-muscle">{t('buildMuscle')}</option><option value="lose-weight">{t('loseWeight')}</option><option value="increase-strength">{t('increaseStrength')}</option><option value="general-fitness">{t('generalFitness')}</option></Select>
              <Select label={t('fitnessLevel')} id="level" value={formData.level} onChange={handleChange} required><option value="beginner">{t('beginner')}</option><option value="intermediate">{t('intermediate')}</option><option value="advanced">{t('advanced')}</option></Select>
              <Select label={t('daysPerWeek')} id="days" value={formData.days} onChange={handleChange} required>{[2,3,4,5].map(d=><option key={d} value={d}>{t('days', d)}</option>)}</Select>
              <Select label={t('equipment')} id="equipment" value={formData.equipment} onChange={handleChange} required><option value="gym">{t('gym')}</option><option value="homeGym">{t('homeGym')}</option><option value="bodyweight">{t('bodyweight')}</option></Select>
            </div>
          );
          case 2: return (
            <div>
              <Checkbox label={t('includeDiet')} id="includeDiet" checked={formData.includeDiet} onChange={handleChange} />
              {formData.includeDiet && (
                <div className="form-grid mt-6 border-t pt-6">
                  <Select label={t('dietaryPreference')} id="dietType" value={formData.dietType} onChange={handleChange} required><option value="anything">{t('anything')}</option><option value="non-vegetarian">{t('nonVegetarian')}</option><option value="vegetarian">{t('vegetarian')}</option><option value="vegan">{t('vegan')}</option></Select>
                  <Input label={t('allergies')} id="allergies" value={formData.allergies} onChange={handleChange} />
                </div>
              )}
            </div>
          );
          default: return null;
        }
    };

    return (
        <Card>
            <CardHeader>
                <Stepper currentStep={step} steps={steps} />
                <h2 className="text-center" style={{fontSize: '1.5rem', fontWeight: 700}}>{steps[step]}</h2>
            </CardHeader>
            <CardContent>{renderStepContent()}</CardContent>
            <CardFooter>
                <Button onClick={() => setStep(s => s - 1)} disabled={step === 0} variant="secondary">{t('back')}</Button>
                {step < steps.length - 1 ? (<Button onClick={() => setStep(s => s + 1)} disabled={!validateStep()}>{t('next')}</Button>) : (<Button onClick={onSubmit} disabled={!validateStep()}>{t('generatePlan')}</Button>)}
            </CardFooter>
            {error && <div className="error-message">{t('generationFailed')}: {error}</div>}
        </Card>
    );
};

const Dashboard = ({ t, plan, progressData, setProgressData, onStartOver }) => {
    const [activeTab, setActiveTab] = useState('plan'); 

    const handlePrint = () => { window.print(); };

    return (
        <Card>
            <CardHeader>
                <div className="tabs-nav">
                    <button onClick={() => setActiveTab('plan')} className={`tab-button ${activeTab === 'plan' ? 'active' : ''}`}>{t('todaysPlan')}</button>
                    <button onClick={() => setActiveTab('progress')} className={`tab-button ${activeTab === 'progress' ? 'active' : ''}`}>{t('progressHistory')}</button>
                </div>
            </CardHeader>
            <CardContent>
                {activeTab === 'plan' && <PlanDisplay t={t} plan={plan} progressData={progressData} setProgressData={setProgressData} />}
                {activeTab === 'progress' && <ProgressDisplay t={t} progressData={progressData} setProgressData={setProgressData} />}
            </CardContent>
            <CardFooter>
                <Button onClick={onStartOver} variant="secondary">{t('createNewPlan')}</Button>
                <Button onClick={handlePrint}>{t('printOrSave')}</Button>
            </CardFooter>
        </Card>
    );
};

const PlanDisplay = ({ t, plan, progressData, setProgressData }) => {
    const [activePlanTab, setActivePlanTab] = useState('workout');

    const handleToggleComplete = (id) => {
        setProgressData(prev => ({
            ...prev,
            completed: {
                ...prev.completed,
                [id]: !prev.completed[id]
            }
        }));
    };

    return (
        <div>
            <nav className="plan-tabs-nav">
                {plan.workoutPlan && <button onClick={() => setActivePlanTab('workout')} className={`plan-tab-button ${activePlanTab === 'workout' ? 'active' : ''}`}>{t('workoutPlan')}</button>}
                {plan.dietPlan && <button onClick={() => setActivePlanTab('diet')} className={`plan-tab-button ${activePlanTab === 'diet' ? 'active' : ''}`}>{t('dietPlan')}</button>}
            </nav>
            {activePlanTab === 'workout' && <WorkoutDisplay plan={plan.workoutPlan} completed={progressData.completed} onToggle={handleToggleComplete} />}
            {activePlanTab === 'diet' && plan.dietPlan && <DietDisplay plan={plan.dietPlan.schedule} intro={plan.dietPlan.intro} completed={progressData.completed} onToggle={handleToggleComplete} />}
        </div>
    );
};

const WorkoutDisplay = ({ plan, completed, onToggle }) => (
    <div>
        {plan.map((day, dayIndex) => (
            <details key={dayIndex} className="plan-details" open>
                <summary className="plan-summary">{day.day}: {day.focus}</summary>
                <div className="plan-content">
                    {day.exercises.map((ex, exIndex) => {
                        const id = `w-${dayIndex}-${exIndex}`;
                        return (
                            <div key={id} className="plan-item">
                                <input type="checkbox" id={id} checked={!!completed[id]} onChange={() => onToggle(id)} className="form-checkbox" />
                                <label htmlFor={id} className={`plan-item-label ${completed[id] ? 'completed' : ''}`}>
                                    <span className="name">{ex.name}</span>
                                    <span className="details">{ex.sets} sets, {ex.reps} reps</span>
                                    {ex.notes && <p className="notes">{ex.notes}</p>}
                                </label>
                            </div>
                        );
                    })}
                </div>
            </details>
        ))}
    </div>
);

const DietDisplay = ({ plan, intro, completed, onToggle }) => (
    <div>
        {intro && <div className="diet-intro">{intro}</div>}
        {plan.map((day, dayIndex) => (
            <details key={dayIndex} className="plan-details" open>
                <summary className="plan-summary">{day.day}</summary>
                <div className="plan-content">
                    {day.meals.map((meal, mealIndex) => {
                         const id = `d-${dayIndex}-${mealIndex}`;
                         return (
                            <div key={id} className="plan-item">
                                <input type="checkbox" id={id} checked={!!completed[id]} onChange={() => onToggle(id)} className="form-checkbox" />
                                <label htmlFor={id} className={`plan-item-label ${completed[id] ? 'completed' : ''}`}>
                                    <span className="name">{meal.name}</span>
                                    <ul className="diet-list">
                                        {meal.items.map((item, itemIndex) => <li key={itemIndex}>{item}</li>)}
                                    </ul>
                                </label>
                            </div>
                         )
                    })}
                </div>
            </details>
        ))}
    </div>
);

const ProgressDisplay = ({ t, progressData, setProgressData }) => {
    const [newWeight, setNewWeight] = useState('');
    const [weightUnit, setWeightUnit] = useState('kg');

    const handleLogWeight = () => {
        if (!newWeight) return;
        const weightInKg = weightUnit === 'lbs' ? (newWeight / 2.20462).toFixed(2) : newWeight;
        const newEntry = { date: new Date().toISOString().split('T')[0], weight: weightInKg };
        
        const existingEntryIndex = progressData.weightHistory.findIndex(e => e.date === newEntry.date);
        let updatedHistory = [...progressData.weightHistory];
        if (existingEntryIndex > -1) {
            updatedHistory[existingEntryIndex] = newEntry;
        } else {
            updatedHistory.push(newEntry);
        }
        
        updatedHistory.sort((a, b) => new Date(a.date) - new Date(b.date));

        setProgressData(prev => ({ ...prev, weightHistory: updatedHistory }));
        setNewWeight('');
    };

    return (
        <div className="progress-grid">
            <div>
                <Card>
                    <CardHeader><CardTitle>{t('logWeight')}</CardTitle></CardHeader>
                    <CardContent className="weight-log-content">
                        <Input id="newWeight" type="number" value={newWeight} onChange={(e) => setNewWeight(e.target.value)} placeholder={t('currentWeight')} />
                        <div className="unit-toggle-group">
                            <button onClick={() => setWeightUnit('kg')} className={`unit-toggle-btn ${weightUnit === 'kg' ? 'active' : ''}`}>{t('kg')}</button>
                            <button onClick={() => setWeightUnit('lbs')} className={`unit-toggle-btn ${weightUnit === 'lbs' ? 'active' : ''}`}>{t('lbs')}</button>
                        </div>
                        <Button onClick={handleLogWeight}>{t('log')}</Button>
                    </CardContent>
                </Card>
                <Card className="mt-6">
                    <CardHeader><CardTitle>{t('weightHistory')}</CardTitle></CardHeader>
                    <div>
                        {progressData.weightHistory.length > 0 ? (
                            <ul className="weight-history-list">
                                {progressData.weightHistory.slice().reverse().map(entry => (
                                    <li key={entry.date} className="weight-history-item">
                                        <span>{new Date(entry.date).toLocaleDateString()}</span>
                                        <span>{entry.weight} kg</span>
                                    </li>
                                ))}
                            </ul>
                        ) : <p className="no-history-text">{t('noHistory')}</p>}
                    </div>
                </Card>
            </div>
            <Card>
                <CardHeader><CardTitle>{t('weightChart')}</CardTitle></CardHeader>
                <CardContent>
                    {progressData.weightHistory.length > 1 ? <WeightChart history={progressData.weightHistory} /> : <p className="no-history-text">{t('noHistory')}</p>}
                </CardContent>
            </Card>
        </div>
    );
};

const WeightChart = ({ history }) => {
    if (history.length < 2) return null;
    const width = 500;
    const height = 200;
    const margin = { top: 20, right: 20, bottom: 30, left: 40 };

    const weights = history.map(d => parseFloat(d.weight));
    const minWeight = Math.min(...weights);
    const maxWeight = Math.max(...weights);
    
    const getX = (i) => margin.left + (i / (history.length - 1)) * (width - margin.left - margin.right);
    const getY = (weight) => margin.top + (1 - ((weight - minWeight) / (maxWeight - minWeight || 1))) * (height - margin.top - margin.bottom);

    const points = history.map((d, i) => `${getX(i)},${getY(d.weight)}`).join(' ');

    return (
        <svg viewBox={`0 0 ${width} ${height}`} style={{width: '100%', height: 'auto'}}>
            <polyline fill="none" stroke="#3b82f6" strokeWidth="2" points={points} />
            {history.map((d, i) => (
                <circle key={i} cx={getX(i)} cy={getY(d.weight)} r="3" fill="#3b82f6" />
            ))}
            <text x={margin.left - 8} y={margin.top + 5} textAnchor="end" fill="white" fontSize="10">{maxWeight.toFixed(1)} kg</text>
            <text x={margin.left - 8} y={height - margin.bottom} textAnchor="end" fill="white" fontSize="10">{minWeight.toFixed(1)} kg</text>
            <text x={margin.left} y={height - margin.bottom + 15} textAnchor="start" fill="white" fontSize="10">{new Date(history[0].date).toLocaleDateString()}</text>
            <text x={width - margin.right} y={height - margin.bottom + 15} textAnchor="end" fill="white" fontSize="10">{new Date(history[history.length - 1].date).toLocaleDateString()}</text>
        </svg>
    );
};

const ToolCard = ({ title, children }) => <div className="card" style={{padding: '1rem', backgroundColor: 'rgba(30, 41, 59, 0.5)'}}><h6 style={{fontWeight: 600, color: '#94a3b8', marginBottom: '0.5rem', marginTop: 0}}>{title}</h6>{children}</div>;
const BMICalculator = ({ t, weight, height }) => {
    if (!weight || !height || height === '0') return <p style={{color: '#64748b', fontSize: '0.875rem'}}>{t('enterMetrics')}</p>;
    const heightInMeters = height / 100;
    const bmi = (weight / (heightInMeters * heightInMeters)).toFixed(1);
    let category = '';
    let color = '';

    if (bmi < 18.5) { category = t('underweight'); color = '#facc15'; }
    else if (bmi < 25) { category = t('normalWeight'); color = '#4ade80'; }
    else if (bmi < 30) { category = t('overweight'); color = '#fb923c'; }
    else { category = t('obese'); color = '#f87171'; }

    return <p style={{fontSize: '1.25rem', fontWeight: 700, color}}>{t('bmiResult', bmi, category)}</p>;
};
const WaterIntake = ({ t, weight }) => {
    if (!weight) return <p style={{color: '#64748b', fontSize: '0.875rem'}}>{t('enterMetrics')}</p>;
    const liters = (weight * 0.033).toFixed(1);
    const ounces = (liters * 33.814).toFixed(0);
    return <p style={{fontSize: '1.25rem', fontWeight: 700, color: '#60a5fa'}}>{t('waterResult', liters, ounces)}</p>;
};


export default function App() {
    return <LanguageProvider><FitGeniusApp /></LanguageProvider>;
}