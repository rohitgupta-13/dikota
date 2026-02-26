import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Service from './Service';
import Contact from './Contact';
import Footer from './Footer';

const App = () => {
  // Yeh state poore page ki theme control karegi
  const [isDark, setIsDark] = useState(false);

  // Yeh effect ensure karega ki Tailwind ki 'dark' class HTML par apply ho
  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDark]);

  return (
    <div className={`min-h-screen transition-colors duration-500 ${isDark ? 'bg-gray-950' : 'bg-slate-50'}`}>
      {/* Navbar ko state aur function dono pass kar rahe hain */}
      <Navbar isDark={isDark} setIsDark={setIsDark} />
      
      {/* Hero ko sirf state pass kar rahe hain taaki wo apna color badal sake */}
      <Hero isDark={isDark} />
      <About />
      <Service />
      <Contact />
      <Footer />
    </div>
  );
};

export default App;