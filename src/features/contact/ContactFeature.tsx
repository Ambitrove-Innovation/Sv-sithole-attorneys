import { motion } from "motion/react";
import { Phone, Mail, MapPin, Clock } from "lucide-react";
import { 
  CONTACT_INFO, 
  OFFICE_ADDRESS, 
  BRAND_INFO, 
  INQUIRY_TYPES 
} from "../../constants";
import { fadeUp } from "../../utils/animations";

export const ContactFeature = () => {
  return (
    <div className="pt-40 pb-24 bg-brand-dark min-h-screen">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
          className="mb-24 text-center"
        >
          <p className="text-brand-gold text-xs font-black uppercase tracking-[0.4em] mb-6">Connect With Us</p>
          <h1 className="font-display text-5xl md:text-8xl font-bold uppercase leading-[0.9] mb-10">
            Professional <br />
            <span className="text-brand-gold italic font-medium">Consultation</span>
          </h1>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Contact Details Card */}
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            className="bg-[#080808] p-10 md:p-16 rounded-[40px] border border-white/5 shadow-2xl relative overflow-hidden"
          >
            <div className="relative z-10">
              <div className="flex justify-between items-start mb-8">
                <div>
                  <h3 className="font-display text-3xl font-black uppercase mb-2">{BRAND_INFO.name}</h3>
                  <p className="text-brand-gold text-[10px] font-black uppercase tracking-[0.4em]">{BRAND_INFO.subtitle}</p>
                </div>
              </div>

              <div className="space-y-10">
                <div className="flex items-start gap-6 group">
                  <div className="bg-white/5 p-4 rounded-2xl group-hover:bg-brand-gold group-hover:text-black transition-all">
                    <Phone size={20} />
                  </div>
                  <div>
                    <p className="text-[10px] font-black uppercase tracking-widest text-gray-500 mb-2">Direct Lines</p>
                    {CONTACT_INFO.phone.map((num) => (
                      <p key={num} className="text-sm md:text-base font-bold text-gray-300">{num}</p>
                    ))}
                  </div>
                </div>

                <div className="flex items-start gap-6 group">
                  <div className="bg-white/5 p-4 rounded-2xl group-hover:bg-brand-gold group-hover:text-black transition-all">
                    <Mail size={20} />
                  </div>
                  <div>
                    <p className="text-[10px] font-black uppercase tracking-widest text-gray-500 mb-2">Official Email</p>
                    <p className="text-sm md:text-base font-bold text-brand-gold">{CONTACT_INFO.email}</p>
                  </div>
                </div>

                <div className="flex items-start gap-6 group">
                  <div className="bg-white/5 p-4 rounded-2xl group-hover:bg-brand-gold group-hover:text-black transition-all">
                    <MapPin size={20} />
                  </div>
                  <div>
                    <p className="text-[10px] font-black uppercase tracking-widest text-gray-500 mb-2">Physical Office</p>
                    <p className="text-sm md:text-base font-bold text-gray-300 leading-relaxed uppercase">
                      {OFFICE_ADDRESS.office}, {OFFICE_ADDRESS.floor}<br />
                      {OFFICE_ADDRESS.building}, {OFFICE_ADDRESS.street}<br />
                      {OFFICE_ADDRESS.city}, {OFFICE_ADDRESS.zip}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-6 group">
                  <div className="bg-white/5 p-4 rounded-2xl group-hover:bg-brand-gold group-hover:text-black transition-all">
                    <Clock size={20} />
                  </div>
                  <div>
                    <p className="text-[10px] font-black uppercase tracking-widest text-gray-500 mb-2">Business Hours</p>
                    <p className="text-sm md:text-base font-bold text-gray-300 uppercase">
                      {CONTACT_INFO.hours}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="absolute -bottom-20 -right-20 w-64 h-64 bg-brand-gold/10 blur-[80px] rounded-full" />
          </motion.div>

          {/* Proper Contact Form */}
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            className="bg-[#080808]/50 p-10 md:p-14 rounded-[40px] border border-white/5 relative group overflow-hidden"
          >
            <div className="relative z-10">
              <div className="flex items-center gap-6 mb-12">
                <div className="w-16 h-16 rounded-2xl overflow-hidden border border-white/10">
                  <img 
                    src="/images/Ms_sithole.jpg" 
                    alt={BRAND_INFO.name} 
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div>
                  <h2 className="font-display text-2xl font-bold uppercase">Direct Inquiry</h2>
                  <p className="text-brand-gold text-[10px] font-black uppercase tracking-widest">Connect with our attorneys</p>
                </div>
              </div>
              
              <form className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-[9px] font-black text-gray-500 uppercase tracking-widest ml-1">Your Full Name</label>
                    <input 
                      type="text" 
                      placeholder="e.g. John Doe"
                      className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-sm text-white focus:outline-none focus:border-brand-gold/50 transition-colors uppercase tracking-widest font-bold placeholder:text-gray-800"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[9px] font-black text-gray-500 uppercase tracking-widest ml-1">Email Connection</label>
                    <input 
                      type="email" 
                      placeholder="email@example.com"
                      className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-sm text-white focus:outline-none focus:border-brand-gold/50 transition-colors uppercase tracking-widest font-bold placeholder:text-gray-800"
                    />
                  </div>
                </div>
                
                <div className="space-y-2">
                  <label className="text-[9px] font-black text-gray-500 uppercase tracking-widest ml-1">Legal Inquiry Type</label>
                  <select className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-sm text-white focus:outline-none focus:border-brand-gold/50 transition-colors uppercase tracking-widest font-bold appearance-none cursor-pointer">
                    {INQUIRY_TYPES.map((type) => (
                      <option key={type}>{type}</option>
                    ))}
                  </select>
                </div>

                <div className="space-y-2">
                  <label className="text-[9px] font-black text-gray-500 uppercase tracking-widest ml-1">Matter Details</label>
                  <textarea 
                    rows={4}
                    placeholder="Briefly describe your situation..."
                    className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-sm text-white focus:outline-none focus:border-brand-gold/50 transition-colors uppercase tracking-widest font-bold placeholder:text-gray-800 resize-none"
                  ></textarea>
                </div>

                <button 
                  type="submit"
                  className="w-full bg-brand-gold text-black py-6 rounded-full font-black text-[10px] uppercase tracking-[0.3em] hover:bg-white transition-all shadow-xl shadow-brand-gold/10 active:scale-95"
                >
                  Initiate Case Review
                </button>
              </form>
            </div>

            <div className="absolute top-0 right-0 w-32 h-32 bg-brand-gold/5 blur-3xl pointer-events-none" />
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default ContactFeature;
