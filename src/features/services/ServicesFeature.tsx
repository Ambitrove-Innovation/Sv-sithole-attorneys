import { motion } from "motion/react";
import { SERVICES } from "../../constants";
import { fadeUp } from "../../utils/animations";

export const ServicesFeature = () => {
  return (
    <div className="pt-40 pb-24 bg-brand-dark min-h-screen">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
          className="mb-24"
        >
          <p className="text-brand-gold text-xs font-black uppercase tracking-[0.4em] mb-6">Our Practice Areas</p>
          <h1 className="font-display text-5xl md:text-8xl font-bold uppercase leading-[0.9]">
            Legal <br />
            <span className="text-brand-gold italic font-medium">Competencies</span>
          </h1>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-20">
          {SERVICES.map((svc, i) => (
            <motion.div 
              key={i}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              transition={{ delay: i * 0.05, duration: 0.6 }}
              variants={fadeUp}
              className="group border-b border-white/5 pb-10 hover:border-brand-gold transition-all"
            >
              <span className="text-[10px] text-gray-700 font-black mb-4 block group-hover:text-brand-gold">0{i + 1}</span>
              <h3 className="font-display text-xl md:text-2xl font-bold mb-4 uppercase group-hover:text-white transition-colors">
                {svc.title}
              </h3>
              <p className="text-gray-500 text-xs uppercase tracking-widest leading-relaxed font-bold">
                {svc.description}
              </p>
            </motion.div>
          ))}
        </div>

        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
          className="mt-32 relative rounded-[40px] overflow-hidden"
        >
          <img 
            src="/images/Sithole_banner_posterInfo.webp" 
            alt="Practice Standards" 
            className="w-full h-[400px] object-cover opacity-30 grayscale"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 flex flex-col justify-center items-center text-center p-12 bg-linear-to-t from-brand-dark to-transparent">
            <h2 className="font-display text-3xl md:text-5xl font-bold uppercase mb-6">
              Standards of <span className="text-brand-gold italic">Excellence</span>
            </h2>
            <p className="max-w-2xl text-gray-400 text-xs md:text-sm uppercase tracking-[0.3em] font-bold leading-relaxed">
              Every case we handle is managed with the utmost precision, leveraging our deep understanding of the law to achieve the best possible outcomes for our clients.
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default ServicesFeature;
