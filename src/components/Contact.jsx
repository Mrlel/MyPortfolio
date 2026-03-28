import { useState, useRef } from 'react';
import { motion, AnimatePresence, useInView } from 'framer-motion';
import { contactService } from '../services/contactService';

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
        Entrer en contact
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
      Me{' '}
      <span style={{
        background: 'linear-gradient(135deg, #00ffff, #a855f7)',
        WebkitBackgroundClip: 'text',
        WebkitTextFillColor: 'transparent',
      }}>Contacter</span>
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

/* ── Futuristic Input ── */
const FuturisticField = ({ label, name, type = 'text', value, onChange, required, rows, placeholder }) => {
  const [focused, setFocused] = useState(false);
  const hasValue = value.length > 0;
  const Tag = rows ? 'textarea' : 'input';

  return (
    <div className="relative group">
      {/* Label */}
      <motion.label
        animate={{
          y: focused || hasValue ? -22 : 0,
          scale: focused || hasValue ? 0.75 : 1,
          color: focused ? '#00ffff' : hasValue ? 'rgba(156,163,175,1)' : 'rgba(107,114,128,1)',
        }}
        transition={{ duration: 0.2 }}
        style={{
          fontFamily: "'Share Tech Mono', monospace",
          transformOrigin: 'left center',
          position: 'absolute',
          left: '12px',
          top: rows ? '14px' : '50%',
          transform: rows ? 'none' : 'translateY(-50%)',
          pointerEvents: 'none',
          letterSpacing: '0.1em',
          fontSize: '0.75rem',
          textTransform: 'uppercase',
          zIndex: 10,
        }}
      >
        {label}
        {required && <span style={{ color: '#00ffff' }}> *</span>}
      </motion.label>

      {/* Input */}
      <Tag
        name={name}
        type={type}
        value={value}
        onChange={onChange}
        required={required}
        rows={rows}
        placeholder={focused ? placeholder : ''}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        className="w-full bg-transparent text-white text-sm resize-none outline-none"
        style={{
          fontFamily: "'Rajdhani', sans-serif",
          fontWeight: 600,
          letterSpacing: '0.03em',
          padding: rows ? '28px 12px 12px' : '20px 12px 8px',
          borderBottom: `1px solid ${focused ? 'rgba(0,255,255,0.6)' : 'rgba(255,255,255,0.1)'}`,
          transition: 'border-color 0.3s',
          minHeight: rows ? `${rows * 28}px` : undefined,
        }}
      />

      {/* Animated underline */}
      <motion.div
        animate={{ scaleX: focused ? 1 : 0 }}
        transition={{ duration: 0.3 }}
        className="absolute bottom-0 left-0 right-0 h-px origin-left"
        style={{
          background: 'linear-gradient(90deg, #00ffff, #a855f7)',
          boxShadow: '0 0 8px rgba(0,255,255,0.6)',
        }}
      />

      {/* Glow dot at end of underline */}
      <motion.div
        animate={{ opacity: focused ? 1 : 0, x: focused ? 0 : -10 }}
        transition={{ duration: 0.3 }}
        className="absolute bottom-0 right-0 w-1.5 h-1.5 rounded-full -translate-y-px"
        style={{ background: '#a855f7', boxShadow: '0 0 6px rgba(168,85,247,0.8)' }}
      />
    </div>
  );
};

/* ── Status message ── */
const StatusMessage = ({ status }) => (
  <AnimatePresence>
    {status.message && (
      <motion.div
        initial={{ opacity: 0, y: -10, height: 0 }}
        animate={{ opacity: 1, y: 0, height: 'auto' }}
        exit={{ opacity: 0, y: -10, height: 0 }}
        transition={{ duration: 0.4 }}
        className="overflow-hidden"
      >
        <div
          className="flex items-center gap-3 p-4 rounded mb-6"
          style={{
            background: status.type === 'success'
              ? 'rgba(0,255,100,0.06)' : 'rgba(255,50,50,0.06)',
            border: `1px solid ${status.type === 'success' ? 'rgba(0,255,100,0.3)' : 'rgba(255,50,50,0.3)'}`,
          }}
        >
          {/* Icon */}
          <div
            className="flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center text-xs"
            style={{
              background: status.type === 'success' ? 'rgba(0,255,100,0.15)' : 'rgba(255,50,50,0.15)',
              border: `1px solid ${status.type === 'success' ? 'rgba(0,255,100,0.4)' : 'rgba(255,50,50,0.4)'}`,
            }}
          >
            {status.type === 'success' ? (
              <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }} style={{ color: '#00ff64' }}>✓</motion.span>
            ) : (
              <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }} style={{ color: '#ff3232' }}>✕</motion.span>
            )}
          </div>
          <span
            style={{ fontFamily: "'Rajdhani', sans-serif", letterSpacing: '0.05em',
              color: status.type === 'success' ? '#00ff64' : '#ff6464' }}
            className="text-sm font-semibold tracking-wide"
          >
            {status.message}
          </span>
        </div>
      </motion.div>
    )}
  </AnimatePresence>
);

/* ── Submit button ── */
const SubmitButton = ({ loading, success }) => (
  <motion.button
    type="submit"
    disabled={loading || success}
    whileHover={!loading && !success ? { scale: 1.01 } : {}}
    whileTap={!loading && !success ? { scale: 0.98 } : {}}
    className="relative w-full py-4 rounded overflow-hidden group"
    style={{
      fontFamily: "'Rajdhani', sans-serif",
      fontWeight: 700,
      letterSpacing: '0.15em',
      fontSize: '0.875rem',
      textTransform: 'uppercase',
      border: '1px solid rgba(0,255,255,0.4)',
      color: loading || success ? 'rgba(0,255,255,0.5)' : '#00ffff',
      background: 'transparent',
      cursor: loading || success ? 'not-allowed' : 'pointer',
      boxShadow: '0 0 20px rgba(0,255,255,0.08)',
    }}
  >
    {/* Hover fill */}
    <span
      className="absolute inset-0 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"
      style={{ background: 'rgba(0,255,255,0.08)' }}
    />

    {/* Content */}
    <span className="relative z-10 flex items-center justify-center gap-3">
      {loading ? (
        <>
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
            className="w-4 h-4 rounded-full"
            style={{ border: '2px solid rgba(0,255,255,0.2)', borderTopColor: '#00ffff' }}
          />
          Transmission en cours...
        </>
      ) : success ? (
        <>
          <span style={{ color: '#00ff64' }}>✓</span>
          Message transmis
        </>
      ) : (
        <>
          <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round"
              d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
          </svg>
          Envoyer le message
        </>
      )}
    </span>

    {/* Bottom glow line */}
    <span
      className="absolute bottom-0 left-0 right-0 h-px"
      style={{ background: 'linear-gradient(90deg, transparent, rgba(0,255,255,0.4), transparent)' }}
    />
  </motion.button>
);

/* ── Info card ── */
const InfoCard = ({ icon, label, value, href, delay }) => (
  <motion.div
    initial={{ opacity: 0, x: 20 }}
    whileInView={{ opacity: 1, x: 0 }}
    viewport={{ once: true }}
    transition={{ delay }}
    className="group flex items-center gap-4 p-4 rounded transition-all duration-300"
    style={{
      border: '1px solid rgba(255,255,255,0.05)',
      background: 'rgba(255,255,255,0.01)',
    }}
    whileHover={{ borderColor: 'rgba(0,255,255,0.2)', backgroundColor: 'rgba(0,255,255,0.03)' }}
  >
    <div className="w-10 h-10 rounded flex items-center justify-center flex-shrink-0"
      style={{ border: '1px solid rgba(0,255,255,0.25)', background: 'rgba(0,255,255,0.05)',
        boxShadow: '0 0 10px rgba(0,255,255,0.08)' }}>
      <span className="text-cyan-400 text-base">{icon}</span>
    </div>
    <div>
      <div style={{ fontFamily: "'Share Tech Mono', monospace" }}
        className="text-xs text-gray-600 tracking-widest uppercase mb-0.5">{label}</div>
      {href ? (
        <a href={href} style={{ fontFamily: "'Rajdhani', sans-serif" }}
          className="text-sm font-semibold text-gray-300 hover:text-cyan-400 transition-colors tracking-wide">
          {value}
        </a>
      ) : (
        <span style={{ fontFamily: "'Rajdhani', sans-serif" }}
          className="text-sm font-semibold text-gray-300 tracking-wide">{value}</span>
      )}
    </div>
  </motion.div>
);

/* ══════════════════════════════════ CONTACT ══════════════════════════════════ */
const Contact = () => {
  const [formData, setFormData] = useState({ nom: '', email: '', sujet: '', message: '' });
  const [status, setStatus] = useState({ type: '', message: '' });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setStatus({ type: '', message: '' });
    try {
      await contactService.sendMessage(formData);
      setStatus({ type: 'success', message: 'Message transmis avec succès. Je vous répondrai bientôt.' });
      setFormData({ nom: '', email: '', sujet: '', message: '' });
      setSuccess(true);
      setTimeout(() => setSuccess(false), 4000);
    } catch {
      setStatus({ type: 'error', message: 'Erreur lors de la transmission. Veuillez réessayer.' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Share+Tech+Mono&family=Rajdhani:wght@400;600;700&family=Bebas+Neue&display=swap');
        textarea { scrollbar-width: thin; scrollbar-color: rgba(0,255,255,0.2) transparent; }
        textarea::-webkit-scrollbar { width: 4px; }
        textarea::-webkit-scrollbar-thumb { background: rgba(0,255,255,0.2); border-radius: 2px; }
      `}</style>

      <section id="contact" className="relative py-28 bg-black text-white overflow-hidden">

        {/* Background */}
        <div className="absolute inset-0 opacity-[0.03] pointer-events-none"
          style={{
            backgroundImage: 'linear-gradient(rgba(0,255,255,0.8) 1px, transparent 1px), linear-gradient(90deg, rgba(0,255,255,0.8) 1px, transparent 1px)',
            backgroundSize: '60px 60px',
          }}
        />
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-purple-500/40 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-cyan-500/40 to-transparent" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] pointer-events-none"
          style={{ background: 'radial-gradient(circle, rgba(0,255,255,0.03) 0%, transparent 60%)' }} />

        <div className="relative z-10 max-w-6xl mx-auto px-6 lg:px-8">
          <SectionTitle />

          <div className="grid lg:grid-cols-5 gap-12 items-start">

            {/* ── Left: info panel ── */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-2 space-y-4"
            >
              {/* Heading */}
              <div className="mb-8">
                <p style={{ fontFamily: "'Share Tech Mono', monospace" }}
                  className="text-xs text-gray-500 tracking-widest uppercase mb-3">
                  // transmission ouverte
                </p>
                <p style={{ fontFamily: "'Rajdhani', sans-serif" }}
                  className="text-gray-400 leading-relaxed font-light">
                  Un projet, une idée, une opportunité ? N'hésitez pas à m'envoyer un message. Je réponds généralement sous 24h.
                </p>
              </div>

              <InfoCard icon="✉" label="Email" value="contact@portfolio.dev" href="mailto:contact@portfolio.dev" delay={0.2} />
              <InfoCard icon="◎" label="Localisation" value="Paris, France" delay={0.3} />
              <InfoCard icon="⚡" label="Disponibilité" value="Disponible pour missions" delay={0.4} />

              {/* Availability indicator */}
              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5 }}
                className="flex items-center gap-3 pt-4"
              >
                <motion.div
                  animate={{ opacity: [1, 0.3, 1], scale: [1, 1.3, 1] }}
                  transition={{ repeat: Infinity, duration: 2 }}
                  className="w-2 h-2 rounded-full bg-green-400"
                  style={{ boxShadow: '0 0 8px rgba(74,222,128,0.8)' }}
                />
                <span style={{ fontFamily: "'Share Tech Mono', monospace" }}
                  className="text-xs text-green-400/70 tracking-widest uppercase">
                  En ligne — Prêt à collaborer
                </span>
              </motion.div>
            </motion.div>

            {/* ── Right: form ── */}
            <motion.div
              ref={ref}
              initial={{ opacity: 0, x: 30 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6 }}
              className="lg:col-span-3"
            >
              <div
                className="relative p-8 rounded"
                style={{
                  background: 'linear-gradient(135deg, rgba(0,255,255,0.02) 0%, rgba(168,85,247,0.02) 100%)',
                  border: '1px solid rgba(255,255,255,0.07)',
                  boxShadow: '0 0 40px rgba(0,0,0,0.4)',
                }}
              >
                {/* Corner accents */}
                <div className="absolute top-0 left-0 w-6 h-6 border-t border-l border-cyan-400/40 rounded-tl" />
                <div className="absolute top-0 right-0 w-6 h-6 border-t border-r border-cyan-400/40 rounded-tr" />
                <div className="absolute bottom-0 left-0 w-6 h-6 border-b border-l border-purple-500/40 rounded-bl" />
                <div className="absolute bottom-0 right-0 w-6 h-6 border-b border-r border-purple-500/40 rounded-br" />

                {/* Form header */}
                <div className="flex items-center gap-3 mb-8">
                  <div style={{ fontFamily: "'Share Tech Mono', monospace" }}
                    className="text-xs text-gray-600 tracking-widest uppercase">
                    // nouveau_message.init()
                  </div>
                  <div className="flex-1 h-px bg-gradient-to-r from-cyan-500/20 to-transparent" />
                  {/* Traffic lights */}
                  <div className="flex gap-1.5">
                    {['rgba(255,95,87,0.6)', 'rgba(255,189,46,0.6)', 'rgba(40,200,64,0.6)'].map((c, i) => (
                      <div key={i} className="w-2.5 h-2.5 rounded-full" style={{ background: c }} />
                    ))}
                  </div>
                </div>

                <form onSubmit={handleSubmit} className="space-y-8">
                  {/* Row 1 */}
                  <div className="grid md:grid-cols-2 gap-8">
                    <FuturisticField label="Nom" name="nom" value={formData.nom} onChange={handleChange} required placeholder="Jean Dupont" />
                    <FuturisticField label="Email" name="email" type="email" value={formData.email} onChange={handleChange} required placeholder="jean@exemple.com" />
                  </div>

                  {/* Sujet */}
                  <FuturisticField label="Sujet" name="sujet" value={formData.sujet} onChange={handleChange} required placeholder="Proposition de mission..." />

                  {/* Message */}
                  <FuturisticField label="Message" name="message" value={formData.message} onChange={handleChange} required rows={5} placeholder="Décrivez votre projet..." />

                  {/* Status */}
                  <StatusMessage status={status} />

                  {/* Submit */}
                  <SubmitButton loading={loading} success={success} />
                </form>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Contact;