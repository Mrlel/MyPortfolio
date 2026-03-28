import { useEffect, useState, useRef } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { projetService } from '../services/projetService';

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

  const technologies = projet.technologies
    ? (Array.isArray(projet.technologies) ? projet.technologies : projet.technologies.split(',').map(t => t.trim()))
    : [];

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
      {/* Corner brackets */}
      <div className="absolute top-0 left-0 w-5 h-5 border-t-2 border-l-2 border-cyan-400/0 group-hover:border-cyan-400/60 transition-all duration-300 z-20 rounded-tl" />
      <div className="absolute top-0 right-0 w-5 h-5 border-t-2 border-r-2 border-cyan-400/0 group-hover:border-cyan-400/60 transition-all duration-300 z-20 rounded-tr" />
      <div className="absolute bottom-0 left-0 w-5 h-5 border-b-2 border-l-2 border-purple-500/0 group-hover:border-purple-500/60 transition-all duration-300 z-20 rounded-bl" />
      <div className="absolute bottom-0 right-0 w-5 h-5 border-b-2 border-r-2 border-purple-500/0 group-hover:border-purple-500/60 transition-all duration-300 z-20 rounded-br" />

      {/* Image area */}
      <div className="relative h-48 overflow-hidden bg-gray-900">
        {projet.image ? (
          <>
            <img
              src={projet.image}
              alt={projet.titre}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              style={{ filter: 'brightness(0.7) saturate(0.8)' }}
            />
            {/* Overlay on hover */}
            <motion.div
              animate={{ opacity: hovered ? 1 : 0 }}
              transition={{ duration: 0.3 }}
              className="absolute inset-0"
              style={{ background: 'linear-gradient(135deg, rgba(0,255,255,0.15), rgba(168,85,247,0.15))' }}
            />
          </>
        ) : (
          /* Placeholder */
          <div className="w-full h-full flex items-center justify-center"
            style={{ background: 'linear-gradient(135deg, #0a1628, #0d1f3c)' }}>
            <div className="text-center">
              <motion.div
                animate={{ rotate: hovered ? 180 : 0 }}
                transition={{ duration: 0.6 }}
                style={{ fontFamily: "'Share Tech Mono', monospace", fontSize: '2.5rem',
                  color: 'rgba(0,255,255,0.2)' }}
              >
                {'</>'}
              </motion.div>
            </div>
          </div>
        )}

        {/* Scan line on hover */}
        <motion.div
          animate={{ y: hovered ? ['0%', '100%'] : '0%', opacity: hovered ? [0, 0.3, 0] : 0 }}
          transition={{ duration: 0.8, repeat: hovered ? Infinity : 0 }}
          className="absolute left-0 right-0 h-px pointer-events-none"
          style={{ background: 'linear-gradient(90deg, transparent, rgba(0,255,255,0.6), transparent)' }}
        />

        {/* Project number badge */}
        <div className="absolute top-3 left-3 z-10"
          style={{ fontFamily: "'Share Tech Mono', monospace" }}>
          <span className="text-xs text-cyan-400/60 tracking-widest">
            {String(index + 1).padStart(2, '0')}
          </span>
        </div>

        {/* Featured badge */}
        {projet.featured && (
          <div className="absolute top-3 right-3 z-10 px-2 py-0.5 rounded text-xs tracking-widest"
            style={{ fontFamily: "'Share Tech Mono', monospace", background: 'rgba(0,255,255,0.15)',
              border: '1px solid rgba(0,255,255,0.4)', color: '#00ffff' }}>
            FEATURED
          </div>
        )}
      </div>

      {/* Content */}
      <div className="flex flex-col flex-1 p-5">
        {/* Title */}
        <h3
          style={{ fontFamily: "'Rajdhani', sans-serif", letterSpacing: '0.05em' }}
          className="text-lg font-bold text-white mb-2 uppercase tracking-wide group-hover:text-cyan-400 transition-colors duration-300"
        >
          {projet.titre}
        </h3>

        {/* Description */}
        <p
          style={{ fontFamily: "'Rajdhani', sans-serif" }}
          className="text-gray-400 text-sm leading-relaxed mb-4 flex-1 line-clamp-3"
        >
          {projet.description}
        </p>

        {/* Tech tags */}
        {technologies.length > 0 && (
          <div className="flex flex-wrap gap-1.5 mb-4">
            {technologies.slice(0, 4).map((tech, i) => (
              <span
                key={i}
                style={{ fontFamily: "'Share Tech Mono', monospace",
                  background: 'rgba(168,85,247,0.08)',
                  border: '1px solid rgba(168,85,247,0.25)',
                  color: 'rgba(168,85,247,0.8)' }}
                className="px-2 py-0.5 text-xs rounded tracking-wider"
              >
                {tech}
              </span>
            ))}
            {technologies.length > 4 && (
              <span style={{ fontFamily: "'Share Tech Mono', monospace", color: 'rgba(255,255,255,0.3)' }}
                className="px-2 py-0.5 text-xs">
                +{technologies.length - 4}
              </span>
            )}
          </div>
        )}

        {/* Divider */}
        <div className="h-px mb-4 bg-gradient-to-r from-cyan-500/20 to-transparent" />

        {/* Links */}
        <div className="flex items-center gap-4">
          {projet.lien_demo && (
            <motion.a
              href={projet.lien_demo}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ x: 2 }}
              style={{ fontFamily: "'Rajdhani', sans-serif" }}
              className="flex items-center gap-1.5 text-sm font-semibold text-cyan-400 hover:text-cyan-300 tracking-wide uppercase transition-colors"
            >
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round"
                  d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
              </svg>
              Démo
            </motion.a>
          )}
          {projet.lien_github && (
            <motion.a
              href={projet.lien_github}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ x: 2 }}
              style={{ fontFamily: "'Rajdhani', sans-serif" }}
              className="flex items-center gap-1.5 text-sm font-semibold text-gray-400 hover:text-white tracking-wide uppercase transition-colors"
            >
              <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61-.546-1.385-1.335-1.755-1.335-1.755-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 21.795 24 17.295 24 12c0-6.63-5.37-12-12-12" />
              </svg>
              GitHub
            </motion.a>
          )}
          {/* Spacer */}
          <div className="flex-1" />
          {/* Hover arrow */}
          <motion.div
            animate={{ x: hovered ? 0 : -4, opacity: hovered ? 1 : 0 }}
            transition={{ duration: 0.2 }}
            className="text-cyan-400/60 text-xs"
            style={{ fontFamily: "'Share Tech Mono', monospace" }}
          >
            →
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
};

/* ══════════════════════════════════ PROJECTS ══════════════════════════════════ */
const Projects = () => {
  const [projets, setProjets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeFilter, setActiveFilter] = useState('Tous');

  useEffect(() => {
    (async () => {
      try {
        const response = await projetService.getAllProjets();
        setProjets(response.data);
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  // Extract unique tags from technologies
  const allTags = [...new Set(
    projets.flatMap(p =>
      p.technologies
        ? (Array.isArray(p.technologies) ? p.technologies : p.technologies.split(',').map(t => t.trim()))
        : []
    )
  )].slice(0, 8);

  const filtered = activeFilter === 'Tous'
    ? projets
    : projets.filter(p => {
        const techs = p.technologies
          ? (Array.isArray(p.technologies) ? p.technologies : p.technologies.split(',').map(t => t.trim()))
          : [];
        return techs.includes(activeFilter);
      });

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Share+Tech+Mono&family=Rajdhani:wght@400;600;700&family=Bebas+Neue&display=swap');
        .line-clamp-3 {
          display: -webkit-box;
          -webkit-line-clamp: 3;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
      `}</style>

      <section id="projets" className="relative py-28 bg-black text-white overflow-hidden">

        {/* Background */}
        <div className="absolute inset-0 opacity-[0.03] pointer-events-none"
          style={{
            backgroundImage: 'linear-gradient(rgba(0,255,255,0.8) 1px, transparent 1px), linear-gradient(90deg, rgba(0,255,255,0.8) 1px, transparent 1px)',
            backgroundSize: '80px 80px',
          }}
        />
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-cyan-500/40 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-purple-500/40 to-transparent" />
        {/* Glow blobs */}
        <div className="absolute top-0 right-0 w-96 h-96 pointer-events-none"
          style={{ background: 'radial-gradient(circle at top right, rgba(168,85,247,0.05) 0%, transparent 60%)' }} />
        <div className="absolute bottom-0 left-0 w-96 h-96 pointer-events-none"
          style={{ background: 'radial-gradient(circle at bottom left, rgba(0,255,255,0.05) 0%, transparent 60%)' }} />

        <div className="relative z-10 max-w-6xl mx-auto px-6 lg:px-8">
          <SectionTitle />

          {/* Filter tabs (only if tags exist) */}
          {allTags.length > 0 && (
            <FilterTabs tags={allTags} active={activeFilter} onChange={setActiveFilter} />
          )}

          {/* Loading skeleton */}
          {loading && (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {Array.from({ length: 6 }).map((_, i) => (
                <motion.div key={i}
                  animate={{ opacity: [0.2, 0.5, 0.2] }}
                  transition={{ repeat: Infinity, duration: 1.5, delay: i * 0.1 }}
                  className="rounded overflow-hidden border border-gray-800"
                >
                  <div className="h-48 bg-gray-900" />
                  <div className="p-5 space-y-3">
                    <div className="h-5 bg-gray-800 rounded w-3/4" />
                    <div className="h-4 bg-gray-800 rounded w-full" />
                    <div className="h-4 bg-gray-800 rounded w-5/6" />
                  </div>
                </motion.div>
              ))}
            </div>
          )}

          {/* Empty state */}
          {!loading && filtered.length === 0 && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}
              className="text-center py-20">
              <div style={{ fontFamily: "'Share Tech Mono', monospace" }}
                className="text-4xl text-cyan-500/20 mb-4">[ ]</div>
              <p style={{ fontFamily: "'Rajdhani', sans-serif" }}
                className="text-gray-500 tracking-wide">
                {activeFilter === 'Tous' ? 'Aucun projet à afficher.' : `Aucun projet avec "${activeFilter}".`}
              </p>
            </motion.div>
          )}

          {/* Grid */}
          {!loading && filtered.length > 0 && (
            <AnimatePresence mode="wait">
              <motion.div
                key={activeFilter}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
              >
                {filtered.map((projet, i) => (
                  <ProjectCard key={projet.id} projet={projet} index={i} />
                ))}
              </motion.div>
            </AnimatePresence>
          )}

          {/* Bottom counter */}
          {!loading && filtered.length > 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              className="text-center mt-12"
            >
              <span style={{ fontFamily: "'Share Tech Mono', monospace" }}
                className="text-xs text-gray-600 tracking-widest uppercase">
                {filtered.length} projet{filtered.length > 1 ? 's' : ''} affiché{filtered.length > 1 ? 's' : ''}
              </span>
            </motion.div>
          )}
        </div>
      </section>
    </>
  );
};

export default Projects;