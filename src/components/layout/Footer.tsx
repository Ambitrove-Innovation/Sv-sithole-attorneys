import { Link } from "react-router-dom";
import { motion } from "motion/react";
import { type ReactNode } from "react";
import { MessageCircle } from "lucide-react";
import Counter from "../ui/Counter";
import {
  CONTACT_INFO,
  OFFICE_ADDRESS,
  SERVICES,
  FIRM_STATS,
} from "../../constants";

function BlurReveal({
  children,
  delay = 0,
}: {
  children: ReactNode;
  delay?: number;
}) {
  return (
    <motion.span
      initial={{ opacity: 0, filter: "blur(10px)" }}
      whileInView={{ opacity: 1, filter: "blur(0px)" }}
      viewport={{ once: true }}
      transition={{ duration: 1, delay, ease: "easeOut" }}>
      {children}
    </motion.span>
  );
}

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-brand-dark border-t border-white/5 py-24 px-6 md:px-12 relative overflow-hidden">
      <div className="max-w-7xl mx-auto grid md:grid-cols-12 gap-16 relative z-10">
        {/* Brand Section */}
        <div className="md:col-span-4">
          <Link to="/">
            <h3 className="text-white font-display text-3xl font-bold mb-8 uppercase tracking-tighter">
              SV SITHOLE
            </h3>
          </Link>
          <div className="space-y-6 text-sm text-gray-500 uppercase tracking-widest leading-relaxed font-medium">
            <p className="max-w-xs">
              <BlurReveal>
                A leading dynamic law firm focused on protecting the rights of
                individuals and businesses across South Africa.
              </BlurReveal>
            </p>
            <div className="flex gap-12 pt-4">
              <div>
                <p className="text-white text-2xl font-display font-bold mb-1">
                  <Counter value={FIRM_STATS[1].value} />+
                </p>
                <p className="text-[10px] text-gray-600 font-black">
                  Years Experience
                </p>
              </div>
              <div>
                <p className="text-white text-2xl font-display font-bold mb-1">
                  <Counter value={FIRM_STATS[0].value} />+
                </p>
                <p className="text-[10px] text-gray-600 font-black">
                  Cases Resolved
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Contact info */}
        <div className="md:col-span-2">
          <h4 className="text-white text-xs font-display font-black mb-8 uppercase tracking-[0.2em]">
            Contact
          </h4>
          <div className="space-y-6 text-[11px] uppercase font-bold text-gray-500">
            <div className="flex flex-col gap-1">
              <span className="text-brand-gold/50 text-[9px]">Direct</span>
              {CONTACT_INFO.phone.map((num) => (
                <span key={num} className="text-gray-400">
                  {num}
                </span>
              ))}
            </div>
            <div className="flex flex-col gap-1">
              <span className="text-brand-gold/50 text-[9px]">Email</span>
              <span className="text-brand-gold hover:text-white transition-colors duration-300">
                {CONTACT_INFO.email}
              </span>
            </div>
          </div>
        </div>

        {/* Address Section */}
        <div className="md:col-span-3">
          <h4 className="text-white text-xs font-display font-black mb-8 uppercase tracking-[0.2em]">
            Our Office
          </h4>
          <div className="space-y-4 text-[11px] uppercase font-bold text-gray-500 leading-loose">
            <p>
              <BlurReveal delay={0.2}>
                {OFFICE_ADDRESS.office}, {OFFICE_ADDRESS.floor}
                <br />
                {OFFICE_ADDRESS.building}, {OFFICE_ADDRESS.street}
                <br />
                {OFFICE_ADDRESS.city}, {OFFICE_ADDRESS.zip}
              </BlurReveal>
            </p>
            <div className="pt-2">
              <span className="text-brand-gold/50 text-[9px]">Hours</span>
              <p className="text-gray-400">{CONTACT_INFO.hours}</p>
            </div>
          </div>
        </div>

        {/* Legal Areas */}
        <div className="md:col-span-3">
          <h4 className="text-white text-xs font-display font-black mb-8 uppercase tracking-[0.2em]">
            Expertise
          </h4>
          <div className="grid grid-cols-1 gap-y-3 text-[11px] uppercase font-bold text-gray-500">
            {SERVICES.slice(0, 8).map((service, i) => (
              <Link
                key={i}
                to="/services"
                className="hover:text-brand-gold transition-all duration-300 hover:translate-x-1 inline-block">
                {service.title}
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="mt-32 pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-8 text-[9px] uppercase tracking-[0.2em] relative z-10">
        <div className="text-white font-medium tracking-widest">
          &copy; {currentYear} SV SITHOLE ATTORNEYS INC.
        </div>
        <div className="flex gap-12 text-gray-500 font-black">
          <Link to="#" className="hover:text-white transition-colors">
            Privacy
          </Link>
          <Link to="#" className="hover:text-white transition-colors">
            Terms
          </Link>
        </div>
        <div className="flex items-center gap-2 group cursor-default">
          <p className="mt-3 md:mt-0">
            Designed & Developed by
            <span className="text-white"> Ambitrove Team</span>
          </p>
        </div>
      </div>

      {/* WhatsApp Widget */}
      <motion.a
        href={`https://wa.me/${CONTACT_INFO.whatsapp}`}
        target="_blank"
        rel="noopener noreferrer"
        initial={{ scale: 0, rotate: -45 }}
        animate={{ scale: 1, rotate: 0 }}
        whileHover={{ scale: 1.1, rotate: 5 }}
        whileTap={{ scale: 0.9 }}
        className="fixed bottom-8 right-8 z-50 bg-[#25D366] text-white p-4 rounded-full shadow-2xl hover:shadow-[#25D366]/20 transition-shadow group">
        <MessageCircle className="w-6 h-6" />
        <span className="absolute right-full mr-4 bg-white text-black text-[10px] font-black py-2 px-4 rounded-lg opacity-0 pointer-events-none group-hover:opacity-100 transition-opacity whitespace-nowrap shadow-xl uppercase tracking-widest border border-black/5">
          Chat with us
        </span>
      </motion.a>

      {/* Background Elements */}
      <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-brand-gold/5 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute top-0 right-0 w-64 h-64 bg-brand-gold/2 blur-[100px] rounded-full pointer-events-none" />
    </footer>
  );
}
