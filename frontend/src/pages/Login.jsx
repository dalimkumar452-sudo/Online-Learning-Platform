import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate, Link } from 'react-router-dom';

const Login = () => {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({ email: '', password: '' });

    const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const res = await axios.post('http://127.0.0.1:5000/api/auth/login', formData);
            localStorage.setItem('token', res.data.token);
            localStorage.setItem('user', JSON.stringify(res.data.user));
            navigate('/dashboard');
        } catch (err) {
            alert(err.response?.data?.message || 'Invalid Credentials');
        }
    };

    return (
        <div className="flex flex-col items-center justify-center mt-24">
            {/* Premium Glassmorphism Card */}
            <div className="bg-[#0b101e]/80 backdrop-blur-md p-10 rounded-2xl shadow-[0_0_40px_rgba(0,0,0,0.5)] border border-slate-800/60 w-[420px]">
                <div className="flex flex-col items-center mb-8">
                    <div className="w-12 h-12 bg-gradient-to-br from-white to-slate-300 rounded-xl flex items-center justify-center mb-4 shadow-lg shadow-white/10">
                        <span className="text-black text-2xl">🎓</span>
                    </div>
                    <h2 className="text-2xl font-extrabold text-white tracking-widest drop-shadow-md">SIGN IN</h2>
                    <p className="text-xs text-slate-400 mt-1">Access your learning dashboard</p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-5">
                    <div>
                        <label className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Email Address</label>
                        <div className="relative mt-1">
                            <span className="absolute left-3 top-2.5 text-slate-500">✉️</span>
                            <input type="email" name="email" placeholder="name@domain.com" onChange={handleChange} required className="w-full pl-10 pr-4 py-3 bg-[#030712]/50 border border-slate-800 rounded-lg text-sm text-white focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition" />
                        </div>
                    </div>
                    <div>
                        <label className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Password</label>
                        <div className="relative mt-1">
                            <span className="absolute left-3 top-2.5 text-slate-500">🔒</span>
                            <input type="password" name="password" placeholder="••••••••" onChange={handleChange} required className="w-full pl-10 pr-4 py-3 bg-[#030712]/50 border border-slate-800 rounded-lg text-sm text-white focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition" />
                        </div>
                    </div>
                    
                    <div className="pt-2">
                        <button type="submit" className="w-full bg-white text-black font-extrabold text-sm py-3.5 rounded-lg hover:bg-slate-200 transition shadow-[0_0_15px_rgba(255,255,255,0.15)]">
                            Authenticate Securely →
                        </button>
                    </div>
                </form>

                {/* ID Create Option Divider */}
                <div className="mt-8 mb-4 flex items-center justify-center">
                    <div className="h-[1px] w-full bg-slate-800"></div>
                    <span className="px-3 text-xs font-bold text-slate-500 uppercase tracking-widest">Or</span>
                    <div className="h-[1px] w-full bg-slate-800"></div>
                </div>

                {/* ID Create Button */}
                <Link to="/register" className="flex items-center justify-center w-full border border-slate-700 text-slate-300 font-bold text-sm py-3 rounded-lg hover:bg-slate-800 hover:text-white transition">
                    Create New Account
                </Link>
            </div>
        </div>
    );
};

export default Login;