import React from 'react';
import { Link } from 'react-router-dom';

const Catalog = () => {
  const courses = [
    {
      id: 1,
      title: "Introduction to React and Vite",
      domain: "Web Development",
      level: "Beginner",
      desc: "Learn the fundamentals of React including components, state, props, hooks, and build-tools using Vite. A perfect starting point for frontend developers.",
      skills: ["React", "JavaScript", "Frontend"],
      author: "Prof. Sarah Jenkins"
    },
    {
      id: 2,
      title: "Advanced Node.js & Express APIs",
      domain: "Web Development",
      level: "Advanced",
      desc: "Dive deep into Node.js architecture, event loops, middleware development, routing, security hardening, database integration, and JWT authentication.",
      skills: ["Node.js", "Express", "Backend"],
      author: "Alex Mercer"
    },
    {
      id: 3,
      title: "AI & Machine Learning Foundations",
      domain: "Artificial Intelligence",
      level: "Beginner",
      desc: "Get started with Artificial Intelligence. Understand core statistical concepts, data preprocessing, and implement your first linear regression models.",
      skills: ["Python", "Machine Learning"],
      author: "Dr. Evelyn Foster"
    }
  ];

  return (
    <div className="p-4 md:p-8 max-w-[1600px] mx-auto">
      <h2 className="text-2xl font-extrabold flex items-center gap-2 mb-2 tracking-widest"><span className="text-cyan-500">📖</span> SYLLABUS DIRECTORY</h2>
      <p className="text-slate-500 text-sm mb-8">Explore domains, apply tags, and enroll in certified pathways.</p>
      
      <div className="flex flex-col lg:flex-row gap-8">
        
        {/* Filters Matrix (Sidebar) */}
        <div className="w-full lg:w-1/4 bg-[#0b101e]/80 backdrop-blur-md border border-slate-800 p-6 rounded-2xl h-fit sticky top-24 shadow-xl">
          <h3 className="text-slate-300 font-bold mb-6 text-sm tracking-widest flex items-center gap-2">
            <span className="text-cyan-500">🔻</span> FILTERS MATRIX
          </h3>
          
          <div className="mb-6">
            <label className="text-[10px] uppercase font-bold text-slate-500 tracking-wider">Keywords</label>
            <div className="relative mt-2">
              <span className="absolute left-3 top-2 text-slate-500">🔍</span>
              <input type="text" placeholder="React, python..." className="w-full pl-9 pr-4 py-2 bg-[#030712]/50 border border-slate-700 rounded-lg text-sm text-white focus:outline-none focus:border-cyan-500 transition" />
            </div>
          </div>

          <div className="mb-6">
            <label className="text-[10px] uppercase font-bold text-slate-500 tracking-wider mb-2 block">Category Domain</label>
            <ul className="space-y-2 text-sm text-slate-400">
              <li className="bg-[#1e293b]/50 text-cyan-400 font-bold border border-cyan-500/30 py-2 px-3 rounded-lg cursor-pointer">All Domains</li>
              <li className="py-2 px-3 hover:text-white cursor-pointer transition">Web Development</li>
              <li className="py-2 px-3 hover:text-white cursor-pointer transition">Artificial Intelligence</li>
              <li className="py-2 px-3 hover:text-white cursor-pointer transition">Data Science</li>
              <li className="py-2 px-3 hover:text-white cursor-pointer transition">Cybersecurity</li>
            </ul>
          </div>

          <div>
            <label className="text-[10px] uppercase font-bold text-slate-500 tracking-wider mb-2 block">Difficulty Level</label>
            <div className="flex flex-wrap gap-2">
              <span className="bg-[#1e293b]/50 text-cyan-400 font-bold border border-cyan-500/30 text-xs px-3 py-1.5 rounded-full cursor-pointer">All Levels</span>
              <span className="border border-slate-700 text-slate-400 hover:text-white text-xs px-3 py-1.5 rounded-full cursor-pointer transition">Beginner</span>
              <span className="border border-slate-700 text-slate-400 hover:text-white text-xs px-3 py-1.5 rounded-full cursor-pointer transition">Intermediate</span>
              <span className="border border-slate-700 text-slate-400 hover:text-white text-xs px-3 py-1.5 rounded-full cursor-pointer transition">Advanced</span>
            </div>
          </div>
        </div>

        {/* Course Grid */}
        <div className="w-full lg:w-3/4 grid grid-cols-1 md:grid-cols-2 gap-6">
          {courses.map(course => (
            <div key={course.id} className="bg-[#0b101e]/80 backdrop-blur-md border border-slate-800 rounded-2xl overflow-hidden hover:border-cyan-500/50 transition group shadow-lg flex flex-col">
              {/* Fake Image Placeholder with glow */}
              <div className="h-40 bg-gradient-to-br from-slate-800 to-[#030712] relative overflow-hidden flex items-center justify-center">
                 <div className="absolute top-3 right-3 bg-black/60 backdrop-blur-sm border border-slate-700 text-white text-[10px] font-bold px-2 py-1 rounded-full">{course.level}</div>
                 <span className="text-4xl opacity-20 group-hover:scale-110 transition duration-500">💻</span>
              </div>
              
              <div className="p-6 flex flex-col flex-grow">
                <span className="text-cyan-500 text-[10px] font-bold uppercase tracking-widest mb-2">{course.domain}</span>
                <h3 className="text-lg font-bold text-white mb-2">{course.title}</h3>
                <p className="text-sm text-slate-400 mb-6 flex-grow">{course.desc}</p>
                
                <div className="mb-6">
                  <p className="text-[9px] text-slate-500 uppercase tracking-widest mb-2">Target Skillsets:</p>
                  <div className="flex flex-wrap gap-2">
                    {course.skills.map(skill => (
                      <span key={skill} className="bg-[#030712] border border-slate-700 text-slate-300 text-[10px] px-2 py-1 rounded-md">{skill}</span>
                    ))}
                  </div>
                </div>

                <div className="flex justify-between items-center border-t border-slate-800/60 pt-4">
                  <span className="text-xs text-slate-500">By {course.author}</span>
                  {/* Eta CoursePlayer page e jabe */}
                  <Link to="/course/1" className="text-cyan-400 text-sm font-bold hover:text-white transition flex items-center gap-1">
                    Explore <span>→</span>
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
};

export default Catalog;