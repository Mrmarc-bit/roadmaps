import React from 'react';
import { Rocket, Loader2 } from 'lucide-react';
import { SYLLABUS } from '../../data/syllabus';

const Sidebar = ({ activeWeek, setActiveWeek, generateProjectIdea, isExplaining }) => {
  return (
    <aside className="lg:col-span-3 space-y-3">
      <div className="flex items-center justify-between mb-6 px-2">
        <h3 className="font-black text-[11px] uppercase tracking-[0.2em] text-slate-400">Roadmap Progress</h3>
        <span className="bg-emerald-100 text-emerald-700 text-[10px] font-black px-2 py-0.5 rounded-lg">8 WEEKS</span>
      </div>
      {SYLLABUS.map((w) => (
        <button
          key={w.week}
          onClick={() => setActiveWeek(w.week)}
          className={`w-full group flex items-center gap-4 p-4 rounded-3xl transition-all duration-300 border ${
            activeWeek === w.week 
              ? 'bg-white shadow-[0_20px_40px_rgba(79,70,229,0.12)] border-indigo-100 scale-[1.02] ring-1 ring-indigo-50' 
              : 'hover:bg-slate-50 border-transparent opacity-60 hover:opacity-100'
          }`}
        >
          <div className={`w-11 h-11 rounded-2xl flex items-center justify-center font-black text-base transition-all ${
            activeWeek === w.week ? 'bg-indigo-600 text-white rotate-6' : 'bg-slate-100 text-slate-400'
          }`}>
            {w.week}
          </div>
          <div className="text-left overflow-hidden">
            <h4 className={`font-black text-sm truncate ${activeWeek === w.week ? 'text-indigo-950' : 'text-slate-600'}`}>
              {w.title}
            </h4>
            <p className="text-[10px] text-slate-400 font-bold tracking-widest mt-0.5 uppercase">
              {w.days.length} SESSIONS
            </p>
          </div>
        </button>
      ))}
      
      <div className="pt-8">
        <button 
          onClick={() => generateProjectIdea(SYLLABUS[activeWeek-1].title)}
          disabled={isExplaining}
          className="w-full relative overflow-hidden group bg-slate-900 text-white p-5 rounded-[2rem] font-black text-sm shadow-2xl transition-all hover:bg-indigo-600 active:scale-95 disabled:opacity-50"
        >
          <div className="relative z-10 flex items-center justify-center gap-3">
            {isExplaining ? <Loader2 className="w-5 h-5 animate-spin" /> : <Rocket className="w-5 h-5 text-indigo-400 group-hover:text-white" />}
            IDE PROYEK AI
          </div>
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
