import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Freelance from './components/Freelance';
import Timeline from './components/Timeline';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  return (
    <div style={{ background: '#0D0D0D', minHeight: '100vh', color: '#f1f5f9' }}>

      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Freelance />
        <Timeline />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;
