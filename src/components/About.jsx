import { useState } from 'react';
import { motion } from 'framer-motion';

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

/* ── Avatar with Image ── */
const Avatar = ({ src, alt }) => (
  <div className="relative flex items-center justify-center w-64 h-64 mx-auto">
    {/* Anneaux rotatifs */}
    <motion.div
      animate={{ rotate: 360 }}
      transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
      className="absolute inset-0 rounded-full"
      style={{
        background: 'conic-gradient(from 0deg, transparent 70%, rgba(0,255,255,0.8) 100%)',
        padding: '2px',
      }}
    />
    <motion.div
      animate={{ rotate: -360 }}
      transition={{ duration: 14, repeat: Infinity, ease: 'linear' }}
      className="absolute inset-2 rounded-full"
      style={{
        background: 'conic-gradient(from 180deg, transparent 70%, rgba(168,85,247,0.6) 100%)',
        padding: '2px',
      }}
    />
    
    {/* Conteneur de l'image */}
    <div
      className="relative z-10 w-52 h-52 rounded-full flex items-center justify-center overflow-hidden"
      style={{
        background: '#0a1628',
        border: '1px solid rgba(0,255,255,0.3)',
        boxShadow: '0 0 40px rgba(0,255,255,0.15)',
      }}
    >
      {/* L'image Mrlel.png */}
      <img 
        src={src} 
        alt={alt}
        className="w-full h-full object-cover"
      />

      {/* Overlay Scanlines (pour le style Cyber) */}
      <div
        className="absolute inset-0 pointer-events-none opacity-20"
        style={{
          backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 3px, rgba(0,255,255,0.1) 3px, rgba(0,255,255,0.1) 4px)',
        }}
      />
    </div>

    {/* Pulsation lumineuse */}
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
  const [profil] = useState({
    prenom: "Dominique",
    nom: "Lela",
    email: "dominiklela456@gmail.com",
    telephone: "+225 01 02 32 33 26 / +225 05 85 98 61 00",
    localisation: "Abidjan, Koumassi aklomiabla ",
    titre_professionnel: "Développeur Fullstack & Creative Designer",
    biographie: "Spécialisé dans le développement d'applications web modernes et performantes. Mon approche combine une rigueur technique avec un sens aigu du design pour créer des interfaces utilisateur mémorables et intuitives."
  });

  const infoItems = [
    profil.email && { icon: '✉', label: 'Email', value: profil.email, href: `mailto:${profil.email}` },
    profil.telephone && { icon: '☎', label: 'Téléphone', value: profil.telephone },
    profil.localisation && { icon: '◎', label: 'Localisation', value: profil.localisation },
  ].filter(Boolean);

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
        <div className="absolute inset-0 opacity-5 pointer-events-none"
          style={{
            backgroundImage: 'linear-gradient(rgba(0,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(0,255,255,0.5) 1px, transparent 1px)',
            backgroundSize: '80px 80px',
          }}
        />
        
        <div className="relative z-10 max-w-6xl mx-auto px-6 lg:px-8">
          <SectionTitle label="Qui suis-je ?" title="À propos de moi" />

          <div className="grid md:grid-cols-2 gap-16 items-center">
            {/* ── Gauche: Bio + Info ── */}
            <div>
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="relative p-6 rounded mb-8"
                style={{
                  background: 'linear-gradient(135deg, rgba(0,255,255,0.03) 0%, rgba(168,85,247,0.03) 100%)',
                  border: '1px solid rgba(0,255,255,0.15)',
                }}
              >
                <div className="absolute top-0 left-0 w-6 h-6 border-t border-l border-cyan-400/60 rounded-tl" />
                <div className="absolute bottom-0 right-0 w-6 h-6 border-b border-r border-purple-500/60 rounded-br" />

                <p style={{ fontFamily: "'Rajdhani', sans-serif" }}
                  className="text-gray-300 text-lg leading-relaxed font-light">
                  {profil.biographie}
                </p>
              </motion.div>

              <div className="space-y-1">
                {infoItems.map((item, i) => (
                  <InfoRow key={i} {...item} delay={0.2 + i * 0.1} />
                ))}
              </div>
            </div>

            {/* ── Droite: Avatar Photo ── */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              {/* Utilisation de l'image Mrlel.png */}
              <Avatar src="/Mrlel.png" alt={`${profil.prenom} ${profil.nom}`} />

              <motion.div className="text-center mt-6">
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
        </div>
      </section>
    </>
  );
};

export default About;