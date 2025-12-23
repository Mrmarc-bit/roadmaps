import React from 'react';
import { Code2, MessageSquare, Calendar } from 'lucide-react';
import { downloadCalendar } from '../../lib/calendar';

const Navbar = ({ isScrolled, showChat, setShowChat }) => {
  return (
    <nav className={`fixed top-0 w-full z-[60] transition-all duration-500 ${isScrolled ? 'bg-white/80 backdrop-blur-xl border-b border-slate-200 py-3 shadow-sm' : 'bg-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <div className="flex items-center gap-2.5 group cursor-pointer">
          <div className="bg-indigo-600 p-2 rounded-xl text-white shadow-xl shadow-indigo-200 group-hover:rotate-12 transition-transform duration-300">
            <Code2 className="w-6 h-6" />
          </div>
          <span className="font-black text-2xl tracking-tighter text-slate-900">DEV<span className="text-indigo-600">ACADEMY</span></span>
        </div>
        <div className="flex items-center gap-3">
          <button 
            onClick={() => setShowChat(!showChat)}
            className="hidden md:flex items-center gap-2 bg-white text-indigo-700 border border-indigo-100 px-5 py-2.5 rounded-2xl font-bold text-sm hover:bg-indigo-50 transition-all active:scale-95 shadow-sm"
          >
            <MessageSquare className="w-4 h-4" />
            Tanya Mentor AI
          </button>
          <button 
            onClick={downloadCalendar}
            className="flex items-center gap-2 bg-slate-900 text-white px-5 py-2.5 rounded-2xl font-bold text-sm hover:bg-indigo-600 transition-all shadow-xl shadow-slate-200 active:scale-95"
          >
            <Calendar className="w-4 h-4" />
            <span className="hidden sm:inline">Download Jadwal</span>
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
