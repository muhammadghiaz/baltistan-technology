export const site = {
  name: "Baltistan Technology",
  tagline: "Technology. Innovation. Solutions.",
  description:
    "Baltistan Technology provides business solutions, IT & software, AI & automation, data & analytics, engineering & energy and professional services in Skardu and across Gilgit-Baltistan.",
  url: (process.env.NEXT_PUBLIC_SITE_URL || "https://baltistan-technology.vercel.app").replace(/\/$/, ""),
  whatsapp: "https://wa.me/923449113676",
  linkedin: "https://www.linkedin.com/in/muhammad-ghiaz-2033b22a4/",
};

export const nav = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/projects", label: "Projects" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];
