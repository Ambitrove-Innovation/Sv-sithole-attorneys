import { 
  NavLink, 
  ContactInfo, 
  Address, 
  BrandInfo, 
  CaseStat, 
  FaqItem, 
  CoreValue, 
  Service 
} from "../types";

export const BRAND_INFO: BrandInfo = {
  name: "SV SITHOLE",
  title: "SV Sithole Attorneys Inc",
  subtitle: "Attorney & Director",
  heroTagline: "Strategic legal solutions tailored to protect your company, mitigate risk, and fuel your growth.",
  foundedYear: 2002,
  location: "PRETORIA",
};

export const NAV_LINKS: NavLink[] = [
  { name: "Home", path: "/" },
  { name: "Services", path: "/services" },
  { name: "About", path: "/about" },
  { name: "Contact", path: "/contact" },
];

export const CONTACT_INFO: ContactInfo = {
  phone: ["078 967 2824", "065 946 3626"],
  email: "info@svsitholeattorneys.co.za",
  whatsapp: "27789672824",
  hours: "Mon - Fri: 08:00 - 16:00",
};

export const OFFICE_ADDRESS: Address = {
  office: "Office No: 306",
  floor: "3rd Floor",
  building: "JSL Towers",
  street: "255 Pretorius Street",
  city: "Pretoria Central",
  zip: "0002",
};

export const FIRM_STATS: CaseStat[] = [
  { value: 120, label: "Litigation & Legal Success Cases", suffix: "+" },
  { value: 18, label: "Years Of Professional Excellence", suffix: "+" },
  { value: 100, label: "Trusted Business Partners Served", suffix: "+" },
];

export const FAQS: FaqItem[] = [
  {
    question: "What areas of law does your firm specialize in?",
    answer: "SV Sithole Attorneys Inc provides expert legal representation across several specialized fields, including Civil Litigation, Family Law, Road Accident Fund (RAF) Claims, Commercial Law, Medical Negligence, and Labour Law."
  },
  {
    question: "Where are your offices located?",
    answer: "Our physical practice is centrally located in Pretoria at Office No: 306, 3rd Floor, JSL Towers, 255 Pretorius Street, Pretoria Central, 0002."
  },
  {
    question: "What are your business operating hours?",
    answer: "We are available for professional consultation from Monday to Friday, between 08:00 and 16:00. We remain closed on weekends and public holidays."
  },
  {
    question: "How can I schedule a professional consultation?",
    answer: "You can initiate a consultation by calling our direct lines at 078 967 2824 or 065 946 3626. Alternatively, you may reach out via email at info@svsitholeattorneys.co.za."
  },
  {
    question: "Do you provide specialized RAF Claim assistance?",
    answer: "Yes, we are dedicated Road Accident Fund specialists. We offer comprehensive legal support to navigate the complexities of RAF claims to ensure our clients receive the justice they deserve."
  }
];

export const CORE_VALUES: CoreValue[] = [
  { 
    title: "Dynamic", 
    description: "Adapting to the evolving South African legal landscape to provide modern solutions." 
  },
  { 
    title: "Ethical", 
    description: "Upholding the highest global standards of legal ethics and professional conduct." 
  },
  { 
    title: "Relentless", 
    description: "Working tirelessly to ensure our clients' interests are protected at every turn." 
  },
];

export const SERVICES: Service[] = [
  { id: "civil", title: "Civil Litigation", description: "Expert representation in civil disputes and legal resolution." },
  { id: "criminal", title: "Criminal Litigation", description: "Dedicated defense and counsel for criminal legal matters." },
  { id: "raf", title: "Road Accident Fund (RAF)", description: "Comprehensive support for claims and injury compensation." },
  { id: "wills", title: "Wills & Deceased Estates", description: "Professional management of estates and legal documentation." },
  { id: "debt", title: "Debt Collection / Review", description: "Strategic solutions for debt recovery and financial review." },
  { id: "family", title: "Family Law", description: "Handling maintenance, divorce, and children’s rights matters." },
  { id: "immigration", title: "Immigration Law", description: "Expert assistance with birth registration and permanent residency." },
  { id: "commercial", title: "Contract & Commercial", description: "Reliable management of commercial contracts and legalities." },
  { id: "arrest", title: "Unlawful Arrest", description: "Specialist legal protection and claims for unlawful detention." },
  { id: "neglect", title: "Medical Negligence", description: "Seeking justice and compensation for medical malpractice." },
  { id: "labour", title: "Labour Law", description: "Legal support for employment disputes and workplace rights." },
  { id: "eviction", title: "Eviction Law", description: "Specialized property law and eviction proceedings." },
  { id: "insurance", title: "Insurance Law", description: "Comprehensive legal counsel for insurance claims and disputes." }
];

export const FEATURED_SERVICES = [
  { title: "Civil Litigation", desc: "Expert representation in complex disputes." },
  { title: "RAF Claims", desc: "Dedicated Road Accident Fund specialists." },
  { title: "Family Law", desc: "Compassionate legal support for families." },
];

export const INQUIRY_TYPES = [
  "General Consultation",
  "Civil Litigation",
  "Family Law Service",
  "RAF Claims",
  "Labour Relations",
];
