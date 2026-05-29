import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

const Quiz = () => {
    const navigate = useNavigate();
    const [isSubmitted, setIsSubmitted] = useState(false);
    const [score, setScore] = useState(0);

    // Dummy answers state
    const [answers, setAnswers] = useState({});

    const handleSelect = (qId, option) => {
        setAnswers({ ...answers, [qId]: option });
    };

    const handleSubmit = () => {
        // Simple mock logic for 100% score (Tomar screenshot e 100% chilo)
        setScore(100);
        setIsSubmitted(true);
    };

    if (isSubmitted) {
        return (
            <div className="flex flex-col items-center justify-center mt-20">
                <div className="bg-[#111520] p-12 rounded-2xl shadow-2xl border border-slate-800 w-[500px] text-center">
                    <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mx-auto mb-6 shadow-[0_0_30px_rgba(255,255,255,0.2)]">
                        <span className="text-black text-3xl">🏅</span>
                    </div>
                    <h2 className="text-2xl font-extrabold text-white tracking-widest drop-shadow-md">EXAM PASSED</h2>
                    <p className="text-sm text-slate-400 mt-2">Score: <span className="text-green-400 font-bold">{score}%</span></p>
                    
                    <button 
                        onClick={() => navigate('/dashboard')}
                        className="mt-8 w-full bg-white text-black font-extrabold text-sm py-3.5 rounded-lg hover:bg-slate-200 transition shadow-[0_0_15px_rgba(255,255,255,0.15)]">
                        Return to Dashboard
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="flex justify-center mt-10 mb-16">
            <div className="bg-[#0b101e]/80 backdrop-blur-md p-10 rounded-2xl shadow-[0_0_40px_rgba(0,0,0,0.5)] border border-slate-800/60 w-full max-w-3xl">
                
                <div className="flex items-center gap-4 mb-8 border-b border-slate-800 pb-6">
                    <span className="text-3xl">🎗️</span>
                    <div>
                        <h2 className="text-xl font-extrabold text-white tracking-widest uppercase">FINAL CERTIFICATION EXAM</h2>
                        <p className="text-[10px] text-slate-500 uppercase tracking-widest mt-1">Grading baseline: 70% passing score.</p>
                    </div>
                </div>

                <div className="space-y-8">
                    {/* Question 1 */}
                    <div>
                        <p className="text-sm font-bold text-white mb-4">Q1: Which hook is used to manage local state inside a React component?</p>
                        <div className="grid grid-cols-2 gap-4">
                            {['useEffect', 'useState', 'useContext', 'useReducer'].map((opt) => (
                                <button 
                                    key={opt}
                                    onClick={() => handleSelect(1, opt)}
                                    className={`p-4 rounded-lg text-left text-sm font-medium border transition ${answers[1] === opt ? 'bg-cyan-500/20 border-cyan-500 text-white' : 'bg-[#030712]/50 border-slate-800 text-slate-400 hover:border-slate-600'}`}>
                                    {opt}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Question 2 */}
                    <div>
                        <p className="text-sm font-bold text-white mb-4">Q2: What is JSX in React?</p>
                        <div className="grid grid-cols-2 gap-4">
                            {['A database system', 'A CSS styling model', 'A syntax extension for JavaScript returning UI layouts', 'A package manager'].map((opt) => (
                                <button 
                                    key={opt}
                                    onClick={() => handleSelect(2, opt)}
                                    className={`p-4 rounded-lg text-left text-sm font-medium border transition ${answers[2] === opt ? 'bg-cyan-500/20 border-cyan-500 text-white' : 'bg-[#030712]/50 border-slate-800 text-slate-400 hover:border-slate-600'}`}>
                                    {opt}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Question 3 */}
                    <div>
                        <p className="text-sm font-bold text-white mb-4">Q3: Which command initializes a React application with Vite?</p>
                        <div className="grid grid-cols-2 gap-4">
                            {['npm run start', 'npm create vite@latest', 'npx create-react-app', 'git init react'].map((opt) => (
                                <button 
                                    key={opt}
                                    onClick={() => handleSelect(3, opt)}
                                    className={`p-4 rounded-lg text-left text-sm font-medium border transition ${answers[3] === opt ? 'bg-cyan-500/20 border-cyan-500 text-white' : 'bg-[#030712]/50 border-slate-800 text-slate-400 hover:border-slate-600'}`}>
                                    {opt}
                                </button>
                            ))}
                        </div>
                    </div>
                </div>

                <div className="mt-10 pt-6 border-t border-slate-800">
                    <button 
                        onClick={handleSubmit}
                        className="w-full bg-white text-black font-extrabold text-sm py-4 rounded-lg hover:bg-slate-200 transition shadow-[0_0_15px_rgba(255,255,255,0.15)]">
                        Submit Exam Paper
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Quiz;