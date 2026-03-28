import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';

const navLinks = [
  { label: 'Accueil', href: '#accueil' },
  { label: 'À propos', href: '#a-propos' },
  { label: 'Compétences', href: '#competences' },
  { label: 'Projets', href: '#projets' },
  { label: 'Parcours', href: '#parcours' },
  { label: 'Contact', href: '#contact' },
];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeLink, setActiveLink] = useState('');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Share+Tech+Mono&family=Rajdhani:wght@400;600;700&display=swap');

        .nav-logo {
          font-family: 'Share Tech Mono', monospace;
        }
        .nav-link {
          font-family: 'Rajdhani', sans-serif;
          font-weight: 600;
          letter-spacing: 0.1em;
        }
        .glow-cyan {
          text-shadow: 0 0 10px rgba(0, 255, 255, 0.7), 0 0 20px rgba(0, 255, 255, 0.4);
        }
        .nav-underline {
          position: relative;
        }
        .nav-underline::after {
          content: '';
          position: absolute;
          bottom: -4px;
          left: 0;
          width: 0;
          height: 1px;
          background: linear-gradient(90deg, #00ffff, #a855f7);
          transition: width 0.3s ease;
          box-shadow: 0 0 6px rgba(0, 255, 255, 0.8);
        }
        .nav-underline:hover::after,
        .nav-underline.active::after {
          width: 100%;
        }
        .border-glow-cyan {
          box-shadow: 0 0 15px rgba(0, 255, 255, 0.15), inset 0 0 15px rgba(0, 255, 255, 0.03);
        }
        .scanline {
          background: repeating-linear-gradient(
            0deg,
            transparent,
            transparent 2px,
            rgba(0, 255, 255, 0.01) 2px,
            rgba(0, 255, 255, 0.01) 4px
          );
        }
        .mobile-link {
          font-family: 'Rajdhani', sans-serif;
          font-weight: 600;
          letter-spacing: 0.12em;
          border-left: 2px solid transparent;
          transition: all 0.2s ease;
        }
        .mobile-link:hover {
          border-left-color: #00ffff;
          color: #00ffff;
          background: rgba(0, 255, 255, 0.05);
          text-shadow: 0 0 8px rgba(0, 255, 255, 0.5);
        }
        .hamburger-line {
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
          transform-origin: center;
        }
      `}</style>

      <motion.nav
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed w-full z-50 transition-all duration-500 ${
          scrolled
            ? 'bg-black/80 backdrop-blur-xl border-b border-cyan-500/20 border-glow-cyan scanline'
            : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">

            {/* Logo */}
            <Link to="/" className="nav-logo group flex items-center gap-2">
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="flex items-center gap-2"
              >
                {/* Glitch bracket */}
                <span className="text-cyan-400/50 text-lg">{'<'}</span>
                <span className="text-white text-lg font-bold tracking-widest group-hover:glow-cyan transition-all duration-300">
                  PORT
                </span>
                <span className="text-cyan-400 text-lg font-bold tracking-widest glow-cyan">
                  FOLIO
                </span>
                <span className="text-cyan-400/50 text-lg">{'/>'}</span>
              </motion.div>

              {/* Animated dot */}
              <motion.div
                animate={{ opacity: [1, 0, 1] }}
                transition={{ repeat: Infinity, duration: 1.5 }}
                className="w-1.5 h-1.5 rounded-full bg-cyan-400"
                style={{ boxShadow: '0 0 6px rgba(0,255,255,0.8)' }}
              />
            </Link>

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center space-x-8">
              {navLinks.map((link, i) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 * i + 0.3 }}
                  onClick={() => setActiveLink(link.href)}
                  className={`nav-link nav-underline text-sm text-gray-300 hover:text-cyan-400 transition-colors duration-200 uppercase tracking-widest ${
                    activeLink === link.href ? 'text-cyan-400 active' : ''
                  }`}
                >
                  <span className="text-cyan-500/50 text-xs mr-1 font-mono">
                    {String(i + 1).padStart(2, '0')}.
                  </span>
                  {link.label}
                </motion.a>
              ))}

              {/* CTA Button */}
              <motion.a
                href="#contact"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.8 }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.97 }}
                className="nav-link relative px-5 py-1.5 text-sm text-cyan-400 border border-cyan-500/60 rounded uppercase tracking-widest overflow-hidden group"
                style={{ boxShadow: '0 0 12px rgba(0,255,255,0.15)' }}
              >
                <span className="relative z-10 transition-colors duration-300 group-hover:text-black">
                  Hire me
                </span>
                <span className="absolute inset-0 bg-cyan-400 transform scale-x-0 origin-left transition-transform duration-300 group-hover:scale-x-100" />
              </motion.a>
            </div>

            {/* Mobile Menu Button */}
            <motion.button
              whileTap={{ scale: 0.9 }}
              onClick={() => setIsOpen(!isOpen)}
              className="md:hidden relative w-10 h-10 flex flex-col items-center justify-center gap-1.5 p-2 rounded border border-cyan-500/30 hover:border-cyan-500/60 transition-colors"
              aria-label="Toggle menu"
            >
              <span
                className={`hamburger-line w-5 h-0.5 bg-cyan-400 ${
                  isOpen ? 'rotate-45 translate-y-2' : ''
                }`}
              />
              <span
                className={`hamburger-line w-5 h-0.5 bg-cyan-400 ${
                  isOpen ? 'opacity-0 scale-x-0' : ''
                }`}
              />
              <span
                className={`hamburger-line w-5 h-0.5 bg-cyan-400 ${
                  isOpen ? '-rotate-45 -translate-y-2' : ''
                }`}
              />
            </motion.button>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3, ease: 'easeInOut' }}
              className="md:hidden bg-black/95 backdrop-blur-xl border-b border-cyan-500/20 overflow-hidden"
            >
              {/* Top line decoration */}
              <div className="h-px bg-gradient-to-r from-transparent via-cyan-500/50 to-transparent" />

              <div className="px-6 py-4 space-y-1">
                {navLinks.map((link, i) => (
                  <motion.a
                    key={link.href}
                    href={link.href}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.06 }}
                    onClick={() => { setIsOpen(false); setActiveLink(link.href); }}
                    className="mobile-link flex items-center gap-3 px-4 py-2.5 text-sm text-gray-400 uppercase rounded-r"
                  >
                    <span className="text-cyan-500/50 font-mono text-xs w-5">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <span className="tracking-widest">{link.label}</span>
                    <span className="ml-auto text-cyan-500/30 text-xs">→</span>
                  </motion.a>
                ))}

                {/* Divider */}
                <div className="h-px my-2 bg-gradient-to-r from-cyan-500/20 to-transparent" />

                <motion.a
                  href="#contact"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: navLinks.length * 0.06 }}
                  onClick={() => setIsOpen(false)}
                  className="flex items-center justify-center gap-2 mx-4 mt-2 py-2.5 text-sm text-cyan-400 border border-cyan-500/40 rounded tracking-widest uppercase hover:bg-cyan-400/10 transition-colors"
                >
                  Hire me
                </motion.a>
              </div>

              {/* Bottom line decoration */}
              <div className="h-px bg-gradient-to-r from-transparent via-purple-500/30 to-transparent" />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Bottom border glow line (always visible when scrolled) */}
        {scrolled && (
          <div className="h-px bg-gradient-to-r from-transparent via-cyan-500/40 to-transparent" />
        )}
      </motion.nav>
    </>
  );
};

export default Navbar;