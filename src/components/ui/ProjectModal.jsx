import React, { useRef, useEffect } from 'react';
import { Sparkles, X } from 'lucide-react';
import { formatAiText } from '../../lib/utils';

const ProjectModal = ({ aiExplanation, setAiExplanation }) => {
  if (!aiExplanation) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-slate-900/60 backdrop-blur-md animate-in fade-in duration-300">
      <div className="bg-white rounded-3xl w-full max-w-2xl max-h-[85vh] overflow-hidden flex flex-col shadow-2xl scale-in-center">
        <div className="p-8 border-b flex justify-between items-center bg-indigo-600 text-white rounded-t-3xl">
           <div className="flex items-center gap-3">
              <div className="bg-white/20 p-2.5 rounded-2xl"><Sparkles className="w-6 h-6" /></div>
              <h3 className="font-black text-2xl">Ide Proyek Portofolio</h3>
           </div>
           <button onClick={() => setAiExplanation(null)} className="hover:bg-white/20 p-2 rounded-xl transition-colors"><X className="w-6 h-6" /></button>
        </div>
        <div className="p-10 overflow-y-auto bg-slate-50/30">
           <div 
              className="prose prose-slate max-w-none text-slate-700"
              dangerouslySetInnerHTML={{ __html: formatAiText(aiExplanation) }}
           />
        </div>
        <div className="p-8 bg-white border-t flex justify-center">
            <button onClick={() => setAiExplanation(null)} className="bg-slate-900 text-white px-10 py-4 rounded-2xl font-black text-sm hover:bg-indigo-600 transition-all shadow-xl">Siap, Mulai Coding!</button>
        </div>
      </div>
    </div>
  );
};

export default ProjectModal;
