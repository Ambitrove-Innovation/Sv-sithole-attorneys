import { motion, AnimatePresence } from "motion/react";
import { Link } from "react-router-dom";
import { useState } from "react";
import Counter from "../../components/ui/Counter";
import { Plus, Minus } from "lucide-react";
import { 
  FAQS, 
  FEATURED_SERVICES, 
  BRAND_INFO, 
  FIRM_STATS 
} from "../../constants";
import { 
  heroFadeUp as fadeUp, 
  staggerContainer as stagger,
  scaleIn,
  slideInLeft,
  slideInRight
} from "../../utils/animations";

export const HomeFeature = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <div className="overflow-hidden text-white/90">
      {/* HERO SECTION */}
      <section className="relative min-h-screen bg-brand-dark flex items-center justify-center pt-24 overflow-hidden">
        <motion.div 
          initial="hidden"
          animate="visible"
          variants={scaleIn}
          className="absolute inset-0 flex items-center justify-center pointer-events-none z-0 overflow-hidden"
        >
          <h1 className="font-display font-bold text-[clamp(4rem,12vw,14rem)] uppercase tracking-tighter text-outline select-none leading-none mt-[-2vh] lg:mt-[-5vh] opacity-70">
            {BRAND_INFO.name}
          </h1>
        </motion.div>

        <div className="relative z-10 max-w-7xl mx-auto w-full px-6 grid grid-cols-12 items-center min-h-[85vh] gap-4">
          <motion.div 
            initial="hidden"
            animate="visible"
            variants={slideInLeft}
            className="col-span-12 lg:col-span-4 self-center lg:self-end pb-32 z-20"
          >
            <h2 className="font-display text-4xl md:text-5xl xl:text-6xl leading-[1.05] font-bold mb-8 mt-12 uppercase tracking-tight">
              Trusted Legal <br />
              Counsel For <br />
              <span className="text-brand-gold">Growing</span> <br />
              Businesses
            </h2>
            <p className="text-gray-500 text-[10px] md:text-xs mb-10 max-w-[300px] leading-relaxed uppercase tracking-[0.2em] font-black">
              {BRAND_INFO.heroTagline}
            </p>
            <Link to="/contact" className="bg-brand-gold text-black px-10 py-5 text-[10px] font-black uppercase tracking-[0.2em] hover:scale-105 transition inline-block shadow-2xl shadow-brand-gold/20">
              Schedule a Free Consultation
            </Link>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, ease: "easeOut" }}
            className="col-span-12 lg:col-span-4 flex justify-center z-10 self-end"
          >
            <div className="relative w-full max-w-[550px] aspect-4/5">
              <img 
                src="/images/Ms_sithole_headshot_image-removebg-preview.png"
                alt="SV. Sithole - Attorney & Director"
                className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-1000"
                style={{ 
                  WebkitMaskImage: 'linear-gradient(to bottom, black 85%, transparent 100%)',
                  maskImage: 'linear-gradient(to bottom, black 85%, transparent 100%)'
                }}
                referrerPolicy="no-referrer"
              />
              <div className="absolute top-[40%] -right-12 translate-x-1/2 w-32 h-32 hidden xl:flex items-center justify-center">
                 <div className="absolute inset-0 border border-white/20 rounded-full animate-[spin_20s_linear_infinite]"></div>
                 <div className="text-[8px] font-black uppercase tracking-[0.3em] text-center text-white/40 rotate-12">
                   Solutions<br/><span className="text-brand-gold">&bull;</span><br/>Driven
                 </div>
              </div>
            </div>
          </motion.div>

          <motion.div 
            initial="hidden"
            animate="visible"
            variants={slideInRight}
            className="col-span-12 lg:col-span-4 flex flex-col justify-center lg:items-end space-y-16 z-20 pb-32 lg:pb-0"
          >
            {FIRM_STATS.map((stat, idx) => (
              <div key={idx} className={`flex flex-col items-end group ${idx === 0 ? 'translate-y-[-10vh]' : idx === 2 ? 'translate-y-[10vh]' : ''}`}>
                <span className="text-7xl font-display font-medium text-white mb-2 leading-none group-hover:text-brand-gold transition-colors">
                  <Counter value={stat.value} />{stat.suffix}
                </span>
                <p className="text-[10px] uppercase tracking-[0.3em] font-black text-gray-500 max-w-[150px] text-right">{stat.label}</p>
              </div>
            ))}
          </motion.div>
        </div>

        <div className="absolute bottom-10 w-full max-w-7xl mx-auto px-6 hidden lg:flex justify-between items-center z-20 border-t border-white/5 pt-10 opacity-40">
           <div className="flex gap-16 text-[10px] font-black uppercase tracking-[0.4em] text-gray-500">
             <span>&nearr; 45 Degrees</span>
             <span>&nearr; Acme Corp</span>
             <span>&nearr; Codecraft</span>
           </div>
           <div className="text-[9px] font-black uppercase tracking-[0.2em] text-gray-600 flex gap-4">
             <span>{BRAND_INFO.location}</span>
             <span className="text-brand-gold">|</span>
             <span>SINCE {BRAND_INFO.foundedYear}</span>
           </div>
        </div>
      </section>

      {/* MISSION SECTION */}
      <section className="bg-brand-dark py-32 px-6">
        <div className="max-w-6xl mx-auto">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeUp}
          >
            <h2 className="font-display text-5xl md:text-6xl leading-tight mb-10 font-bold uppercase">
              You handle life.<br />
              <span className="text-brand-gold">We handle the law.</span>
            </h2>
            <p className="text-gray-400 max-w-lg mb-16 text-sm md:text-base leading-relaxed uppercase tracking-widest font-medium">
              We provide clarity, strategy and protection in complex legal matters — ensuring every client receives focused attention and real results.
            </p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2 }}
            className="relative overflow-hidden rounded-2xl"
          >
            <img 
              src="/images/Sithole_banner_posterInfo.webp"
              alt="SV Sithole Banner Info"
              className="w-full h-auto object-cover"
              referrerPolicy="no-referrer"
            />
          </motion.div>
        </div>
      </section>

      {/* QUICK SERVICES PREVIEW */}
      <section className="py-32 px-6 bg-[#080808]">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
            <motion.div 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={fadeUp}
            >
              <p className="text-brand-gold text-xs font-black uppercase tracking-[0.4em] mb-4">Core Competencies</p>
              <h2 className="font-display text-4xl md:text-6xl font-bold uppercase">
                Legal <span className="text-brand-gold italic font-medium">Expertise</span>
              </h2>
            </motion.div>
            <Link 
              to="/services" 
              className="group flex items-center gap-4 text-xs font-black uppercase tracking-[0.2em] hover:text-brand-gold transition-colors"
            >
              View All Services <span className="text-xl group-hover:translate-x-2 transition-transform">&rarr;</span>
            </Link>
          </div>

          <motion.div 
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid md:grid-cols-3 gap-12"
          >
            {FEATURED_SERVICES.map((svc, i) => (
              <motion.div 
                key={i} 
                variants={fadeUp}
                className="group border-l-2 border-white/5 pl-8 py-4 hover:border-brand-gold transition-all"
              >
                <h3 className="font-display text-2xl font-bold mb-4 uppercase group-hover:text-brand-gold transition-colors">{svc.title}</h3>
                <p className="text-gray-500 text-[11px] uppercase tracking-[0.2em] leading-relaxed font-bold">{svc.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* LEGAL INSIGHTS SECTION */}
      <section className="py-32 px-6 bg-brand-dark">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-20 items-center">
            <motion.div 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={fadeUp}
              className="order-2 lg:order-1"
            >
              <img 
                src="/images/Sithle_law_poster.webp" 
                alt="Legal Insights Poster" 
                className="w-full rounded-[40px] shadow-2xl border border-white/5"
                referrerPolicy="no-referrer"
              />
            </motion.div>
            <motion.div 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={fadeUp}
              className="order-1 lg:order-2"
            >
              <p className="text-brand-gold text-xs font-black uppercase tracking-[0.4em] mb-6">Legal Wisdom</p>
              <h2 className="font-display text-4xl md:text-6xl font-bold uppercase mb-8">
                Empowering <br />
                <span className="text-brand-gold italic font-medium">Knowledge</span>
              </h2>
              <p className="text-gray-400 text-sm md:text-base leading-relaxed uppercase tracking-widest font-medium mb-12">
                We believe that informed clients make the best decisions. Our approach integrates deep legal expertise with a commitment to educating our clients on their rights and the legal landscape of South Africa.
              </p>
              <div className="flex gap-10">
                <div>
                  <h4 className="text-white text-xl font-display font-bold mb-2">Transparency</h4>
                  <p className="text-gray-600 text-[10px] font-black uppercase tracking-widest">In every process</p>
                </div>
                <div>
                  <h4 className="text-white text-xl font-display font-bold mb-2">Integrity</h4>
                  <p className="text-gray-600 text-[10px] font-black uppercase tracking-widest">In every action</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* FAQ SECTION */}
      <section className="py-32 px-6 bg-[#080808]">
        <div className="max-w-4xl mx-auto">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeUp}
            className="text-center mb-20"
          >
            <p className="text-brand-gold text-xs font-black uppercase tracking-[0.4em] mb-4">FAQ</p>
            <h2 className="font-display text-4xl md:text-5xl font-bold uppercase">
              Common <span className="text-brand-gold italic font-medium">Questions</span>
            </h2>
          </motion.div>

          <div className="space-y-4">
            {FAQS.map((faq, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="border border-white/5 rounded-3xl overflow-hidden bg-brand-dark/50"
              >
                <button 
                  onClick={() => setOpenIndex(openIndex === i ? null : i)}
                  className="w-full px-8 py-6 flex justify-between items-center text-left hover:bg-white/5 transition-all group"
                >
                  <span className="font-display text-sm md:text-base font-bold uppercase tracking-widest group-hover:text-brand-gold transition-colors">
                    {faq.question}
                  </span>
                  <div className="text-brand-gold">
                    {openIndex === i ? <Minus size={20} /> : <Plus size={20} />}
                  </div>
                </button>
                <AnimatePresence>
                  {openIndex === i && (
                    <motion.div 
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <div className="px-8 pb-8 text-gray-500 text-xs md:text-sm uppercase tracking-widest leading-relaxed font-bold border-t border-white/5 pt-6">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="bg-brand-dark py-48 text-center px-6 relative">
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeUp}
        >
          <h2 className="font-display text-6xl md:text-9xl font-bold mb-10 uppercase leading-[0.8]">
            Need advice? <br />
            <span className="text-brand-gold italic font-medium">Consult Us.</span>
          </h2>
          <p className="text-gray-400 mb-14 max-w-2xl mx-auto text-[10px] md:text-xs tracking-[0.4em] uppercase font-black">
            Get a consultation with experienced legal professionals today.
          </p>
          <Link to="/contact" className="bg-white text-black px-16 py-6 uppercase text-[10px] font-black tracking-[0.3em] hover:bg-brand-gold transition-all inline-block shadow-2xl shadow-brand-gold/5">
            Get in touch &rarr;
          </Link>
        </motion.div>
      </section>
    </div>
  );
};

export default HomeFeature;
