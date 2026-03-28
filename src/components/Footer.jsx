import { motion } from 'framer-motion';

const navLinks = [
  { label: 'Accueil',      href: '#accueil' },
  { label: 'À propos',     href: '#a-propos' },
  { label: 'Compétences',  href: '#competences' },
  { label: 'Projets',      href: '#projets' },
  { label: 'Parcours',     href: '#parcours' },
  { label: 'Contact',      href: '#contact' },
];

const socials = [
  {
    label: 'GitHub',
    href: '#',
    icon: (
      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
        <path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61-.546-1.385-1.335-1.755-1.335-1.755-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 21.795 24 17.295 24 12c0-6.63-5.37-12-12-12"/>
      </svg>
    ),
  },
  {
    label: 'LinkedIn',
    href: '#',
    icon: (
      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
      </svg>
    ),
  },
  {
    label: 'Twitter / X',
    href: '#',
    icon: (
      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
      </svg>
    ),
  },
];

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Share+Tech+Mono&family=Rajdhani:wght@400;600;700&family=Bebas+Neue&display=swap');
        .footer-link {
          font-family: 'Rajdhani', sans-serif;
          font-weight: 600;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          font-size: 0.75rem;
          color: rgba(156,163,175,1);
          transition: color 0.2s;
          position: relative;
        }
        .footer-link::after {
          content: '';
          position: absolute;
          bottom: -2px; left: 0;
          width: 0; height: 1px;
          background: linear-gradient(90deg, #00ffff, #a855f7);
          transition: width 0.3s ease;
        }
        .footer-link:hover { color: #00ffff; }
        .footer-link:hover::after { width: 100%; }
        .social-btn {
          display: flex; align-items: center; justify-content: center;
          width: 36px; height: 36px; border-radius: 4px;
          border: 1px solid rgba(255,255,255,0.08);
          color: rgba(156,163,175,1);
          background: rgba(255,255,255,0.02);
          transition: all 0.25s;
        }
        .social-btn:hover {
          border-color: rgba(0,255,255,0.4);
          color: #00ffff;
          background: rgba(0,255,255,0.06);
          box-shadow: 0 0 12px rgba(0,255,255,0.15);
        }
      `}</style>

      <footer className="relative bg-black text-white overflow-hidden">

        {/* Top glow border */}
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-cyan-500/50 to-transparent" />

        {/* Background grid */}
        <div className="absolute inset-0 opacity-[0.025] pointer-events-none"
          style={{
            backgroundImage: 'linear-gradient(rgba(0,255,255,1) 1px, transparent 1px), linear-gradient(90deg, rgba(0,255,255,1) 1px, transparent 1px)',
            backgroundSize: '60px 60px',
          }}
        />
        {/* Glow blob */}
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-96 h-32 pointer-events-none"
          style={{ background: 'radial-gradient(ellipse at bottom, rgba(0,255,255,0.04) 0%, transparent 70%)' }} />

        <div className="relative z-10 max-w-6xl mx-auto px-6 lg:px-8 pt-12 pb-8">

          {/* ── Top row ── */}
          <div className="flex flex-col md:flex-row justify-between items-start gap-10 mb-10">

            {/* Brand */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="flex-shrink-0"
            >
              <div className="flex items-center gap-2 mb-3">
                <span style={{ fontFamily: "'Share Tech Mono', monospace" }}
                  className="text-cyan-400/40 text-lg">{'<'}</span>
                <span style={{ fontFamily: "'Share Tech Mono', monospace" }}
                  className="text-white font-bold tracking-widest text-lg">PORT</span>
                <span style={{ fontFamily: "'Share Tech Mono', monospace",
                  color: '#00ffff', textShadow: '0 0 10px rgba(0,255,255,0.5)' }}
                  className="font-bold tracking-widest text-lg">FOLIO</span>
                <span style={{ fontFamily: "'Share Tech Mono', monospace" }}
                  className="text-cyan-400/40 text-lg">{'/>'}</span>
              </div>
              <p style={{ fontFamily: "'Rajdhani', sans-serif" }}
                className="text-gray-500 text-sm max-w-xs leading-relaxed">
                Développeur Full-Stack passionné par la création d'expériences numériques modernes.
              </p>

              {/* Status */}
              <div className="flex items-center gap-2 mt-4">
                <motion.div
                  animate={{ opacity: [1, 0.3, 1] }}
                  transition={{ repeat: Infinity, duration: 2 }}
                  className="w-1.5 h-1.5 rounded-full bg-green-400"
                  style={{ boxShadow: '0 0 6px rgba(74,222,128,0.8)' }}
                />
                <span style={{ fontFamily: "'Share Tech Mono', monospace" }}
                  className="text-xs text-green-400/60 tracking-widest">
                  DISPONIBLE
                </span>
              </div>
            </motion.div>

            {/* Nav links */}
            <motion.nav
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1, duration: 0.5 }}
            >
              <div style={{ fontFamily: "'Share Tech Mono', monospace" }}
                className="text-xs text-gray-600 tracking-widest uppercase mb-4">
                Navigation
              </div>
              <ul className="grid grid-cols-2 gap-x-10 gap-y-2.5">
                {navLinks.map((link, i) => (
                  <li key={i}>
                    <a href={link.href} className="footer-link">
                      <span style={{ color: 'rgba(0,255,255,0.3)', fontFamily: "'Share Tech Mono', monospace",
                        fontSize: '0.65rem', marginRight: '6px' }}>
                        {String(i + 1).padStart(2, '0')}.
                      </span>
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </motion.nav>

            {/* Socials */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2, duration: 0.5 }}
            >
              <div style={{ fontFamily: "'Share Tech Mono', monospace" }}
                className="text-xs text-gray-600 tracking-widest uppercase mb-4">
                Réseaux
              </div>
              <div className="flex gap-2">
                {socials.map((s, i) => (
                  <motion.a
                    key={i}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.label}
                    className="social-btn"
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.92 }}
                  >
                    {s.icon}
                  </motion.a>
                ))}
              </div>
            </motion.div>
          </div>

          {/* ── Divider ── */}
          <div className="h-px bg-gradient-to-r from-transparent via-white/10 to-transparent mb-6" />

          {/* ── Bottom row ── */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center justify-between gap-4"
          >
            {/* Copyright */}
            <p style={{ fontFamily: "'Share Tech Mono', monospace" }}
              className="text-xs text-gray-600 tracking-widest">
              © {year}{' '}
              <span style={{ color: 'rgba(0,255,255,0.5)' }}>PORTFOLIO</span>
              {' '}— TOUS DROITS RÉSERVÉS
            </p>

            {/* Made with */}
            <div className="flex items-center gap-2">
              <span style={{ fontFamily: "'Share Tech Mono', monospace" }}
                className="text-xs text-gray-700 tracking-widest">
                BUILT WITH
              </span>
              {['React', 'Tailwind', 'Framer'].map((tech, i) => (
                <span
                  key={i}
                  style={{
                    fontFamily: "'Share Tech Mono', monospace",
                    fontSize: '0.65rem',
                    border: '1px solid rgba(0,255,255,0.15)',
                    background: 'rgba(0,255,255,0.04)',
                    color: 'rgba(0,255,255,0.4)',
                    padding: '2px 8px',
                    borderRadius: '2px',
                    letterSpacing: '0.1em',
                  }}
                >
                  {tech}
                </span>
              ))}
            </div>

            {/* Back to top */}
            <motion.a
              href="#accueil"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center gap-2 group"
              style={{ fontFamily: "'Share Tech Mono', monospace" }}
            >
              <span className="text-xs text-gray-600 group-hover:text-cyan-400 tracking-widest transition-colors">
                HAUT DE PAGE
              </span>
              <div
                className="w-6 h-6 rounded flex items-center justify-center group-hover:border-cyan-400/50 transition-colors"
                style={{ border: '1px solid rgba(255,255,255,0.1)' }}
              >
                <motion.span
                  animate={{ y: [0, -2, 0] }}
                  transition={{ repeat: Infinity, duration: 1.5 }}
                  className="text-gray-600 group-hover:text-cyan-400 transition-colors text-xs"
                >
                  ↑
                </motion.span>
              </div>
            </motion.a>
          </motion.div>

        </div>
      </footer>
    </>
  );
};

export default Footer;