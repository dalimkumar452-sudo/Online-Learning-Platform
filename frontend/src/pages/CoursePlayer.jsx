import React from 'react';
import { Link } from 'react-router-dom';

const CoursePlayer = () => {
    return (
        <div className="flex flex-col md:flex-row h-[calc(100vh-80px)] overflow-hidden bg-[#030712] -mx-4 -mb-4">
            
            {/* Left Sidebar - Syllabus */}
            <div className="w-full md:w-80 bg-[#0b101e] border-r border-slate-800 overflow-y-auto flex-shrink-0 relative pb-20">
                <div className="p-6 border-b border-slate-800">
                    <span className="text-[9px] text-slate-500 font-bold uppercase tracking-widest">Web Development</span>
                    <h2 className="text-sm font-bold text-white mt-1">Introduction to React and Vite</h2>
                    <p className="text-xs text-slate-500 mt-2">1 of 3 completed</p>
                </div>

                <div className="p-4">
                    <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest mb-4 pl-2">Lessons</p>
                    <div className="space-y-2">
                        {/* Completed Lesson */}
                        <button className="w-full text-left bg-slate-800/50 border border-slate-700 p-3 rounded-lg flex items-center gap-3">
                            <span className="text-cyan-500 bg-cyan-500/10 p-1 rounded-full text-xs">✓</span>
                            <div>
                                <h4 className="text-xs font-bold text-white">Getting Started with React & Vite</h4>
                                <p className="text-[10px] text-slate-400 mt-0.5">12 minutes</p>
                            </div>
                        </button>
                        
                        {/* Active Lesson */}
                        <button className="w-full text-left hover:bg-slate-800/30 border border-transparent p-3 rounded-lg flex items-center gap-3 group transition">
                            <span className="text-slate-500 text-xs font-bold w-5 text-center">2</span>
                            <div>
                                <h4 className="text-xs font-medium text-slate-300 group-hover:text-white transition">JSX and Component Architecture</h4>
                                <p className="text-[10px] text-slate-500 mt-0.5">15 minutes</p>
                            </div>
                        </button>

                        <button className="w-full text-left hover:bg-slate-800/30 border border-transparent p-3 rounded-lg flex items-center gap-3 group transition">
                            <span className="text-slate-500 text-xs font-bold w-5 text-center">3</span>
                            <div>
                                <h4 className="text-xs font-medium text-slate-300 group-hover:text-white transition">Working with Props and State</h4>
                                <p className="text-[10px] text-slate-500 mt-0.5">20 minutes</p>
                            </div>
                        </button>
                    </div>
                </div>

                {/* Updated Quiz Link Button */}
                <div className="absolute bottom-0 w-full p-4 bg-[#0b101e] border-t border-slate-800 z-10">
                    <Link to="/quiz" className="block w-full py-3 bg-white text-black text-center text-sm font-bold rounded-lg hover:bg-slate-200 transition shadow-[0_0_15px_rgba(255,255,255,0.15)]">
                        Take Final Quiz
                    </Link>
                </div>
            </div>

            {/* Right Main Content - Video Player */}
            <div className="flex-1 p-6 md:p-10 overflow-y-auto">
                <h1 className="text-xl font-extrabold text-white tracking-widest uppercase mb-6">GETTING STARTED WITH REACT & VITE</h1>
                
                {/* Mock Video Container */}
                <div className="bg-[#111520] border border-slate-700 rounded-2xl aspect-video w-full max-w-4xl shadow-2xl relative overflow-hidden group">
                    <div className="absolute top-4 left-4 flex items-center gap-3 z-10 bg-black/40 backdrop-blur-md px-4 py-2 rounded-xl">
                        <div className="w-8 h-8 rounded-full bg-gradient-to-r from-purple-500 to-cyan-500 flex items-center justify-center text-xs font-bold">M</div>
                        <div>
                            <p className="text-xs font-bold text-white leading-tight">React Tutorial for Beginners</p>
                            <p className="text-[9px] text-slate-300">Programming with Mosh</p>
                        </div>
                    </div>

                    <div className="absolute inset-0 bg-gradient-to-br from-orange-400/20 via-yellow-400/10 to-teal-400/20 opacity-50 mix-blend-overlay"></div>
                    
                    <button className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-16 h-16 bg-white/20 backdrop-blur-sm border border-white/40 rounded-full flex items-center justify-center hover:bg-white/30 hover:scale-110 transition z-20">
                        <span className="text-white text-2xl ml-1">▶</span>
                    </button>

                    <div className="absolute bottom-0 w-full h-16 bg-gradient-to-t from-black/90 to-transparent p-4 flex flex-col justify-end z-10">
                        <div className="flex items-center gap-4 text-white mb-2">
                            <span className="text-lg cursor-pointer">▶</span>
                            <span className="text-lg cursor-pointer">↻</span>
                            <span className="text-xs ml-2 font-mono">0:00 / 1:20:04</span>
                            <div className="flex-1"></div>
                            <span className="text-sm border px-2 py-0.5 rounded cursor-pointer hover:bg-white hover:text-black transition">CC</span>
                            <span className="text-lg cursor-pointer">⚙</span>
                            <span className="text-lg cursor-pointer">🔲</span>
                        </div>
                        <div className="w-full h-1 bg-slate-600 rounded-full cursor-pointer relative">
                            <div className="absolute left-0 top-0 h-full w-0 bg-red-600 rounded-full relative">
                                <div className="w-3 h-3 bg-red-600 rounded-full absolute right-[-6px] top-[-4px]"></div>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="max-w-4xl mt-6 flex justify-between items-center bg-[#0b101e] border border-slate-800 p-4 rounded-xl">
                    <p className="text-xs text-slate-500 font-medium">Duration: 12 minutes</p>
                    <button className="border border-slate-700 text-slate-300 hover:text-white hover:border-slate-500 text-xs font-bold px-4 py-2 rounded flex items-center gap-2 transition">
                        ✓ Mark Incomplete
                    </button>
                </div>
            </div>
            
        </div>
    );
};

export default CoursePlayer;