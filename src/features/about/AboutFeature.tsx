import { motion } from "motion/react";
import { CORE_VALUES, BRAND_INFO } from "../../constants";
import { fadeUp } from "../../utils/animations";

export const AboutFeature = () => {
  return (
    <div className="pt-40 pb-24 bg-brand-dark min-h-screen">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
          className="grid lg:grid-cols-2 gap-20 items-center mb-32"
        >
          <div>
            <p className="text-brand-gold text-xs font-black uppercase tracking-[0.4em] mb-6">Firm Profile</p>
            <h1 className="font-display text-4xl md:text-6xl lg:text-7xl font-bold uppercase leading-none mb-10">
              Personalized <br />
              <span className="text-brand-gold italic font-medium">Justice</span>
            </h1>
            <div className="space-y-8 text-gray-400 text-sm md:text-base leading-relaxed uppercase tracking-widest font-medium">
              <p>
                "{BRAND_INFO.title} is a dynamic and client-focused South African law firm committed to delivering professional, ethical, and results-driven legal services."
              </p>
              <p>
                The firm prides itself on providing practical legal solutions tailored to the needs of individuals, families, and businesses. With a strong dedication to justice and integrity, we work tirelessly to protect the rights and interests of our clients.
              </p>
            </div>
          </div>
          <div className="relative">
            <img 
              src="/images/Ms_sithole_profeestional_picture.webp"
              alt={`${BRAND_INFO.subtitle} - Legal Practice`}
              className="w-full aspect-4/5 object-cover rounded-3xl"
            />
            <div className="absolute top-6 right-6 bg-brand-gold text-black px-6 py-4 rounded-xl shadow-2xl">
              <h4 className="font-display text-sm font-black uppercase mb-0.5 tracking-tight">{BRAND_INFO.name}</h4>
              <p className="text-[9px] uppercase font-black tracking-widest opacity-80">{BRAND_INFO.subtitle}</p>
            </div>
          </div>
        </motion.div>

        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
          className="bg-[#080808] p-12 md:p-20 rounded-[40px] border border-white/5"
        >
          <div className="grid md:grid-cols-3 gap-16">
            {CORE_VALUES.map((val, idx) => (
              <div key={idx} className="space-y-4">
                <h3 className="text-brand-gold font-display text-4xl font-bold italic">{val.title}</h3>
                <p className="text-gray-500 text-xs uppercase tracking-widest font-bold leading-relaxed">
                  {val.description}
                </p>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
          className="mt-32 grid lg:grid-cols-2 gap-20 items-center"
        >
          <div className="order-2 lg:order-1">
            <img 
              src="/images/Sithole_extraInfo_poster.webp" 
              alt="Firm Additional Information" 
              className="w-full rounded-3xl shadow-2xl border border-white/5"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="order-1 lg:order-2">
            <h2 className="font-display text-4xl md:text-5xl font-bold uppercase mb-8">
              Firm <span className="text-brand-gold italic font-medium">Foundation</span>
            </h2>
            <p className="text-gray-400 text-sm md:text-base leading-relaxed uppercase tracking-widest font-medium mb-8">
              Our firm was founded with a single mission: to provide high-quality legal representation that is accessible and client-focused. We combine years of experience with a fresh, dynamic perspective to solve complex legal problems.
            </p>
            <div className="p-8 glass rounded-2xl flex items-center gap-6">
              <img 
                src="/images/Ms_sithole_headshot_image.webp" 
                alt="Ms Sithole Headshot" 
                className="w-20 h-20 rounded-full object-cover grayscale"
                referrerPolicy="no-referrer"
              />
              <div>
                <p className="text-white font-display text-lg font-bold uppercase italic">Professionalism First</p>
                <p className="text-gray-500 text-[10px] uppercase tracking-widest font-black">Our guiding principle</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default AboutFeature;
