export interface NavLink {
  name: string;
  path: string;
}

export interface Service {
  id: string;
  title: string;
  description: string;
  icon?: string;
  detailedDesc?: string;
}

export interface ContactInfo {
  phone: string[];
  email: string;
  whatsapp: string;
  hours: string;
}

export interface Address {
  office: string;
  floor: string;
  building: string;
  street: string;
  city: string;
  zip: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface CoreValue {
  title: string;
  description: string;
}

export interface CaseStat {
  value: number;
  label: string;
  suffix?: string;
}

export interface BrandInfo {
  name: string;
  title: string;
  subtitle: string;
  heroTagline: string;
  foundedYear: number;
  location: string;
}
