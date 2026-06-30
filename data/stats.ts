import type { ClientLogo, Stat } from "@/types";

export const stats: Stat[] = [
  { id: "projects", label: "Projects Delivered", value: 120, suffix: "+" },
  { id: "clients", label: "Global Clients", value: 45, suffix: "+" },
  { id: "experience", label: "Years Experience", value: 8, suffix: "+" },
  { id: "satisfaction", label: "Client Satisfaction", value: 99, suffix: "%" },
];

export const clientLogos: ClientLogo[] = [
  { id: "northwind", name: "Northwind" },
  { id: "cirrus", name: "Cirrus" },
  { id: "halifax", name: "Halifax & Co" },
  { id: "orbital", name: "Orbital" },
  { id: "forge", name: "Forge" },
  { id: "lumen", name: "Lumen" },
];
