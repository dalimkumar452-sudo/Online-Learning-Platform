import React, { useState, useEffect } from 'react';
import axios from 'axios';

const Dashboard = () => {
    const [recommendations, setRecommendations] = useState([]);

    useEffect(() => {
        const token = localStorage.getItem('token');
        if(!token) return;

        axios.get('http://127.0.0.1:5000/api/courses/recommendations', {
            headers: { Authorization: `Bearer ${token}` }
        })
        .then(res => setRecommendations(res.data))
        .catch(err => console.error(err));
    }, []);

    return (
        <div className="p-6">
            {/* Grid Layout matching Screenshot 2 */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                
                {/* Left Side (Col span 2) */}
                <div className="lg:col-span-2 space-y-6">
                    
                    {/* Active Classroom Tracker */}
                    <div>
                        <div className="flex justify-between items-center mb-4">
                            <h2 className="text-lg font-bold flex items-center gap-2"><span className="text-cyan-500">📘</span> Active Classroom Tracker</h2>
                            <span className="text-xs text-slate-500 tracking-widest">0 TOTAL</span>
                        </div>
                        <div className="bg-[#111520] border border-slate-800 rounded-2xl h-64 flex flex-col items-center justify-center">
                            <span className="text-4xl text-slate-700 mb-4">📖</span>
                            <h3 className="text-slate-300 font-bold mb-2">No active classrooms</h3>
                            <p className="text-slate-500 text-sm mb-6 max-w-sm text-center">Select some courses from the catalog and onboard skills to activate progress trackers.</p>
                            <button className="bg-[#1e293b] border border-slate-700 text-cyan-400 px-6 py-2 rounded-full text-sm font-bold hover:bg-[#334155] transition">
                                Browse Catalog →
                            </button>
                        </div>
                    </div>

                    {/* Smart Recommendation Carousel */}
                    <div>
                        <h2 className="text-lg font-bold flex items-center gap-2 mb-4 mt-8"><span className="text-cyan-500">✨</span> Smart Recommendation Carousel</h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                            {/* Static mock data until DB populates */}
                            {[1, 2, 3].map((item) => (
                                <div key={item} className="bg-[#111520] border border-slate-800 p-5 rounded-xl hover:border-cyan-500/50 transition">
                                    <span className="bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-[10px] font-bold px-2 py-1 rounded-full uppercase tracking-wider">Web Development</span>
                                    <h3 className="text-slate-200 font-bold mt-4 text-sm">Introduction to React and Vite</h3>
                                    <p className="text-xs text-slate-500 mt-2 mb-6">Instructor: Prof. Sarah Jenkins</p>
                                    <div className="border border-slate-700 rounded-full py-1.5 px-3 flex justify-between items-center">
                                        <span className="text-[10px] text-slate-400">✨ Trending in our catalog</span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Right Side (Col span 1) - Career Skill Gap */}
                <div className="space-y-4">
                    <h2 className="text-lg font-bold flex items-center gap-2 mb-4"><span className="text-pink-500">📍</span> Career Skill-Gap Suggestions</h2>
                    
                    {[
                        { title: "Advanced Node.js & Express APIs", level: "Advanced", tags: ["Node.js", "Express"] },
                        { title: "AI & Machine Learning Foundations", level: "Beginner", tags: ["Python", "Machine Learning"] },
                        { title: "Deep Learning & Neural Networks", level: "Advanced", tags: ["Python", "Deep Learning"] }
                    ].map((course, idx) => (
                        <div key={idx} className="bg-[#111520] border border-slate-800 p-5 rounded-xl">
                            <div className="flex justify-between items-start mb-2">
                                <span className="bg-pink-500/10 text-pink-500 text-[9px] font-bold px-2 py-0.5 rounded uppercase">Gap Suggestion</span>
                                <span className="text-[10px] text-slate-500">{course.level}</span>
                            </div>
                            <h3 className="text-slate-200 font-bold text-sm">{course.title}</h3>
                            <p className="text-[10px] text-slate-500 mt-4 mb-2 uppercase tracking-widest">Missing Skill Nodes Covered:</p>
                            <div className="flex gap-2">
                                {course.tags.map(tag => (
                                    <span key={tag} className="bg-[#1e293b] text-slate-300 text-[10px] px-2 py-1 rounded">{tag}</span>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>

            </div>
        </div>
    );
};

export default Dashboard;