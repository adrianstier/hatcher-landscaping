import companyData from "../../content/data/company.json";
import servicesData from "../../content/data/services.json";
import projectsData from "../../content/data/projects.json";
import testimonialsData from "../../content/data/testimonials.json";

export const company = companyData;
export const services = servicesData.services;
export const projects = projectsData.projects;
export const testimonials = testimonialsData.testimonials;

export const NAV_LINKS = [
  { label: "Services", href: "/services" },
  { label: "Projects", href: "/projects" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
] as const;

export const SERVICE_AREAS = [
  "Santa Barbara",
  "Montecito",
  "Carpinteria",
  "Goleta",
  "Santa Ynez Valley",
] as const;
