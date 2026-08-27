import { useLayoutEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const certifications = [
  {
    title: 'AI Fluency: The 4D Framework',
    issuer: 'Anthropic Academy',
    tag: 'ANTHROPIC',
    year: '2025',
    desc: 'Mastered the 4D Framework for AI fluency — covering how to Define, Design, Deploy, and Debug AI-powered applications effectively.',
    accentColor: 'text-purple-400',
    badgeBg: 'bg-purple-600/10 border-purple-600/30 text-purple-400',
    borderHover: 'hover:border-purple-500/60',
    bgGradient: 'from-purple-950/40 via-[#0f0f0f] to-[#0a0a0a]',
  },
  {
    title: 'Introduction to Model Context Protocol',
    issuer: 'Anthropic Academy',
    tag: 'ANTHROPIC',
    year: '2025',
    desc: 'Learned the Model Context Protocol (MCP) standard for building interoperable agentic AI systems that connect tools, APIs, and language models.',
    accentColor: 'text-violet-400',
    badgeBg: 'bg-violet-600/10 border-violet-600/30 text-violet-400',
    borderHover: 'hover:border-violet-500/60',
    bgGradient: 'from-violet-950/40 via-[#0f0f0f] to-[#0a0a0a]',
  },
  {
    title: 'Build with Claude API',
    issuer: 'Anthropic Academy',
    tag: 'ANTHROPIC',
    year: '2025',
    desc: 'Hands-on course covering the Claude API — building production-ready applications with tool use, system prompts, and multi-turn conversations.',
    accentColor: 'text-indigo-400',
    badgeBg: 'bg-indigo-600/10 border-indigo-600/30 text-indigo-400',
    borderHover: 'hover:border-indigo-500/60',
    bgGradient: 'from-indigo-950/40 via-[#0f0f0f] to-[#0a0a0a]',
  },
  {
    title: 'Campus to Technical Careers',
    issuer: 'Capgemini TNS',
    tag: 'INDUSTRY',
    year: '2024',
    desc: 'Industry readiness program covering software engineering best practices, professional development, and enterprise-grade workflows.',
    accentColor: 'text-blue-400',
    badgeBg: 'bg-blue-600/10 border-blue-600/30 text-blue-400',
    borderHover: 'hover:border-blue-500/60',
    bgGradient: 'from-blue-950/30 via-[#0f0f0f] to-[#0a0a0a]',
  },
  {
    title: 'Python for Everybody',
    issuer: 'Udemy',
    tag: 'PROGRAMMING',
    year: '2023',
    desc: 'Comprehensive Python programming from fundamentals to advanced data structures, automation, and scripting techniques.',
    accentColor: 'text-yellow-400',
    badgeBg: 'bg-yellow-600/10 border-yellow-600/30 text-yellow-400',
    borderHover: 'hover:border-yellow-500/60',
    bgGradient: 'from-yellow-950/20 via-[#0f0f0f] to-[#0a0a0a]',
  },
  {
    title: 'Java Programming Masterclass',
    issuer: 'Udemy',
    tag: 'PROGRAMMING',
    year: '2023',
    desc: 'End-to-end Java programming covering OOP principles, collections, concurrency, and enterprise application development.',
    accentColor: 'text-orange-400',
    badgeBg: 'bg-orange-600/10 border-orange-600/30 text-orange-400',
    borderHover: 'hover:border-orange-500/60',
    bgGradient: 'from-orange-950/20 via-[#0f0f0f] to-[#0a0a0a]',
  },
  {
    title: '2nd Prize — Project Presentation',
    issuer: 'Agni College of Technology',
    tag: 'ACHIEVEMENT',
    year: '2024',
    desc: 'Awarded 2nd prize in the Intra College Project Presentation for outstanding technical innovation and project execution.',
    accentColor: 'text-amber-400',
    badgeBg: 'bg-amber-600/10 border-amber-400/30 text-amber-400',
    borderHover: 'hover:border-amber-400/60',
    bgGradient: 'from-amber-950/20 via-[#0f0f0f] to-[#0a0a0a]',
  },
];

const Certifications = () => {
  const sectionRef = useRef(null);
  const cardsRef = useRef([]);
  const bgRefs = useRef([]);
  const textRefs = useRef([]);

  const handleScroll = (e) => {
    if (window.innerWidth >= 769) return;
    const container = e.target;
    const center = container.scrollLeft + container.offsetWidth / 2;

    let activeIdx = 0;
    let minDiff = Infinity;

    cardsRef.current.forEach((card, i) => {
      if (!card) return;
      const cardCenter = card.offsetLeft + card.offsetWidth / 2;
      const diff = Math.abs(cardCenter - center);
      if (diff < minDiff) {
        minDiff = diff;
        activeIdx = i;
      }
    });

    cardsRef.current.forEach((card, i) => {
      if (card) gsap.to(card, { scale: i === activeIdx ? 1 : 0.9, duration: 0.4, ease: 'power2.out', overwrite: 'auto' });
    });
    bgRefs.current.forEach((bg, i) => {
      if (bg) gsap.to(bg, { opacity: i === activeIdx ? 1 : 0, duration: 0.4, overwrite: 'auto' });
    });
    textRefs.current.forEach((txt, i) => {
      if (txt) gsap.to(txt, { opacity: i === activeIdx ? 1 : 0, duration: 0.4, overwrite: 'auto' });
    });
  };

  useLayoutEffect(() => {
    let ctx = gsap.context(() => {
      let mm = gsap.matchMedia();

      mm.add('(min-width: 769px)', () => {
        const updateCards = (p) => {
          cardsRef.current.forEach((card, i) => {
            if (!card) return;
            const offset = i - p;
            const radius = 1800;
            const angleSpread = 18;
            const angle = offset * angleSpread;
            const rad = (angle * Math.PI) / 180;
            const x = Math.sin(rad) * radius;
            const y = radius - Math.cos(rad) * radius;
            const z = -Math.abs(offset) * 50;
            const scale = Math.max(0.4, 1 - Math.abs(offset) * 0.15);
            const opacity = Math.max(0.1, 1 - Math.abs(offset) * 0.3);
            const zIndex = Math.round(100 - Math.abs(offset) * 10);
            gsap.set(card, { x, y, z, scale, rotationZ: angle, rotationY: 0, opacity, zIndex });
          });

          bgRefs.current.forEach((bg, i) => {
            if (!bg) return;
            const itemOpacity = Math.max(0, 1 - Math.abs(i - p));
            gsap.set(bg, { opacity: itemOpacity });
            if (textRefs.current[i]) gsap.set(textRefs.current[i], { opacity: itemOpacity });
          });
        };

        updateCards(0);

        ScrollTrigger.create({
          trigger: sectionRef.current,
          start: 'top top',
          end: `+=${certifications.length * 100}%`,
          pin: true,
          scrub: 1,
          onUpdate: (self) => {
            const p = self.progress * (certifications.length - 1);
            updateCards(p);
          },
        });
      });

      mm.add('(max-width: 768px)', () => {
        cardsRef.current.forEach((card, i) => {
          if (card) {
            gsap.set(card, { clearProps: 'x,y,z,rotation,scale,opacity,position' });
            gsap.set(card, { scale: i === 0 ? 1 : 0.9 });
          }
        });
        bgRefs.current.forEach((bg, i) => {
          if (bg) gsap.set(bg, { clearProps: 'all', opacity: i === 0 ? 1 : 0 });
        });
        textRefs.current.forEach((txt, i) => {
          if (txt) gsap.set(txt, { clearProps: 'all', opacity: i === 0 ? 1 : 0 });
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="certifications"
      ref={sectionRef}
      className="relative w-full h-screen bg-[#0b0b0b] text-white overflow-hidden flex items-center justify-center md:[perspective:1000px] select-none"
    >
      {/* Dynamic per-card background vignette */}
      {certifications.map((cert, i) => (
        <div
          key={i}
          ref={(el) => (bgRefs.current[i] = el)}
          className={`absolute inset-0 z-0 pointer-events-none opacity-0 bg-gradient-to-tr ${cert.bgGradient}`}
        />
      ))}

      {/* Large background watermark text */}
      <div className="absolute inset-0 flex items-center justify-center z-0 pointer-events-none">
        {certifications.map((_, i) => (
          <h2
            key={`bg-text-${i}`}
            ref={(el) => (textRefs.current[i] = el)}
            className="absolute text-[22vw] md:text-[18vw] font-black uppercase text-transparent leading-none tracking-tighter mix-blend-overlay"
            style={{
              WebkitTextStroke: `2px ${i % 2 === 0 ? 'rgba(37,99,235,0.3)' : 'rgba(255,255,255,0.15)'}`,
              opacity: 0,
            }}
          >
            CERTS
          </h2>
        ))}
      </div>

      {/* Section Label */}
      <div className="absolute top-8 left-1/2 -translate-x-1/2 z-30 pointer-events-none">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded bg-black/80 backdrop-blur-2xl border border-blue-600/40 text-xs font-mono uppercase tracking-widest text-white shadow-2xl">
          <span className="w-2 h-2 rounded-full bg-blue-600 animate-ping"></span>
          <span>Certifications & Achievements</span>
        </div>
      </div>

      {/* Card counter */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-30 pointer-events-none">
        <span className="text-xs font-mono text-white/30 tracking-widest">
          SCROLL TO EXPLORE &bull; {certifications.length} CREDENTIALS
        </span>
      </div>

      {/* Card Carousel */}
      <div
        className="relative w-full h-full flex md:items-center md:justify-center z-10 md:[transform-style:preserve-3d] overflow-x-auto overflow-y-hidden md:overflow-visible snap-x snap-mandatory [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none] items-center px-[10vw] md:px-0 gap-4 md:gap-0 touch-pan-x"
        onScroll={handleScroll}
      >
        {certifications.map((cert, i) => (
          <div
            key={i}
            ref={(el) => (cardsRef.current[i] = el)}
            className={`md:absolute relative shrink-0 snap-center w-[82vw] sm:w-[360px] md:w-[440px] h-[460px] md:h-[540px] rounded-[32px] p-8 md:p-10 bg-[#141414]/95 backdrop-blur-2xl border border-white/15 flex flex-col justify-between overflow-hidden group shadow-[0_30px_60px_rgba(0,0,0,0.9)] ${cert.borderHover} transition-colors duration-500`}
          >
            {/* Hover inner glow */}
            <div className="absolute inset-0 bg-gradient-to-tr from-blue-600/8 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none z-20" />

            {/* Top: tag + year */}
            <div className="flex items-center justify-between relative z-10">
              <span className={`text-[10px] font-mono font-bold tracking-widest uppercase px-3 py-1 rounded border ${cert.badgeBg}`}>
                {cert.tag}
              </span>
              <span className="text-xs font-mono text-white/30 tracking-wider">[ {cert.year} ]</span>
            </div>

            {/* Middle: issuer + title + desc */}
            <div className="space-y-3 relative z-10 my-auto">
              <p className={`text-[10px] font-mono uppercase tracking-[0.2em] font-bold ${cert.accentColor}`}>
                {cert.issuer}
              </p>
              <h3 className="text-2xl md:text-3xl font-black text-white tracking-tight leading-tight group-hover:text-white transition-colors duration-300">
                {cert.title}
              </h3>
              <p className="text-sm text-white/60 font-light leading-relaxed">
                {cert.desc}
              </p>
            </div>

            {/* Bottom: verified badge */}
            <div className="flex items-center justify-between relative z-10 pt-4 border-t border-white/8">
              <span className="text-[10px] font-mono text-white/30 uppercase tracking-widest">Verified Credential</span>
              <div className={`w-2 h-2 rounded-full bg-blue-600 group-hover:shadow-[0_0_14px_#2563EB] transition-all`} />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Certifications;
