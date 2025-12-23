import React, { useState, useEffect } from 'react';
import Navbar from './components/layout/Navbar';
import Hero from './components/sections/Hero';
import RoadmapGrid from './components/sections/RoadmapGrid';
import Sidebar from './components/sections/Sidebar';
import MainContent from './components/sections/MainContent';
import ChatWidget from './components/ui/ChatWidget';
import ProjectModal from './components/ui/ProjectModal';
import { callGemini } from './lib/gemini';
import { SYLLABUS } from './data/syllabus';

const App = () => {
  const [activeWeek, setActiveWeek] = useState(1);
  const [isScrolled, setIsScrolled] = useState(false);
  const [showChat, setShowChat] = useState(false);
  const [chatInput, setChatInput] = useState("");
  const [chatHistory, setChatHistory] = useState([
    { role: 'assistant', text: "Selamat datang! Saya Mentor AI kurikulummu. Ada yang ingin kamu tanyakan tentang materi minggu ini?" }
  ]);
  const [isAiLoading, setIsAiLoading] = useState(false);
  const [aiExplanation, setAiExplanation] = useState(null);
  const [isExplaining, setIsExplaining] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleSendMessage = async () => {
    if (!chatInput.trim()) return;
    const userMsg = { role: 'user', text: chatInput };
    setChatHistory(prev => [...prev, userMsg]);
    setChatInput("");
    setIsAiLoading(true);

    const activeSyllabus = SYLLABUS[activeWeek - 1];
    const systemPrompt = `Kamu adalah Senior Fullstack Engineer & Tech Mentor dengan pengalaman 20 tahun.
    Kamu sedang membimbing siswa di minggu ke-${activeWeek} (${activeSyllabus.title}).
    Berikan jawaban yang teknis namun mudah dipahami, gunakan format Markdown.
    Jawab dalam Bahasa Indonesia yang profesional dan menginspirasi.`;

    try {
      const response = await callGemini(chatInput, systemPrompt);
      setChatHistory(prev => [...prev, { role: 'assistant', text: response || "Maaf, saya tidak dapat memberikan jawaban saat ini." }]);
    } catch (err) {
      setChatHistory(prev => [...prev, { role: 'assistant', text: "Maaf, terjadi gangguan koneksi ke server otak saya. Coba lagi ya!" }]);
    } finally {
      setIsAiLoading(false);
    }
  };

  const generateProjectIdea = async (weekTitle) => {
    setIsExplaining(true);
    const prompt = `Berikan saya 1 ide proyek portofolio yang sangat kreatif untuk topik: ${weekTitle}.
    Sertakan Nama Proyek, Deskripsi Singkat, Fitur Utama, dan Stack yang direkomendasikan.`;
    const systemPrompt = "Kamu adalah spesialis karir IT yang ahli membuat ide proyek portofolio yang membuat rekruter terpukau.";

    try {
      const result = await callGemini(prompt, systemPrompt);
      setAiExplanation(result);
    } catch (err) {
      setAiExplanation("Gagal memuat ide proyek. Coba lagi!");
    } finally {
      setIsExplaining(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#FDFDFF] font-sans text-slate-900 selection:bg-indigo-100 selection:text-indigo-700">
      <Navbar 
        isScrolled={isScrolled} 
        showChat={showChat} 
        setShowChat={setShowChat} 
      />

      <Hero />

      <RoadmapGrid />

      <main className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 text-left">
        <Sidebar 
          activeWeek={activeWeek}
          setActiveWeek={setActiveWeek}
          generateProjectIdea={generateProjectIdea}
          isExplaining={isExplaining}
        />
        <MainContent 
          activeWeek={activeWeek}
          setShowChat={setShowChat}
          setChatInput={setChatInput}
        />
      </main>

      <ProjectModal 
        aiExplanation={aiExplanation}
        setAiExplanation={setAiExplanation}
      />

      <ChatWidget 
        showChat={showChat}
        setShowChat={setShowChat}
        chatHistory={chatHistory}
        chatInput={chatInput}
        setChatInput={setChatInput}
        handleSendMessage={handleSendMessage}
        isAiLoading={isAiLoading}
      />
    </div>
  );
};

export default App;
