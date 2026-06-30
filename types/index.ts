import type { ComponentType, SVGProps } from "react";
import type { LucideIcon } from "lucide-react";

export type IconComponent = ComponentType<SVGProps<SVGSVGElement>>;

export interface NavLink {
  label: string;
  href: string;
}

export interface SocialLink {
  label: string;
  href: string;
  icon: IconComponent;
}

export interface Service {
  id: string;
  number: string;
  title: string;
  description: string;
  icon: LucideIcon;
  features: string[];
}

export interface PortfolioItem {
  id: string;
  title: string;
  category: string;
  description: string;
  image: string;
  year: string;
  tags: string[];
}

export interface Stat {
  id: string;
  label: string;
  value: number;
  suffix: string;
}

export interface ClientLogo {
  id: string;
  name: string;
}
