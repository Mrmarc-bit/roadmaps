import { Monitor, Zap, Layers, Terminal, Database, Rocket } from 'lucide-react';

export const ROADMAP_STEPS = [
  { title: "Frontend", level: "Dasar", icon: Monitor, color: "bg-blue-500", shadow: "shadow-blue-200" },
  { title: "JavaScript", level: "Logika", icon: Zap, color: "bg-yellow-500", shadow: "shadow-yellow-200" },
  { title: "React JS", level: "Framework", icon: Layers, color: "bg-cyan-500", shadow: "shadow-cyan-200" },
  { title: "Backend", level: "Server", icon: Terminal, color: "bg-green-500", shadow: "shadow-green-200" },
  { title: "Database", level: "Data", icon: Database, color: "bg-purple-500", shadow: "shadow-purple-200" },
  { title: "Deployment", level: "Produksi", icon: Rocket, color: "bg-rose-500", shadow: "shadow-rose-200" },
];
