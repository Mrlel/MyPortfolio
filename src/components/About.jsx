import { useEffect, useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { profilService } from '../services/profilService';

/* ── Animated section title ── */
const SectionTitle = ({ label, title }) => (
  <div className="text-center mb-16">
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="inline-flex items-center gap-2 mb-4"
    >
      <div className="h-px w-8 bg-cyan-400" />
      <span style={{ fontFamily: "'Share Tech Mono', monospace" }}
        className="text-xs text-cyan-400 tracking-widest uppercase">
        {label}
      </span>
      <div className="h-px w-8 bg-cyan-400" />
    </motion.div>
    <motion.h2
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: 0.1, duration: 0.6 }}
      style={{ fontFamily: "'Bebas Neue', sans-serif", letterSpacing: '0.05em' }}
      className="text-5xl md:text-6xl text-white"
    >
      {title.split(' ').map((word, i) => (
        <span key={i}>
          {i === 1
            ? <span className="text-gradient-about"> {word}</span>
            : (i === 0 ? word : ` ${word}`)
          }
        </span>
      ))}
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

/* ── Avatar with rotating ring ── */
const Avatar = ({ initials }) => (
  <div className="relative flex items-center justify-center w-64 h-64 mx-auto">
    {/* Outer rotating ring */}
    <motion.div
      animate={{ rotate: 360 }}
      transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
      className="absolute inset-0 rounded-full"
      style={{
        background: 'conic-gradient(from 0deg, transparent 70%, rgba(0,255,255,0.8) 100%)',
        padding: '2px',
      }}
    />
    {/* Inner rotating ring (opposite) */}
    <motion.div
      animate={{ rotate: -360 }}
      transition={{ duration: 14, repeat: Infinity, ease: 'linear' }}
      className="absolute inset-2 rounded-full"
      style={{
        background: 'conic-gradient(from 180deg, transparent 70%, rgba(168,85,247,0.6) 100%)',
        padding: '2px',
      }}
    />
    {/* Corner dashes */}
    {[0, 90, 180, 270].map((deg) => (
      <motion.div
        key={deg}
        animate={{ rotate: 360 }}
        transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
        className="absolute inset-0 rounded-full"
      >
        <div
          className="absolute w-3 h-0.5 bg-cyan-400"
          style={{
            top: '50%',
            left: '50%',
            transformOrigin: '-130px 0',
            transform: `rotate(${deg}deg)`,
            boxShadow: '0 0 6px rgba(0,255,255,0.8)',
          }}
        />
      </motion.div>
    ))}
    {/* Avatar circle */}
    <div
      className="relative z-10 w-52 h-52 rounded-full flex items-center justify-center"
      style={{
        background: 'linear-gradient(135deg, #0a1628 0%, #0d2137 50%, #0a1628 100%)',
        border: '1px solid rgba(0,255,255,0.3)',
        boxShadow: '0 0 40px rgba(0,255,255,0.15), inset 0 0 40px rgba(0,255,255,0.05)',
      }}
    >
      {/* Scanline overlay */}
      <div
        className="absolute inset-0 rounded-full opacity-20"
        style={{
          backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 3px, rgba(0,255,255,0.03) 3px, rgba(0,255,255,0.03) 4px)',
        }}
      />
      <span
        style={{
          fontFamily: "'Bebas Neue', sans-serif",
          fontSize: '4rem',
          letterSpacing: '0.1em',
          background: 'linear-gradient(135deg, #00ffff, #a855f7)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          textShadow: 'none',
          filter: 'drop-shadow(0 0 12px rgba(0,255,255,0.5))',
        }}
      >
        {initials}
      </span>
    </div>
    {/* Glow pulse */}
    <motion.div
      animate={{ scale: [1, 1.15, 1], opacity: [0.3, 0.1, 0.3] }}
      transition={{ duration: 3, repeat: Infinity }}
      className="absolute inset-0 rounded-full"
      style={{ background: 'radial-gradient(circle, rgba(0,255,255,0.2) 0%, transparent 70%)' }}
    />
  </div>
);

/* ── Info row ── */
const InfoRow = ({ icon, label, value, href, delay }) => (
  <motion.div
    initial={{ opacity: 0, x: -20 }}
    whileInView={{ opacity: 1, x: 0 }}
    viewport={{ once: true }}
    transition={{ delay }}
    className="group flex items-start gap-4 p-3 rounded border border-transparent hover:border-cyan-500/20 hover:bg-cyan-500/5 transition-all duration-300"
  >
    <div
      className="flex-shrink-0 w-8 h-8 rounded flex items-center justify-center mt-0.5"
      style={{ border: '1px solid rgba(0,255,255,0.3)', boxShadow: '0 0 8px rgba(0,255,255,0.1)' }}
    >
      <span className="text-cyan-400 text-sm">{icon}</span>
    </div>
    <div>
      <div style={{ fontFamily: "'Share Tech Mono', monospace" }}
        className="text-xs text-gray-500 tracking-widest uppercase mb-1">
        {label}
      </div>
      {href ? (
        <a href={href}
          target={href.startsWith('http') ? '_blank' : undefined}
          rel="noopener noreferrer"
          style={{ fontFamily: "'Rajdhani', sans-serif" }}
          className="text-cyan-400 hover:text-cyan-300 transition-colors font-semibold tracking-wide">
          {value}
        </a>
      ) : (
        <span style={{ fontFamily: "'Rajdhani', sans-serif" }}
          className="text-gray-300 font-semibold tracking-wide">
          {value}
        </span>
      )}
    </div>
  </motion.div>
);

/* ══════════════════════════════════ ABOUT ══════════════════════════════════ */
const About = () => {
  const [profil, setProfil] = useState(null);

  useEffect(() => {
    (async () => {
      try {
        const response = await profilService.getProfil();
        setProfil(response.data);
      } catch (e) {
        console.error(e);
      }
    })();
  }, []);

  const infoItems = profil ? [
    profil.email    && { icon: '✉', label: 'Email',     value: profil.email,    href: `mailto:${profil.email}` },
    profil.telephone && { icon: '☎', label: 'Téléphone', value: profil.telephone },
    profil.site_web  && { icon: '🌐', label: 'Site web',  value: profil.site_web, href: profil.site_web },
    profil.localisation && { icon: '◎', label: 'Localisation', value: profil.localisation },
  ].filter(Boolean) : [];

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Share+Tech+Mono&family=Rajdhani:wght@400;600;700&family=Bebas+Neue&display=swap');
        .text-gradient-about {
          background: linear-gradient(135deg, #00ffff, #a855f7);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }
      `}</style>

      <section id="a-propos" className="relative py-28 bg-black text-white overflow-hidden">

        {/* Background grid (subtle) */}
        <div className="absolute inset-0 opacity-5 pointer-events-none"
          style={{
            backgroundImage: 'linear-gradient(rgba(0,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(0,255,255,0.5) 1px, transparent 1px)',
            backgroundSize: '80px 80px',
          }}
        />
        {/* Top border glow */}
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-cyan-500/40 to-transparent" />
        {/* Bottom border glow */}
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-purple-500/40 to-transparent" />

        <div className="relative z-10 max-w-6xl mx-auto px-6 lg:px-8">

          <SectionTitle label="Qui suis-je ?" title="À propos de moi" />

          {!profil ? (
            /* ── Skeleton ── */
            <div className="grid md:grid-cols-2 gap-16 items-center">
              <div className="space-y-4">
                {[100, 90, 80, 70].map((w, i) => (
                  <motion.div key={i}
                    animate={{ opacity: [0.3, 0.6, 0.3] }}
                    transition={{ repeat: Infinity, duration: 1.5, delay: i * 0.15 }}
                    className="h-4 rounded bg-gray-800"
                    style={{ width: `${w}%` }}
                  />
                ))}
              </div>
              <div className="flex justify-center">
                <motion.div
                  animate={{ opacity: [0.3, 0.6, 0.3] }}
                  transition={{ repeat: Infinity, duration: 1.5 }}
                  className="w-64 h-64 rounded-full bg-gray-800"
                />
              </div>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 gap-16 items-center">

              {/* ── Left: text + info ── */}
              <div>
                {/* Bio card */}
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6 }}
                  className="relative p-6 rounded mb-8"
                  style={{
                    background: 'linear-gradient(135deg, rgba(0,255,255,0.03) 0%, rgba(168,85,247,0.03) 100%)',
                    border: '1px solid rgba(0,255,255,0.15)',
                    boxShadow: '0 0 30px rgba(0,255,255,0.05)',
                  }}
                >
                  {/* Corner accent */}
                  <div className="absolute top-0 left-0 w-6 h-6 border-t border-l border-cyan-400/60 rounded-tl" />
                  <div className="absolute bottom-0 right-0 w-6 h-6 border-b border-r border-purple-500/60 rounded-br" />

                  <div style={{ fontFamily: "'Share Tech Mono', monospace" }}
                    className="text-xs text-cyan-500/50 tracking-widest mb-3 uppercase">
                    // biographie
                  </div>
                  <p style={{ fontFamily: "'Rajdhani', sans-serif" }}
                    className="text-gray-300 text-lg leading-relaxed font-light">
                    {profil.biographie}
                  </p>
                </motion.div>

                {/* Info rows */}
                <div className="space-y-1">
                  {infoItems.map((item, i) => (
                    <InfoRow key={i} {...item} delay={0.2 + i * 0.1} />
                  ))}
                </div>

                {/* Tags */}
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.6 }}
                  className="flex flex-wrap gap-2 mt-6"
                >
                  {['Passionné', 'Créatif', 'Full-Stack', 'Open Source'].map((tag) => (
                    <span
                      key={tag}
                      style={{ fontFamily: "'Share Tech Mono', monospace" }}
                      className="px-3 py-1 text-xs text-cyan-400 tracking-widest uppercase rounded"
                      style2={{
                        border: '1px solid rgba(0,255,255,0.3)',
                        background: 'rgba(0,255,255,0.05)',
                      }}
                    >
                      #{tag}
                    </span>
                  ))}
                </motion.div>
              </div>

              {/* ── Right: Avatar ── */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              >
                <Avatar initials={`${profil.prenom[0]}${profil.nom[0]}`} />

                {/* Name below avatar */}
                <motion.div
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.4 }}
                  className="text-center mt-6"
                >
                  <div style={{ fontFamily: "'Bebas Neue', sans-serif", letterSpacing: '0.1em' }}
                    className="text-2xl text-white">
                    {profil.prenom} <span className="text-gradient-about">{profil.nom}</span>
                  </div>
                  <div style={{ fontFamily: "'Share Tech Mono', monospace" }}
                    className="text-xs text-gray-500 tracking-widest mt-1 uppercase">
                    {profil.titre_professionnel}
                  </div>
                </motion.div>
              </motion.div>

            </div>
          )}
        </div>
      </section>
    </>
  );
};

export default About;