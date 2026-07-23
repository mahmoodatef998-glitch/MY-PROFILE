export const SITE = {
  name: "Mahmoud Atef",
  brand: "ATEF SYSTEMS",
  title: "Digital Transformation Consultant",
  roles: [
    "Digital Transformation Consultant",
    "Website & CRM Developer",
    "ERP Solutions Consultant",
    "Marketing Strategist",
  ],
  location: "United Arab Emirates",
  email: "hello@mahmoudatef.com",
  whatsapp: "+971500000000",
  linkedin: "https://linkedin.com/in/mahmoudatef",
  github: "https://github.com/mahmoudatef",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://mahmoudatef.com",
};

export const PROJECT_CATEGORIES = [
  "Website",
  "CRM / ERP",
  "Marketing Campaign",
  "Automation",
  "Branding",
] as const;

export const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/projects", label: "Projects" },
  { href: "/case-studies", label: "Case Studies" },
  { href: "/tech-stack", label: "Tech Stack" },
  { href: "/process", label: "Process" },
  { href: "/blog", label: "Insights" },
  { href: "/contact", label: "Contact" },
];

export const ADMIN_NAV = [
  { href: "/admin", label: "Dashboard", icon: "LayoutDashboard" },
  { href: "/admin/projects", label: "Projects", icon: "FolderKanban" },
  { href: "/admin/case-studies", label: "Case Studies", icon: "FileText" },
  { href: "/admin/services", label: "Services", icon: "Briefcase" },
  { href: "/admin/clients", label: "Clients", icon: "Building2" },
  { href: "/admin/testimonials", label: "Testimonials", icon: "Quote" },
  { href: "/admin/blog", label: "Blog", icon: "Newspaper" },
  { href: "/admin/technologies", label: "Technologies", icon: "Cpu" },
  { href: "/admin/skills", label: "Skills", icon: "Sparkles" },
  { href: "/admin/experience", label: "Experience", icon: "Timeline" },
  { href: "/admin/certificates", label: "Certificates", icon: "Award" },
  { href: "/admin/media", label: "Media Library", icon: "Images" },
  { href: "/admin/messages", label: "Messages", icon: "Mail" },
  { href: "/admin/settings", label: "Settings", icon: "Settings" },
  { href: "/admin/seo", label: "SEO", icon: "Search" },
  { href: "/admin/analytics", label: "Analytics", icon: "BarChart3" },
];
