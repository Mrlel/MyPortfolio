import { useEffect, useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { profilService } from '../services/profilService';

/* ── Particules flottantes ── */
const Particles = () => {
  const particles = Array.from({ length: 30 }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    y: Math.random() * 100,
    size: Math.random() * 2 + 0.5,
    duration: Math.random() * 8 + 6,
    delay: Math.random() * 5,
  }));

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {particles.map((p) => (
        <motion.div
          key={p.id}
          className="absolute rounded-full bg-cyan-400"
          style={{
            left: `${p.x}%`,
            top: `${p.y}%`,
            width: p.size,
            height: p.size,
            boxShadow: `0 0 ${p.size * 3}px rgba(0,255,255,0.8)`,
          }}
          animate={{
            y: [0, -30, 0],
            opacity: [0, 0.8, 0],
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      ))}
    </div>
  );
};

/* ── Grid scanline background ── */
const GridBackground = () => (
  <div className="absolute inset-0 overflow-hidden pointer-events-none">
    {/* Grid */}
    <div
      className="absolute inset-0 opacity-10"
      style={{
        backgroundImage: `
          linear-gradient(rgba(0,255,255,0.3) 1px, transparent 1px),
          linear-gradient(90deg, rgba(0,255,255,0.3) 1px, transparent 1px)
        `,
        backgroundSize: '60px 60px',
      }}
    />
    {/* Radial fade */}
    <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_transparent_30%,_#000_100%)]" />
    {/* Horizontal glow lines */}
    <div className="absolute top-1/3 left-0 right-0 h-px bg-gradient-to-r from-transparent via-cyan-500/20 to-transparent" />
    <div className="absolute top-2/3 left-0 right-0 h-px bg-gradient-to-r from-transparent via-purple-500/20 to-transparent" />
  </div>
);

/* ── Typewriter ── */
const Typewriter = ({ text }) => {
  const [displayed, setDisplayed] = useState('');
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (!text) return;
    setDisplayed('');
    setDone(false);
    let i = 0;
    const interval = setInterval(() => {
      setDisplayed(text.slice(0, i + 1));
      i++;
      if (i >= text.length) { clearInterval(interval); setDone(true); }
    }, 40);
    return () => clearInterval(interval);
  }, [text]);

  return (
    <span>
      {displayed}
      {!done && (
        <motion.span
          animate={{ opacity: [1, 0] }}
          transition={{ repeat: Infinity, duration: 0.6 }}
          className="inline-block w-0.5 h-8 bg-cyan-400 ml-1 align-middle"
        />
      )}
    </span>
  );
};

/* ── Skeleton loader ── */
const SkeletonLoader = () => (
  <div className="text-center space-y-6">
    {[['w-72 h-14', 'mx-auto'], ['w-56 h-8', 'mx-auto'], ['w-full max-w-2xl h-5', 'mx-auto'], ['w-3/4 h-5', 'mx-auto']].map(([cls], i) => (
      <motion.div
        key={i}
        animate={{ opacity: [0.3, 0.7, 0.3] }}
        transition={{ repeat: Infinity, duration: 1.5, delay: i * 0.15 }}
        className={`rounded ${cls} bg-gradient-to-r from-gray-800 via-cyan-900/30 to-gray-800 mx-auto`}
        style={{ height: i === 0 ? 56 : i === 1 ? 32 : 20, width: i === 0 ? 288 : i === 1 ? 224 : i === 2 ? '100%' : '75%', maxWidth: i >= 2 ? 672 : undefined }}
      />
    ))}
    <div className="flex justify-center gap-4 pt-4">
      {[1, 2, 3].map((i) => (
        <motion.div
          key={i}
          animate={{ opacity: [0.3, 0.6, 0.3] }}
          transition={{ repeat: Infinity, duration: 1.5, delay: i * 0.2 }}
          className="w-28 h-11 rounded bg-gray-800"
        />
      ))}
    </div>
  </div>
);

/* ── Social Button ── */
const SocialBtn = ({ href, label, icon, variant = 'outline', delay = 0 }) => {
  const base = 'relative group inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold uppercase tracking-widest rounded overflow-hidden transition-all duration-300';
  const styles = {
    outline: 'border border-cyan-500/60 text-cyan-400 hover:text-black',
    solid:   'border border-purple-500/60 text-purple-400 hover:text-black',
    ghost:   'border border-white/20 text-gray-300 hover:text-black',
  };
  const fills = { outline: 'bg-cyan-400', solid: 'bg-purple-400', ghost: 'bg-white' };

  return (
    <motion.a
      href={href}
      target={href.startsWith('http') ? '_blank' : undefined}
      rel="noopener noreferrer"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay }}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.97 }}
      className={`${base} ${styles[variant]}`}
      style={{ fontFamily: "'Rajdhani', sans-serif", boxShadow: variant === 'outline' ? '0 0 15px rgba(0,255,255,0.1)' : undefined }}
    >
      <span className={`absolute inset-0 ${fills[variant]} transform scale-x-0 origin-left transition-transform duration-300 group-hover:scale-x-100`} />
      <span className="relative z-10 flex items-center gap-2">{icon}{label}</span>
    </motion.a>
  );
};

/* ══════════════════════════════════ HERO ══════════════════════════════════ */
const Hero = () => {
  const [profil, setProfil] = useState(null);

  useEffect(() => {
    const fetchProfil = async () => {
      try {
        const response = await profilService.getProfil();
        setProfil(response.data);
      } catch (error) {
        console.error('Erreur lors du chargement du profil:', error);
      }
    };
    fetchProfil();
  }, []);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Share+Tech+Mono&family=Rajdhani:wght@400;600;700&family=Bebas+Neue&display=swap');
        .hero-name { font-family: 'Bebas Neue', sans-serif; letter-spacing: 0.05em; }
        .hero-mono { font-family: 'Share Tech Mono', monospace; }
        .hero-body  { font-family: 'Rajdhani', sans-serif; }
        .text-gradient-hero {
          background: linear-gradient(135deg, #00ffff 0%, #a855f7 50%, #00ffff 100%);
          background-size: 200% auto;
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          animation: gradientShift 4s linear infinite;
        }
        @keyframes gradientShift {
          0%   { background-position: 0% center; }
          100% { background-position: 200% center; }
        }
        .corner-tl, .corner-tr, .corner-bl, .corner-br {
          position: absolute; width: 16px; height: 16px;
        }
        .corner-tl { top: 0; left: 0; border-top: 1px solid rgba(0,255,255,0.5); border-left: 1px solid rgba(0,255,255,0.5); }
        .corner-tr { top: 0; right: 0; border-top: 1px solid rgba(0,255,255,0.5); border-right: 1px solid rgba(0,255,255,0.5); }
        .corner-bl { bottom: 0; left: 0; border-bottom: 1px solid rgba(0,255,255,0.5); border-left: 1px solid rgba(0,255,255,0.5); }
        .corner-br { bottom: 0; right: 0; border-bottom: 1px solid rgba(0,255,255,0.5); border-right: 1px solid rgba(0,255,255,0.5); }
      `}</style>

      <section
        id="accueil"
        className="relative min-h-screen flex items-center justify-center bg-black text-white pt-16 overflow-hidden"
      >
        <GridBackground />
        <Particles />

        {/* Side decorations */}
        <div className="absolute left-6 top-1/2 -translate-y-1/2 flex flex-col items-center gap-3 opacity-30 hidden lg:flex">
          <div className="w-px h-24 bg-gradient-to-b from-transparent to-cyan-400" />
          <span className="hero-mono text-xs text-cyan-400 tracking-widest" style={{ writingMode: 'vertical-rl' }}>
            SCROLL DOWN
          </span>
          <motion.div animate={{ y: [0, 8, 0] }} transition={{ repeat: Infinity, duration: 2 }}
            className="w-1 h-1 rounded-full bg-cyan-400" />
        </div>

        {/* Status badge */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 1.2 }}
          className="absolute right-6 top-1/3 hidden lg:flex flex-col items-center gap-2"
        >
          <div className="hero-mono text-xs text-gray-500 tracking-widest mb-1">STATUS</div>
          <div className="flex items-center gap-2 px-3 py-1.5 rounded border border-green-500/30 bg-green-500/10">
            <motion.div
              animate={{ opacity: [1, 0.3, 1] }}
              transition={{ repeat: Infinity, duration: 1.5 }}
              className="w-2 h-2 rounded-full bg-green-400"
              style={{ boxShadow: '0 0 6px rgba(74,222,128,0.8)' }}
            />
            <span className="hero-mono text-xs text-green-400">AVAILABLE</span>
          </div>
        </motion.div>

        {/* Content */}
        <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">

          {/* Tag */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="inline-flex items-center gap-2 mb-8"
          >
            <div className="h-px w-8 bg-cyan-400" />
            <span className="hero-mono text-xs text-cyan-400 tracking-widest uppercase">
              Bonjour — Je suis
            </span>
            <div className="h-px w-8 bg-cyan-400" />
          </motion.div>

          {/* Name */}
          <AnimatePresence>
            {profil ? (
              <motion.h1
                key="name"
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                className="hero-name text-7xl md:text-9xl leading-none mb-4"
              >
                <span className="text-white">{profil.prenom} </span>
                <span className="text-gradient-hero">{profil.nom}</span>
              </motion.h1>
            ) : (
              <motion.div key="name-skeleton"
                animate={{ opacity: [0.3, 0.7, 0.3] }}
                transition={{ repeat: Infinity, duration: 1.5 }}
                className="h-28 w-96 mx-auto rounded bg-gray-800 mb-4"
              />
            )}
          </AnimatePresence>

          {/* Title */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7 }}
            className="relative inline-block mb-8"
          >
            <div className="corner-tl" /><div className="corner-tr" />
            <div className="corner-bl" /><div className="corner-br" />
            <p className="hero-mono text-lg md:text-xl text-cyan-400 px-6 py-2 min-h-[2rem]">
              {profil ? (
                <Typewriter text={`// ${profil.titre_professionnel}`} />
              ) : (
                <span className="opacity-30">// Chargement...</span>
              )}
            </p>
          </motion.div>

          {/* Bio */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9 }}
            className="hero-body text-lg md:text-xl text-gray-400 max-w-2xl mx-auto mb-12 leading-relaxed font-light"
          >
            {profil ? profil.biographie : (
              <span className="opacity-30">Chargement de la biographie...</span>
            )}
          </motion.p>

          {/* CTA Buttons */}
          <div className="flex flex-wrap justify-center gap-4">
            {profil?.github && (
              <SocialBtn
                href={profil.github}
                label="GitHub"
                variant="outline"
                delay={1.0}
                icon={
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61-.546-1.385-1.335-1.755-1.335-1.755-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 21.795 24 17.295 24 12c0-6.63-5.37-12-12-12" />
                  </svg>
                }
              />
            )}
            {profil?.linkedin && (
              <SocialBtn
                href={profil.linkedin}
                label="LinkedIn"
                variant="solid"
                delay={1.1}
                icon={
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                  </svg>
                }
              />
            )}
            <SocialBtn
              href="#contact"
              label="Me contacter"
              variant="ghost"
              delay={1.2}
              icon={
                <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              }
            />
          </div>

          {/* Stats row */}
          {profil && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.4 }}
              className="mt-16 flex flex-wrap justify-center gap-8"
            >
              {[
                { label: 'Années d\'expérience', value: '3+' },
                { label: 'Projets réalisés', value: '20+' },
                { label: 'Technologies', value: '15+' },
              ].map((stat, i) => (
                <div key={i} className="text-center relative px-6">
                  {i > 0 && (
                    <div className="absolute left-0 top-1/2 -translate-y-1/2 h-8 w-px bg-cyan-500/20" />
                  )}
                  <div className="hero-name text-4xl text-cyan-400" style={{ textShadow: '0 0 20px rgba(0,255,255,0.5)' }}>
                    {stat.value}
                  </div>
                  <div className="hero-mono text-xs text-gray-500 tracking-widest uppercase mt-1">
                    {stat.label}
                  </div>
                </div>
              ))}
            </motion.div>
          )}
        </div>

        {/* Scroll indicator */}
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <div className="w-5 h-8 rounded-full border border-cyan-500/40 flex justify-center pt-1.5"
               style={{ boxShadow: '0 0 10px rgba(0,255,255,0.1)' }}>
            <motion.div
              animate={{ y: [0, 8, 0], opacity: [1, 0, 1] }}
              transition={{ repeat: Infinity, duration: 2 }}
              className="w-1 h-2 rounded-full bg-cyan-400"
            />
          </div>
        </motion.div>
      </section>
    </>
  );
};

export default Hero;