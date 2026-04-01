import { useEffect, useState, useRef } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';

/* ── Section Title ── */
const SectionTitle = () => (
  <div className="text-center mb-16">
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="inline-flex items-center gap-2 mb-4"
    >
      <div className="h-px w-8 bg-cyan-400" />
      <span style={{ fontFamily: "'Share Tech Mono', monospace" }}
        className="text-xs text-cyan-400 tracking-widest uppercase">
        Réalisations
      </span>
      <div className="h-px w-8 bg-cyan-400" />
    </motion.div>
    <motion.h2
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: 0.1 }}
      style={{ fontFamily: "'Bebas Neue', sans-serif", letterSpacing: '0.05em' }}
      className="text-5xl md:text-6xl text-white"
    >
      Mes{' '}
      <span style={{
        background: 'linear-gradient(135deg, #00ffff, #a855f7)',
        WebkitBackgroundClip: 'text',
        WebkitTextFillColor: 'transparent',
      }}>Projets</span>
    </motion.h2>
    <motion.div
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true }}
      transition={{ delay: 0.3, duration: 0.6 }}
      className="mt-4 h-px w-24 mx-auto bg-gradient-to-r from-cyan-500 to-purple-500"
    />
  </div>
);

/* ── Filter tabs ── */
const FilterTabs = ({ tags, active, onChange }) => (
  <motion.div
    initial={{ opacity: 0, y: 10 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ delay: 0.2 }}
    className="flex flex-wrap justify-center gap-2 mb-12"
  >
    {['Tous', ...tags].map((tag) => (
      <button
        key={tag}
        onClick={() => onChange(tag)}
        style={{ fontFamily: "'Share Tech Mono', monospace" }}
        className="relative px-4 py-1.5 text-xs tracking-widest uppercase rounded transition-all duration-300 overflow-hidden"
      >
        {active === tag && (
          <motion.div
            layoutId="activeFilter"
            className="absolute inset-0 rounded"
            style={{ background: 'rgba(0,255,255,0.1)', border: '1px solid rgba(0,255,255,0.5)' }}
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
          />
        )}
        <span className={`relative z-10 transition-colors duration-200 ${
          active === tag ? 'text-cyan-400' : 'text-gray-500 hover:text-gray-300'
        }`}>
          {tag}
        </span>
      </button>
    ))}
  </motion.div>
);

/* ── Project card ── */
const ProjectCard = ({ projet, index }) => {
  const [hovered, setHovered] = useState(false);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: (index % 3) * 0.1, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      className="group relative flex flex-col rounded overflow-hidden"
      style={{
        background: 'linear-gradient(135deg, rgba(0,255,255,0.03) 0%, rgba(168,85,247,0.02) 100%)',
        border: '1px solid rgba(255,255,255,0.07)',
        transition: 'border-color 0.3s, box-shadow 0.3s',
        ...(hovered ? {
          borderColor: 'rgba(0,255,255,0.3)',
          boxShadow: '0 0 30px rgba(0,255,255,0.08), 0 20px 40px rgba(0,0,0,0.4)',
        } : {}),
      }}
    >
      <div className="absolute top-0 left-0 w-5 h-5 border-t-2 border-l-2 border-cyan-400/0 group-hover:border-cyan-400/60 transition-all duration-300 z-20 rounded-tl" />
      <div className="absolute top-0 right-0 w-5 h-5 border-t-2 border-r-2 border-cyan-400/0 group-hover:border-cyan-400/60 transition-all duration-300 z-20 rounded-tr" />
      <div className="absolute bottom-0 left-0 w-5 h-5 border-b-2 border-l-2 border-purple-500/0 group-hover:border-purple-500/60 transition-all duration-300 z-20 rounded-bl" />
      <div className="absolute bottom-0 right-0 w-5 h-5 border-b-2 border-r-2 border-purple-500/0 group-hover:border-purple-500/60 transition-all duration-300 z-20 rounded-br" />

      {/* Image area with dynamic zoom */}
      <div className="relative h-48 overflow-hidden bg-gray-900">
        <motion.img
          src={projet.image}
          alt={projet.titre}
          className="w-full h-full object-cover"
          animate={{ scale: hovered ? 1.1 : 1 }}
          transition={{ duration: 0.6 }}
          style={{ filter: hovered ? 'brightness(0.8)' : 'brightness(0.6)' }}
        />
        
        {/* Hover overlay scanline */}
        <motion.div
          animate={{ y: hovered ? ['0%', '100%'] : '0%', opacity: hovered ? [0, 0.3, 0] : 0 }}
          transition={{ duration: 0.8, repeat: hovered ? Infinity : 0 }}
          className="absolute left-0 right-0 h-px pointer-events-none"
          style={{ background: 'linear-gradient(90deg, transparent, rgba(0,255,255,0.6), transparent)' }}
        />

        {projet.featured && (
          <div className="absolute top-3 right-3 z-10 px-2 py-0.5 rounded text-xs tracking-widest"
            style={{ fontFamily: "'Share Tech Mono', monospace", background: 'rgba(0,255,255,0.15)',
              border: '1px solid rgba(0,255,255,0.4)', color: '#00ffff' }}>
            PRO
          </div>
        )}
      </div>

      <div className="flex flex-col flex-1 p-5">
        <h3 style={{ fontFamily: "'Rajdhani', sans-serif", letterSpacing: '0.05em' }}
          className="text-lg font-bold text-white mb-2 uppercase tracking-wide group-hover:text-cyan-400 transition-colors duration-300">
          {projet.titre}
        </h3>

        <p style={{ fontFamily: "'Rajdhani', sans-serif" }}
          className="text-gray-400 text-sm leading-relaxed mb-4 flex-1 line-clamp-3">
          {projet.description}
        </p>

        <div className="flex flex-wrap gap-1.5 mb-4">
          {projet.technologies.map((tech, i) => (
            <span key={i} style={{ fontFamily: "'Share Tech Mono', monospace",
                background: 'rgba(168,85,247,0.08)', border: '1px solid rgba(168,85,247,0.25)',
                color: 'rgba(168,85,247,0.8)' }}
              className="px-2 py-0.5 text-xs rounded tracking-wider">
              {tech}
            </span>
          ))}
        </div>

        <div className="h-px mb-4 bg-gradient-to-r from-cyan-500/20 to-transparent" />

        <div className="flex items-center gap-4">
          {projet.lien_demo && (
            <motion.a href={projet.lien_demo} target="_blank" rel="noopener noreferrer"
              whileHover={{ x: 2 }} style={{ fontFamily: "'Rajdhani', sans-serif" }}
              className="flex items-center gap-1.5 text-sm font-semibold text-cyan-400 hover:text-cyan-300 uppercase transition-colors">
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" /></svg>
              Live
            </motion.a>
          )}
          <div className="flex-1" />
          <span className="text-gray-600 text-[10px]" style={{ fontFamily: "'Share Tech Mono', monospace" }}>
            {projet.annee}
          </span>
        </div>
      </div>
    </motion.div>
  );
};

/* ══════════════════════════════════ PROJECTS ══════════════════════════════════ */
const Projects = () => {
  const [activeFilter, setActiveFilter] = useState('Tous');

  const projets = [
    {
      id: 1,
      titre: "WimoStore",
      description: "Application de gestion de stock et de vente : suivi des entrées/sorties, facturation et calcul automatique des chiffres de vente. [cite: 46, 51, 52]",
      technologies: ["Laravel", "MySQL", "Bootstrap"],
      lien_demo: "https://wimostore.com",
      image: "bb.png",
      annee: "2025",
      featured: true
    },
    {
      id: 2,
      titre: "Patrimoine Informatique",
      description: "Conception et réalisation d'un système de gestion du patrimoine informatique (MEPD-DSID). Analyse des besoins métiers et modélisation de base de données. [cite: 40, 41, 44]",
      technologies: ["Laravel", "MySQL", "JavaScript", "Bootstrap"],
      lien_demo: "https://patrimoine-info.plan.ci",
      image: "dashboard.jpeg",
      annee: "2025",
      featured: true
    },
    {
      id: 3,
      titre: "Fondation COCODY",
      description: "Conception de la plateforme digitale officielle de l'ONG Tous Unis pour Cocody. Une interface intuitive dédiée à la valorisation des actions sociales et à la mobilisation communautaire.",
      technologies: ["Django", "Python", "HTML", "CSS"],
      image: "ta.jpeg",
      annee: "2026",
      featured: false
    },
      {
      id: 4,
      titre: "Systeme de gestion des affaires juridique",
      description: "Conception d'un systeme intelligent d'archivage, de gestion des affaires Juridique.",
      technologies: ["Laravel", "Bootstrap", "HTML", "CSS", "MySql", "javascript"],
      image: "saj.png",
      annee: "2026",
      featured: false
    },
  {
      id: 5,
      titre: "Hopital EPHD Koumassi",
      description: "Conception du site officielle de l'Etablissement public hospitalier départemental de Koumassi.",
      technologies: ["Laravel", "Boostrap", "HTML","MySql"],
      image: "aa.png",
      annee: "2026",
      featured: false
    },
  ];

  const allTags = [...new Set(projets.flatMap(p => p.technologies))].slice(0, 8);
  const filtered = activeFilter === 'Tous' ? projets : projets.filter(p => p.technologies.includes(activeFilter));

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Share+Tech+Mono&family=Rajdhani:wght@400;600;700&family=Bebas+Neue&display=swap');
        .line-clamp-3 { display: -webkit-box; -webkit-line-clamp: 3; -webkit-box-orient: vertical; overflow: hidden; }
      `}</style>

      <section id="projets" className="relative py-28 bg-black text-white overflow-hidden">
        <div className="absolute inset-0 opacity-[0.03] pointer-events-none"
          style={{ backgroundImage: 'linear-gradient(rgba(0,255,255,0.8) 1px, transparent 1px), linear-gradient(90deg, rgba(0,255,255,0.8) 1px, transparent 1px)', backgroundSize: '80px 80px' }} />
        
        <div className="relative z-10 max-w-6xl mx-auto px-6 lg:px-8">
          <SectionTitle />
          <FilterTabs tags={allTags} active={activeFilter} onChange={setActiveFilter} />

          <AnimatePresence mode="wait">
            <motion.div key={activeFilter} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filtered.map((p, i) => <ProjectCard key={p.id} projet={p} index={i} />)}
            </motion.div>
          </AnimatePresence>
        </div>
      </section>
    </>
  );
};

export default Projects;