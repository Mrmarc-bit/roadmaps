import React from 'react';
import { ROADMAP_STEPS } from '../../data/roadmap';

const RoadmapGrid = () => {
  return (
    <section className="max-w-7xl mx-auto px-6 mb-32">
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
        {ROADMAP_STEPS.map((step, i) => (
          <div key={i} className="bg-white p-7 rounded-[2.5rem] border border-slate-100 shadow-[0_20px_50px_rgba(0,0,0,0.03)] hover:-translate-y-2 transition-all duration-300 group">
            <div className={`w-14 h-14 ${step.color} rounded-2xl text-white flex items-center justify-center mb-5 shadow-2xl ${step.shadow} group-hover:scale-110 transition-transform`}>
              {React.createElement(step.icon, { className: "w-7 h-7" })}
            </div>
            <h4 className="font-black text-slate-800 text-base mb-1">{step.title}</h4>
            <p className="text-[10px] uppercase font-bold text-slate-400 tracking-widest">{step.level}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default RoadmapGrid;
