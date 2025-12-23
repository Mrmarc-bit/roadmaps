import React, { useRef, useEffect } from 'react';
import { X, MessageSquare, Minimize2, Sparkles, Send } from 'lucide-react';
import { formatAiText } from '../../lib/utils';

const ChatWidget = ({ showChat, setShowChat, chatHistory, setChatInput, chatInput, handleSendMessage, isAiLoading }) => {
  const chatEndRef = useRef(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [chatHistory]);

  return (
    <>
      {/* --- FLOATING CHAT BUTTON (FAB) --- */}
      <div className="fixed bottom-5 right-5 z-[100] flex flex-col items-end gap-4 pointer-events-none">
        {/* Tooltip hint */}
        {!showChat && (
          <div className="bg-slate-900 text-white px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest shadow-2xl animate-bounce-slow pointer-events-auto">
            Ada pertanyaan? Tanya AI
          </div>
        )}
        
        <button 
          onClick={() => setShowChat(!showChat)}
          className={`group w-12 h-12 rounded-[1.8rem] flex items-center justify-center transition-all duration-500 shadow-[0_20px_40px_rgba(79,70,229,0.3)] pointer-events-auto active:scale-90 ${
            showChat 
              ? 'bg-rose-500 rotate-90' 
              : 'bg-indigo-600 hover:bg-indigo-700 hover:-translate-y-2'
          }`}
        >
          {showChat ? (
            <X className="w-8 h-8 text-white" />
          ) : (
            <div className="relative">
              <MessageSquare className="w-8 h-8 text-white group-hover:scale-110 transition-transform" />
              <span className="absolute -top-1 -right-1 w-4 h-4 bg-emerald-400 border-4 border-indigo-600 rounded-full animate-pulse"></span>
            </div>
          )}
        </button>
      </div>

      {/* --- MODERN FLOATING CHAT INTERFACE --- */}
      {showChat && (
        <div className="fixed bottom-1 right-1 w-[380px] max-w-[calc(100vw-48px)] h-[600px] bg-white rounded-3xl shadow-2xl border border-slate-100 flex flex-col z-[110] overflow-hidden animate-in zoom-in-95 slide-in-from-bottom-10 fade-in duration-300 origin-bottom-right font-sans">
          <header className="bg-gradient-to-r from-violet-600 to-indigo-600 p-5 flex justify-between items-center text-white shadow-md">
            <div className="flex items-center gap-3">
              <div className="relative">
                <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-indigo-600 shadow-sm">
                    <Sparkles className="w-5 h-5" />
                </div>
                <span className="absolute bottom-0 right-0 w-3 h-3 bg-emerald-400 border-2 border-indigo-600 rounded-full"></span>
              </div>
              <div className="flex flex-col">
                <h4 className="font-bold text-lg leading-tight">Mentor AI</h4>
                <span className="text-[11px] text-indigo-100 opacity-90">Always here to help</span>
              </div>
            </div>
            <div className="flex gap-2">
              <button onClick={() => setShowChat(false)} className="hover:bg-indigo-500/20 p-1.5 rounded-full transition-colors text-white">
                <Minimize2 className="w-5 h-5" />
              </button>
            </div>
          </header>
          
          <div className="flex-1 overflow-y-auto p-5 space-y-4 bg-slate-50 scroll-smooth">
            {chatHistory.map((msg, i) => (
              <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[85%] px-4 py-3 rounded-2xl text-sm leading-relaxed shadow-sm ${
                  msg.role === 'user' 
                  ? 'bg-indigo-200 text-white rounded-tr-none' 
                  : 'bg-white text-slate-700 rounded-tl-none border border-slate-100'
                }`}>
                  <div 
                    className="prose prose-sm max-w-none"
                    dangerouslySetInnerHTML={{ __html: formatAiText(msg.text) }} 
                  />
                </div>
              </div>
            ))}
            {isAiLoading && (
              <div className="flex justify-start">
                <div className="bg-white px-4 py-3 rounded-2xl rounded-tl-none border border-slate-100 shadow-sm flex items-center gap-3">
                  <div className="flex gap-1">
                    <span className="w-1.5 h-1.5 bg-indigo-400 rounded-full animate-bounce"></span>
                    <span className="w-1.5 h-1.5 bg-indigo-500 rounded-full animate-bounce [animation-delay:0.2s]"></span>
                    <span className="w-1.5 h-1.5 bg-indigo-600 rounded-full animate-bounce [animation-delay:0.4s]"></span>
                  </div>
                  <span className="text-xs text-slate-400 font-medium">Typing...</span>
                </div>
              </div>
            )}
            <div ref={chatEndRef} />
          </div>

          <footer className="p-4 bg-white border-t border-slate-100">
            <div className="flex gap-2 items-center">
              <input 
                type="text" 
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
                placeholder="Type your message..."
                className="flex-1 bg-slate-100 border-transparent focus:bg-white focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 rounded-xl px-4 py-3 text-sm transition-all outline-none text-slate-700 placeholder:text-slate-400"
              />
              <button 
                onClick={handleSendMessage}
                disabled={isAiLoading || !chatInput.trim()}
                className="bg-indigo-600 text-white p-3 rounded-xl hover:bg-indigo-700 transition-colors shadow-lg shadow-indigo-200 disabled:opacity-50 disabled:shadow-none active:scale-95"
              >
                <Send className="w-5 h-5" />
              </button>
            </div>
            <div className="flex justify-center mt-3">
               <div className="flex items-center gap-1.5 text-[10px] text-slate-400 font-medium">
                  <Sparkles className="w-3 h-3 text-indigo-400" />
                  <span>Powered by Suntree Hub</span>
               </div>
            </div>
          </footer>
        </div>
      )}
    </>
  );
};

export default ChatWidget;
