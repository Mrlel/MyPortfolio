import { useEffect, useState, useRef } from 'react';
import { motion, useInView, animate } from 'framer-motion';

/* ── Animated counter ── */
const Counter = ({ value, inView }) => {
  const [display, setDisplay] = useState(0);
  useEffect(() => {
    if (!inView) return;
    const controls = animate(0, value, {
      duration: 1.2,
      ease: 'easeOut',
      onUpdate: (v) => setDisplay(Math.round(v)),
    });
    return () => controls.stop();
  }, [inView, value]);
  return <span>{display}</span>;
};

/* ── Skill bar ── */
const SkillBar = ({ skill, index, inView }) => {
  const level = skill.niveau ?? 0;

  const color =
    level >= 80 ? { bar: '#00ffff', glow: 'rgba(0,255,255,0.6)', dim: 'rgba(0,255,255,0.15)' }
    : level >= 60 ? { bar: '#a855f7', glow: 'rgba(168,85,247,0.6)', dim: 'rgba(168,85,247,0.15)' }
    : { bar: '#3b82f6', glow: 'rgba(59,130,246,0.6)', dim: 'rgba(59,130,246,0.15)' };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: index * 0.08, duration: 0.5 }}
      className="group relative p-4 rounded"
      style={{
        background: 'rgba(255,255,255,0.02)',
        border: '1px solid rgba(255,255,255,0.06)',
      }}
      whileHover={{
        borderColor: color.dim,
        backgroundColor: color.dim,
      }}
    >
      <div className="absolute top-0 left-0 w-4 h-4 border-t border-l opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{ borderColor: color.bar }} />
      <div className="absolute bottom-0 right-0 w-4 h-4 border-b border-r opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{ borderColor: color.bar }} />

      <div className="flex justify-between items-center mb-3">
        <div className="flex items-center gap-2">
          <motion.div
            animate={inView ? { scale: [0, 1.3, 1] } : {}}
            transition={{ delay: index * 0.08 + 0.3 }}
            className="w-1.5 h-1.5 rounded-full"
            style={{ backgroundColor: color.bar, boxShadow: `0 0 6px ${color.glow}` }}
          />
          <span style={{ fontFamily: "'Rajdhani', sans-serif", letterSpacing: '0.05em' }}
            className="text-sm font-semibold text-white uppercase tracking-wide">
            {skill.nom}
          </span>
        </div>
        <span style={{ fontFamily: "'Share Tech Mono', monospace", color: color.bar, textShadow: `0 0 8px ${color.glow}` }}
          className="text-xs font-bold">
          <Counter value={level} inView={inView} />%
        </span>
      </div>

      <div className="relative h-1.5 rounded-full overflow-hidden"
        style={{ background: 'rgba(255,255,255,0.06)' }}>
        <motion.div
          className="absolute inset-y-0 left-0 rounded-full"
          initial={{ width: 0 }}
          animate={inView ? { width: `${level}%` } : { width: 0 }}
          transition={{ delay: index * 0.08 + 0.2, duration: 1, ease: [0.22, 1, 0.36, 1] }}
          style={{
            background: `linear-gradient(90deg, ${color.bar}aa, ${color.bar})`,
            boxShadow: `0 0 10px ${color.glow}`,
          }}
        />
      </div>

      <div className="mt-2 flex justify-end">
        <span style={{ fontFamily: "'Share Tech Mono', monospace", color: `${color.bar}99` }}
          className="text-xs tracking-widest">
          {level >= 80 ? 'EXPERT' : level >= 60 ? 'AVANCÉ' : level >= 40 ? 'INTERMÉDIAIRE' : 'DÉBUTANT'}
        </span>
      </div>
    </motion.div>
  );
};

/* ── Category block ── */
const CategoryBlock = ({ categorie, skills, catIndex }) => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  const icons = {
    'Frontend': '◈',
    'Backend': '⬡',
    'Base de données': '◉',
    'DevOps': '⟳',
    'Outils': '⚙',
  };
  const icon = icons[categorie] || '◆';

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: catIndex * 0.15, duration: 0.6 }}
      className="relative"
    >
      <div className="flex items-center gap-4 mb-6">
        <div className="flex items-center gap-3">
          <motion.div
            animate={inView ? { rotate: [0, 360] } : {}}
            transition={{ delay: catIndex * 0.15 + 0.2, duration: 0.6 }}
            style={{ fontFamily: "'Share Tech Mono', monospace", color: '#00ffff',
              textShadow: '0 0 10px rgba(0,255,255,0.8)', fontSize: '1.1rem' }}
          >
            {icon}
          </motion.div>
          <h3 style={{ fontFamily: "'Bebas Neue', sans-serif", letterSpacing: '0.1em' }}
            className="text-2xl text-white tracking-widest uppercase">
            {categorie}
          </h3>
        </div>
        <div className="flex-1 h-px bg-gradient-to-r from-cyan-500/30 to-transparent" />
      </div>

      <div className="grid md:grid-cols-2 gap-3">
        {skills.map((skill, i) => (
          <SkillBar key={i} skill={skill} index={i} inView={inView} />
        ))}
      </div>
    </motion.div>
  );
};

/* ── Section title ── */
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
        Stack technique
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
      }}>
        Compétences
      </span>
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

/* ══════════════════════════════════ SKILLS ══════════════════════════════════ */
const Skills = () => {
  const [competences] = useState({
    'Frontend': [
      { nom: 'HTML5 / CSS3', niveau: 90 },
      { nom: 'JavaScript (ES6+)', niveau: 80 },
      { nom: 'React.js', niveau: 70 },
      { nom: 'Tailwind CSS', niveau: 85 },
      { nom: 'Bootstrap', niveau: 90 },
      { nom: 'Vite', niveau: 75 }
    ],

    'Backend': [
      { nom: 'PHP', niveau: 85 },
      { nom: 'Laravel', niveau: 88 },
      { nom: 'Django', niveau: 75 },
      { nom: 'REST API', niveau: 80 }
    ],

    'Base de données': [
      { nom: 'MySQL', niveau: 85 },
      { nom: 'SQLite', niveau: 70 }
    ],

    'Outils & Environnement': [
      { nom: 'Git / GitHub', niveau: 80 },
      { nom: 'VS Code', niveau: 90 },
      { nom: 'Postman', niveau: 78 },
      { nom: 'Ngrok', niveau: 70 }
    ],

    'Déploiement': [
      { nom: 'Hébergement web (cPanel)', niveau: 75 },
      { nom: 'Netlify / Vercel', niveau: 70 },
      { nom: 'GitHub Actions (CI/CD)', niveau: 60 }
    ],

    'Soft Skills': [
      { nom: 'Autonomie', niveau: 90 },
      { nom: 'Résolution de problèmes', niveau: 85 },
      { nom: 'Adaptabilité', niveau: 88 },
      { nom: 'Communication', niveau: 75 }
    ]
  });

  const totalSkills = Object.values(competences).flat().length;
  const avgLevel = Math.round(Object.values(competences).flat().reduce((s, sk) => s + (sk.niveau ?? 0), 0) / totalSkills);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Share+Tech+Mono&family=Rajdhani:wght@400;600;700&family=Bebas+Neue&display=swap');
      `}</style>

      <section id="competences" className="relative py-28 bg-black text-white overflow-hidden">
        {/* Background effects */}
        <div className="absolute inset-0 opacity-[0.04] pointer-events-none"
          style={{
            backgroundImage: 'linear-gradient(rgba(0,255,255,0.8) 1px, transparent 1px), linear-gradient(90deg, rgba(0,255,255,0.8) 1px, transparent 1px)',
            backgroundSize: '60px 60px',
          }}
        />
        <div className="absolute top-1/4 -left-32 w-64 h-64 rounded-full pointer-events-none"
          style={{ background: 'radial-gradient(circle, rgba(0,255,255,0.06) 0%, transparent 70%)' }} />

        <div className="relative z-10 max-w-6xl mx-auto px-6 lg:px-8">
          <SectionTitle />

          {/* Stats bar */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="flex flex-wrap justify-center gap-8 mb-16"
          >
            {[
              { label: 'Catégories', value: Object.keys(competences).length },
              { label: 'Technologies', value: totalSkills },
              { label: 'Niveau moyen', value: `${avgLevel}%` },
            ].map((stat, i) => (
              <div key={i} className="text-center relative px-8">
                {i > 0 && <div className="absolute left-0 top-1/2 -translate-y-1/2 h-8 w-px bg-cyan-500/20" />}
                <div style={{ fontFamily: "'Bebas Neue', sans-serif", textShadow: '0 0 20px rgba(0,255,255,0.4)' }}
                  className="text-3xl text-cyan-400">
                  {stat.value}
                </div>
                <div style={{ fontFamily: "'Share Tech Mono', monospace" }}
                  className="text-xs text-gray-500 tracking-widest uppercase mt-1">
                  {stat.label}
                </div>
              </div>
            ))}
          </motion.div>

          {/* Categories Grid */}
          <div className="space-y-16">
            {Object.entries(competences).map(([categorie, skills], i) => (
              <CategoryBlock key={categorie} categorie={categorie} skills={skills} catIndex={i} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default Skills;