import React from 'react';
import { Clock, ChevronRight } from 'lucide-react';
import { SYLLABUS } from '../../data/syllabus';

const MainContent = ({ activeWeek, setShowChat, setChatInput }) => {
  const activeSyllabus = SYLLABUS[activeWeek - 1];

  return (
    <section className="lg:col-span-9">
      <header className="mb-12">
         <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <h2 className="text-4xl md:text-5xl font-black text-slate-900 tracking-tight leading-tight">
                Week {activeWeek}: <br/> <span className="text-indigo-600">{activeSyllabus.title}</span>
              </h2>
              <p className="text-slate-400 font-bold mt-4 uppercase tracking-[0.2em] text-xs">
                {activeSyllabus.subtitle}
              </p>
            </div>
            <div className="flex items-center gap-3 bg-white border border-slate-100 px-6 py-3 rounded-2xl shadow-sm">
              <div className="w-2.5 h-2.5 bg-emerald-500 rounded-full animate-pulse"></div>
              <span className="text-xs font-black text-slate-600 uppercase tracking-widest">Enrolled Status: Active</span>
            </div>
         </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {activeSyllabus.days.map((day, idx) => (
          <article 
            key={idx} 
            className="group bg-white p-8 rounded-[2.5rem] border border-slate-50 shadow-sm hover:shadow-[0_30px_60px_rgba(0,0,0,0.06)] transition-all hover:-translate-y-2 relative overflow-hidden"
          >
            <div className="flex items-center gap-4 mb-6">
              <div className="bg-slate-900 text-white font-black w-10 h-10 rounded-xl flex items-center justify-center text-xs shadow-lg group-hover:bg-indigo-600 transition-colors">
                {day.d}
              </div>
              <div className={`text-[10px] font-black uppercase tracking-widest px-3 py-1.5 rounded-lg ${
                day.difficulty === 'Beginner' ? 'text-emerald-700 bg-emerald-50' :
                day.difficulty === 'Intermediate' ? 'text-indigo-700 bg-indigo-50' : 
                'text-rose-700 bg-rose-50'
              }`}>
                {day.difficulty}
              </div>
            </div>
            <h5 className="text-xl font-black text-slate-900 mb-3 leading-tight group-hover:text-indigo-600 transition-colors">
              {day.topic}
            </h5>
            <p className="text-sm text-slate-500 leading-relaxed font-medium mb-8">
              {day.focus}
            </p>
            
            <div className="pt-6 border-t border-slate-50 flex items-center justify-between">
               <div className="flex items-center gap-2 text-[10px] font-black text-slate-400 uppercase tracking-widest">
                  <Clock className="w-4 h-4 text-indigo-300" />
                  <span>Self-Paced</span>
               </div>
               <button 
                onClick={() => {
                  setShowChat(true);
                  setChatInput(`Bisa berikan ringkasan detail dan link resource untuk topik "${day.topic}"?`);
                }}
                className="flex items-center gap-1.5 text-[10px] font-black text-indigo-600 uppercase tracking-widest hover:translate-x-1 transition-transform"
               >
                  Materi AI
                  <ChevronRight className="w-4 h-4" />
               </button>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};

export default MainContent;
