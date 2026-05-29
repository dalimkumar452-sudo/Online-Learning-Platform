import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

const Navbar = () => {
    const navigate = useNavigate();
    const token = localStorage.getItem('token');
    
    // Retrieve user name, fallback to 'John Doe' if not found
    const userString = localStorage.getItem('user');
    const user = userString ? JSON.parse(userString) : { name: 'John Doe' };

    const handleLogout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        navigate('/');
    };

    return (
        <nav className="bg-[#0b0f19] border-b border-slate-800 text-white px-6 py-4 flex justify-between items-center sticky top-0 z-50">
            {/* Logo area */}
            <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-gradient-to-tr from-cyan-500 to-blue-600 rounded-lg flex items-center justify-center">
                    <span className="text-white font-bold text-lg">🎓</span>
                </div>
                <h1 className="text-2xl font-extrabold tracking-wide">EDUSPHERE</h1>
            </div>

            {/* Right side navigation */}
            <div className="flex items-center space-x-6">
                <Link to="/dashboard" className="text-sm text-slate-400 hover:text-cyan-400 transition font-medium flex items-center gap-2">
                    <span className="text-cyan-500">⌘</span> Dashboard
                </Link>
                <Link to="/catalog" className="text-sm text-slate-400 hover:text-cyan-400 transition font-medium flex items-center gap-2">
                    <span className="text-cyan-500">📖</span> Catalog
                </Link>

                {/* Profile Badge & Logout */}
                {token ? (
                    <div className="flex items-center space-x-4 border-l border-slate-700 pl-6">
                        <div className="flex items-center space-x-2 bg-slate-800 px-3 py-1.5 rounded-full border border-slate-700">
                            <div className="text-right">
                                <p className="text-xs font-bold text-white">{user.name}</p>
                                <p className="text-[10px] text-cyan-400">STUDENT</p>
                            </div>
                            <div className="w-6 h-6 bg-slate-600 rounded-full flex items-center justify-center">
                                👤
                            </div>
                        </div>
                        <button onClick={handleLogout} className="border border-slate-700 p-2 rounded-full hover:bg-red-500/10 hover:border-red-500 hover:text-red-500 transition">
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"></path></svg>
                        </button>
                    </div>
                ) : (
                    <Link to="/" className="text-sm font-bold bg-white text-black px-4 py-2 rounded-md hover:bg-slate-200">Sign In</Link>
                )}
            </div>
        </nav>
    );
};

export default Navbar;