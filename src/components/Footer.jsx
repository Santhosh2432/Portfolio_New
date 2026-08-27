import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-[#050505] text-white py-16 px-6 md:px-12 border-t border-white/10 select-none relative z-10">
      <div className="max-w-7xl mx-auto flex flex-col space-y-12">

        {/* Top Section: Brand & Quick Links */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8 pb-12 border-b border-white/10">
          <div className="space-y-2">
            <div className="text-2xl font-black text-blue-600 tracking-tighter flex items-center gap-2 drop-shadow-[0_2px_15px_rgba(59,130,246,0.9)]">
              SANTHOSH KUMAR<span className="w-1.5 h-1.5 rounded-full bg-white inline-block"></span>
            </div>
            <p className="text-xs font-mono text-white/50 tracking-widest uppercase">
              // PORTFOLIO 2026
            </p>
          </div>

          {/* Quick Navigation Links */}
          <nav className="flex flex-wrap gap-6 md:gap-8 text-xs font-mono uppercase tracking-widest text-white/70">
            <a href="#home" className="hover:text-blue-500 transition-colors">Home</a>
            <a href="#about" className="hover:text-blue-500 transition-colors">About</a>
            <a href="#expertise" className="hover:text-blue-500 transition-colors">Expertise</a>
            <a href="#skills" className="hover:text-blue-500 transition-colors">Skills</a>
            <a href="#projects" className="hover:text-blue-500 transition-colors">Projects</a>
            <a href="#certifications" className="hover:text-blue-500 transition-colors">Certifications</a>
            <a href="#contact" className="hover:text-blue-500 transition-colors">Contact</a>
          </nav>
        </div>

        {/* Middle Section: Socials & External Profiles */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 text-xs font-mono text-white/60">
          <div className="flex items-center gap-6">
            <a
              href="https://github.com/Santhosh2432"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-blue-500 transition-colors uppercase tracking-wider"
            >
              GitHub //
            </a>
            <a
              href="https://www.linkedin.com/in/santhosh-kumar-738b83275/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-blue-500 transition-colors uppercase tracking-wider"
            >
              LinkedIn //
            </a>
            <a
              href="#contact"
              className="hover:text-blue-500 transition-colors uppercase tracking-wider"
            >
              EMAIL //
            </a>
            <a
              className="hover:text-blue-500 transition-colors uppercase tracking-wider"
            >
              PHONE NO: +91 9344798857 //
            </a>
          </div>

          <div className="text-white/40 tracking-widest uppercase">
            LOCATION: CHENNAI, TAMIL NADU, INDIA
          </div>
        </div>

        {/* Bottom Copyright & Cinematic Tagline */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 pt-6 border-t border-white/5 text-[11px] font-mono text-white/40 uppercase tracking-widest">
          <p>&copy; {new Date().getFullYear()} Santhosh Kumar M.R. All Rights Reserved.</p>
          <p className="text-blue-500/80">STREAMING WORLDWIDE &bull; BUILT WITH REACT & GSAP</p>
        </div>

      </div>
    </footer>
  );
};

export default Footer;