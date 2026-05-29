import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate, Link } from 'react-router-dom';

const Register = () => {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({ name: '', email: '', password: '', skills: '' });

    const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const skillsArray = formData.skills.split(',').map(skill => skill.trim());
            await axios.post('http://127.0.0.1:5000/api/auth/register', { ...formData, skills: skillsArray });
            alert('Registration Successful! Please login.');
            navigate('/');
        } catch (err) {
            alert(err.response?.data?.message || 'Something went wrong');
        }
    };

    return (
        <div className="flex flex-col items-center justify-center mt-16 mb-16">
            <div className="bg-[#0b101e]/80 backdrop-blur-md p-10 rounded-2xl shadow-[0_0_40px_rgba(0,0,0,0.5)] border border-slate-800/60 w-[450px]">
                <div className="flex flex-col items-center mb-8">
                    <div className="w-12 h-12 bg-gradient-to-br from-white to-slate-300 rounded-xl flex items-center justify-center mb-4 shadow-lg shadow-white/10">
                        <span className="text-black text-2xl">🎓</span>
                    </div>
                    <h2 className="text-2xl font-extrabold text-white tracking-widest drop-shadow-md">CREATE ID</h2>
                    <p className="text-xs text-slate-400 mt-1">Onboard your learner profile</p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Full Name</label>
                        <div className="relative mt-1">
                            <span className="absolute left-3 top-2.5 text-slate-500">👤</span>
                            <input type="text" name="name" placeholder="Dalim Kumar" onChange={handleChange} required className="w-full pl-10 pr-4 py-3 bg-[#030712]/50 border border-slate-800 rounded-lg text-sm text-white focus:outline-none focus:border-cyan-500 transition" />
                        </div>
                    </div>
                    <div>
                        <label className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Email Address</label>
                        <div className="relative mt-1">
                            <span className="absolute left-3 top-2.5 text-slate-500">✉️</span>
                            <input type="email" name="email" placeholder="name@domain.com" onChange={handleChange} required className="w-full pl-10 pr-4 py-3 bg-[#030712]/50 border border-slate-800 rounded-lg text-sm text-white focus:outline-none focus:border-cyan-500 transition" />
                        </div>
                    </div>
                    <div>
                        <label className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Password</label>
                        <div className="relative mt-1">
                            <span className="absolute left-3 top-2.5 text-slate-500">🔒</span>
                            <input type="password" name="password" placeholder="••••••••" onChange={handleChange} required className="w-full pl-10 pr-4 py-3 bg-[#030712]/50 border border-slate-800 rounded-lg text-sm text-white focus:outline-none focus:border-cyan-500 transition" />
                        </div>
                    </div>
                    <div>
                        <label className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Interests / Skills</label>
                        <input type="text" name="skills" placeholder="React, Python, AI" onChange={handleChange} required className="w-full px-4 py-3 mt-1 bg-[#030712]/50 border border-slate-800 rounded-lg text-sm text-white focus:outline-none focus:border-cyan-500 transition" />
                        <p className="text-[9px] text-slate-500 mt-1">Separate skills with commas. This powers your recommendations.</p>
                    </div>
                    
                    <div className="pt-4">
                        <button type="submit" className="w-full bg-white text-black font-extrabold text-sm py-3.5 rounded-lg hover:bg-slate-200 transition shadow-[0_0_15px_rgba(255,255,255,0.15)]">
                            Continue Onboarding →
                        </button>
                    </div>
                </form>

                <div className="mt-6 text-center text-xs text-slate-400">
                    Already have an account? <Link to="/" className="text-white font-bold hover:underline ml-1">Sign In instead</Link>
                </div>
            </div>
        </div>
    );
};

export default Register;