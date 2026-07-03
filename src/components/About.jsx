import React from 'react';

const About = () => {
  return (
    <section 
      id="about" 
      className="relative z-0 scroll-mt-24 bg-[#0a0a0a] py-24 overflow-hidden"
    >
      {/* Background Grid Pattern */}
      <div className="absolute inset-0 z-[-1] opacity-20 pointer-events-none">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>
      </div>
      
      {/* Ambient Gold Glow Blur */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-amber-400/10 blur-[150px] rounded-full z-[-1] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
        
        {/* Left Column: Typography */}
        <div className="flex flex-col z-10">
          <p className="font-mono text-amber-400 text-sm tracking-[0.15em] uppercase mb-4">
            // About Me
          </p>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white mb-6">
            Who I <span className="text-amber-400">Am</span>
          </h2>
          
          <div className="space-y-4 text-gray-400 text-lg leading-relaxed mb-8">
            <p>
              I'm a Fullstack Developer with 3+ years of experience building scalable, performant web applications.
            </p>
            <p>
              I specialize in React, Node.js, and cloud-native architectures. I thrive at the intersection of clean code and great design — crafting experiences that are both technically sound and visually compelling.
            </p>
          </div>
          
          <div className="flex flex-wrap gap-4">
            <span className="px-4 py-2 rounded-full bg-white/5 border border-white/10 text-sm text-gray-300 flex items-center gap-2 shadow-sm">
              <span className="text-amber-400">★</span> Cognizant Technoverse Winner
            </span>
            <span className="px-4 py-2 rounded-full bg-white/5 border border-white/10 text-sm text-gray-300 flex items-center gap-2 shadow-sm">
              <span>🚀</span> 5+ Projects Shipped
            </span>
          </div>
        </div>

        {/* Right Column: Profile Card */}
        <div className="relative group mx-auto md:ml-auto md:mr-0 w-full max-w-sm z-10">
          
          {/* Floating Command Badge (Desktop Only) */}
          <div className="absolute -top-6 -right-6 hidden lg:flex items-center gap-2 bg-[#1a1a1a] border border-white/10 px-3 py-1.5 rounded-lg shadow-xl z-20">
            <div className="flex gap-1">
              <span className="bg-white/10 text-teal-400 text-xs px-1.5 py-0.5 rounded font-mono border border-white/5">⌘</span>
              <span className="bg-white/10 text-teal-400 text-xs px-1.5 py-0.5 rounded font-mono border border-white/5">K</span>
            </div>
            <span className="text-xs text-gray-400 ml-1">Command</span>
          </div>

          {/* Card Container */}
          <div className="bg-[#0f0f0f] rounded-2xl border border-white/10 transition-all duration-500 group-hover:border-amber-400/50 group-hover:shadow-[0_0_40px_-10px_rgba(251,191,36,0.3)] overflow-hidden relative">
            
            {/* Card Header */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-white/5 bg-white/[0.02]">
              <div className="flex items-center gap-2">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-amber-500"></span>
                </span>
                <span className="font-mono text-xs text-gray-400 uppercase tracking-wider">Fullstack Developer</span>
              </div>
              <span className="font-mono text-xs text-gray-500">v2.0</span>
            </div>

            {/* Photo Block & Info */}
            <div className="p-6 flex flex-col items-center text-center">
              <div className="w-48 h-48 mb-6 rounded-2xl overflow-hidden ring-1 ring-white/10 transition-all duration-500 group-hover:ring-amber-400/30">
                <img 
                  src="/image/profile-photo-dark.png" 
                  alt="Profile" 
                  className="w-full h-full object-cover transition-all duration-500"
                />
              </div>
              
              <h3 className="text-2xl font-bold text-white mb-1">Mayur Mahajan</h3>
              <p className="font-mono text-sm text-amber-400 mb-5">Software Engineer</p>
              
              <div className="flex items-center gap-2 text-sm bg-white/5 px-3 py-1.5 rounded-full border border-white/5 shadow-sm">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
                </span>
                <span className="text-gray-300">Available for projects</span>
              </div>
            </div>

            {/* Stats Row */}
            <div className="grid grid-cols-3 border-t border-white/5 bg-white/[0.02]">
              {/* Stat 1 */}
              <div className="group/stat flex flex-col items-center justify-center py-4 border-r border-white/5 hover:bg-white/5 transition-colors duration-300 cursor-default">
                <span className="text-xl font-bold text-white group-hover/stat:text-amber-400 transition-colors duration-300">5+</span>
                <span className="text-xs text-gray-500 mt-1 uppercase tracking-wider">Projects</span>
              </div>
              {/* Stat 2 */}
              <div className="group/stat flex flex-col items-center justify-center py-4 border-r border-white/5 hover:bg-white/5 transition-colors duration-300 cursor-default">
                <span className="text-xl font-bold text-white group-hover/stat:text-amber-400 transition-colors duration-300">3Y</span>
                <span className="text-xs text-gray-500 mt-1 uppercase tracking-wider">Experience</span>
              </div>
              {/* Stat 3 */}
              <div className="group/stat flex flex-col items-center justify-center py-4 hover:bg-white/5 transition-colors duration-300 cursor-default">
                <span className="text-xl font-bold text-white group-hover/stat:text-amber-400 transition-colors duration-300">10+</span>
                <span className="text-xs text-gray-500 mt-1 uppercase tracking-wider">Tech Stack</span>
              </div>
            </div>

          </div>
        </div>
        
      </div>
    </section>
  );
};

export default About;
