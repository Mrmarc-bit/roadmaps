import React from 'react';
import { Sparkles } from 'lucide-react';

const Hero = () => {
  return (
    <header className="relative pt-48 pb-24 px-6 overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full -z-10 opacity-40">
         <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-indigo-200 rounded-full blur-[120px] animate-pulse"></div>
         <div className="absolute top-20 right-1/4 w-[400px] h-[400px] bg-purple-200 rounded-full blur-[100px] animate-pulse delay-1000"></div>
      </div>
      <div className="max-w-5xl mx-auto text-center">
        <div className="inline-flex items-center gap-2 bg-indigo-50 text-indigo-700 px-4 py-1.5 rounded-full text-[10px] font-black mb-8 border border-indigo-100 uppercase tracking-[0.2em]">
          <Sparkles className="w-3.5 h-3.5" />
          Empowering Next-Gen Engineers
        </div>
        <h1 className="text-6xl md:text-[5.5rem] font-black text-slate-900 mb-8 leading-[1] tracking-tight">
          Craft Your <br/> <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 via-purple-600 to-rose-500">Digital Legacy.</span>
        </h1>
        <p className="text-xl md:text-2xl text-slate-500 max-w-3xl mx-auto leading-relaxed font-medium">
          Kurikulum intensif 60 hari yang dirancang oleh praktisi industri untuk mengubah Anda menjadi Fullstack Engineer siap kerja.
        </p>
      </div>
    </header>
  );
};

export default Hero;
