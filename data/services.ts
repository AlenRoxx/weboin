import type { Service } from "@/types";
import { Boxes, PenTool, Sparkles, Layers3 } from "lucide-react";

export const services: Service[] = [
  {
    id: "brand-identity",
    number: "01",
    title: "Brand Identity",
    description:
      "We craft distinctive visual identities that capture your brand's essence — from logo systems to comprehensive brand guidelines that scale.",
    icon: Sparkles,
    features: ["Logo & Visual Systems", "Brand Strategy", "Art Direction", "Design Guidelines"],
  },
  {
    id: "web-design",
    number: "02",
    title: "Web Design & Development",
    description:
      "Immersive, high-performance websites engineered with modern frameworks — blending striking design with buttery-smooth interactions.",
    icon: PenTool,
    features: ["Next.js Engineering", "Webflow Builds", "Performance Tuning", "CMS Integration"],
  },
  {
    id: "product-design",
    number: "03",
    title: "Product Design",
    description:
      "Intuitive digital products designed around real user behavior — wireframes to polished UI systems that drive measurable outcomes.",
    icon: Layers3,
    features: ["UX Research", "Design Systems", "Prototyping", "Usability Testing"],
  },
  {
    id: "motion-3d",
    number: "04",
    title: "Motion & 3D",
    description:
      "Cinematic motion design and immersive 3D experiences that bring brands to life across web, social, and interactive surfaces.",
    icon: Boxes,
    features: ["3D Modeling", "WebGL Experiences", "Motion Graphics", "Interactive Animation"],
  },
];
