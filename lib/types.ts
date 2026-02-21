export interface NavItem {
  label: string;
  href: string;
  variant?: "primary" | "secondary" | "ghost";
}

export interface CtaLink {
  label: string;
  href: string;
}

export interface FeatureItem {
  icon: string;
  title: string;
  description: string;
  gradient?: string;
}

export interface TestimonialItem {
  quote: string;
  author: string;
  role: string;
  company: string;
  avatar?: string;
  companyLogo?: string;
  rating?: number;
}

export interface PricingTier {
  name: string;
  description?: string;
  price?: string;
  period?: string;
  highlighted?: boolean;
  badge?: string;
}
