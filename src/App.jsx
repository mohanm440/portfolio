import React from 'react';
import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import ProjectShowcase from './pages/ProjectShowcase';

function App() {
  return (
    <Router>
      <div className="min-h-screen flex flex-col bg-[#06070b] text-slate-100 selection:bg-cyan-500/20 selection:text-cyan-200 relative">
        {/* Subtle Cinematic Film Grain Texture */}
        <div 
          className="fixed inset-0 pointer-events-none z-50 bg-grain opacity-40 mix-blend-overlay" 
          aria-hidden="true" 
        />
        
        <Navbar />
        <main className="flex-grow w-full">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/projects/:id" element={<ProjectShowcase />} />
            <Route path="*" element={<Home />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
