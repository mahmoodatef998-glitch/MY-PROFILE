import "dotenv/config";
import path from "path";
import { PrismaClient } from "../src/generated/prisma/client";
import { PrismaBetterSqlite3 } from "@prisma/adapter-better-sqlite3";
import bcrypt from "bcryptjs";

const dbPath = path.join(process.cwd(), "prisma", "dev.db");
const adapter = new PrismaBetterSqlite3({ url: `file:${dbPath}` });
const prisma = new PrismaClient({ adapter });

async function main() {
  const passwordHash = await bcrypt.hash("admin123", 12);

  await prisma.adminUser.upsert({
    where: { email: "admin@mahmoudatef.com" },
    update: {},
    create: {
      email: "admin@mahmoudatef.com",
      passwordHash,
      name: "Mahmoud Atef",
    },
  });

  await prisma.siteSettings.upsert({
    where: { id: "main" },
    update: {},
    create: {
      id: "main",
      siteName: "Mahmoud Atef",
      tagline: "Digital Transformation Consultant",
      heroHeadline: "Building Powerful Digital Systems\nfor Modern Businesses.",
      heroSubheadline:
        "I help companies increase sales, automate operations, and improve productivity through Websites, CRM Systems, ERP Solutions, and AI Automation.",
      aboutBio: `Mahmoud Atef is a Digital Transformation Consultant based in the United Arab Emirates, specializing in building complete business systems — not just websites.

With deep experience across operations, marketing, and technology, he partners with construction, manufacturing, medical, real estate, telecom, and corporate organizations to design digital ecosystems that scale.

His approach unifies corporate websites, CRM platforms, ERP solutions, AI automation, and performance marketing into one operating system for growth.`,
      email: "hello@mahmoudatef.com",
      phone: "+971 50 000 0000",
      whatsapp: "+971500000000",
      linkedin: "https://linkedin.com/in/mahmoudatef",
      github: "https://github.com/mahmoudatef",
      location: "United Arab Emirates",
      mapEmbedUrl:
        "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d462560.6828470225!2d54.89783195!3d25.0762805!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3e5f43496ad9c645%3A0xbde66e5084295162!2sDubai%20-%20United%20Arab%20Emirates!5e0!3m2!1sen!2s!4v1700000000000!5m2!1sen!2s",
      projectsCount: 48,
      clientsCount: 32,
      crmCount: 14,
      erpCount: 8,
      campaignsCount: 60,
      websitesCount: 40,
      yearsExperience: 8,
    },
  });

  const services = [
    {
      slug: "corporate-websites",
      title: "Corporate Websites",
      subtitle: "Premium digital presence engineered for conversion",
      description:
        "High-performance company websites, landing pages, and e-commerce experiences designed to communicate authority and generate demand.",
      icon: "Globe",
      features: [
        "Landing Pages",
        "Company Profiles",
        "E-commerce",
        "SEO Optimization",
        "Performance Optimization",
        "Responsive Design",
        "CMS",
      ],
      order: 1,
    },
    {
      slug: "crm-development",
      title: "CRM Development",
      subtitle: "Sales systems that run your revenue engine",
      description:
        "Custom CRM platforms that manage leads, quotations, invoices, teams, commissions, and reporting — tailored to your operations.",
      icon: "Users",
      features: [
        "Sales Pipeline",
        "Lead Management",
        "Quotation System",
        "Invoice System",
        "Task Management",
        "Attendance",
        "HR",
        "Commission System",
        "Reports",
        "Dashboard",
        "Role Permissions",
      ],
      order: 2,
    },
    {
      slug: "erp-solutions",
      title: "ERP Solutions",
      subtitle: "Operational intelligence across the business",
      description:
        "End-to-end ERP implementations covering inventory, manufacturing, accounting, warehouse, payroll, and Odoo integrations.",
      icon: "Factory",
      features: [
        "Inventory",
        "Purchase",
        "Manufacturing",
        "Accounting",
        "HR",
        "Payroll",
        "Warehouse",
        "Projects",
        "Maintenance",
        "Reports",
        "Odoo Integration",
      ],
      order: 3,
    },
    {
      slug: "marketing-systems",
      title: "Marketing Systems",
      subtitle: "Demand generation built as a scalable system",
      description:
        "Paid media, SEO, brand strategy, and conversion funnels engineered to acquire and nurture high-value clients.",
      icon: "Megaphone",
      features: [
        "Meta Ads",
        "Google Ads",
        "TikTok Ads",
        "SEO",
        "Brand Strategy",
        "Content Marketing",
        "Lead Generation",
        "Funnels",
      ],
      order: 4,
    },
    {
      slug: "ai-automation",
      title: "AI Automation",
      subtitle: "Intelligent workflows that compound efficiency",
      description:
        "AI agents and automation pipelines across WhatsApp, email, CRM, and operations using OpenAI, Claude, Make.com, and n8n.",
      icon: "Bot",
      features: [
        "ChatGPT",
        "Claude AI",
        "Make.com",
        "n8n",
        "Workflow Automation",
        "WhatsApp Automation",
        "Email Automation",
        "AI Agents",
      ],
      order: 5,
    },
  ];

  for (const service of services) {
    await prisma.service.upsert({
      where: { slug: service.slug },
      update: {
        ...service,
        features: JSON.stringify(service.features),
      },
      create: {
        ...service,
        features: JSON.stringify(service.features),
      },
    });
  }

  const projects = [
    {
      slug: "ata-crm",
      title: "ATA CRM",
      subtitle: "Enterprise sales & team operating system",
      industry: "Corporate / Multi-Department",
      timeline: "14 weeks",
      coverImage: "/images/projects/ata-crm.svg",
      problem:
        "The client managed sales, quotations, and team performance across spreadsheets with no single source of truth.",
      solution:
        "Built a full CRM with pipeline management, quotations, attendance, commissions, role-based access, and executive dashboards.",
      features: [
        "Sales pipeline",
        "Lead scoring",
        "Quotation & invoice modules",
        "Team attendance",
        "Commission engine",
        "Role permissions",
        "Executive analytics",
      ],
      technologies: ["Next.js", "TypeScript", "PostgreSQL", "Prisma", "Tailwind CSS"],
      results: [
        "42% faster quotation turnaround",
        "Centralized sales visibility",
        "Automated commission reporting",
      ],
      description:
        "ATA CRM is a complete business system combining website presence with CRM and team management for scalable operations.",
      gallery: ["/images/projects/ata-crm.svg"],
      videos: [],
      pdfs: [],
      featured: true,
      order: 1,
    },
    {
      slug: "website-crm-team",
      title: "Website + CRM + Team Management",
      subtitle: "Unified digital stack for growing companies",
      industry: "Services",
      timeline: "10 weeks",
      coverImage: "/images/projects/website-crm.svg",
      problem: "Marketing site and internal operations lived in disconnected tools.",
      solution:
        "Delivered a branded corporate website tightly integrated with CRM workflows and internal team management.",
      features: ["Corporate website", "Lead capture CRM", "Task boards", "Team roles", "Reporting"],
      technologies: ["Next.js", "Node.js", "Supabase", "Framer Motion"],
      results: ["Lead-to-CRM automation", "Improved team accountability", "Higher conversion rate"],
      description: "A connected growth stack for companies that need brand, CRM, and operations in one ecosystem.",
      gallery: ["/images/projects/website-crm.svg"],
      videos: [],
      pdfs: [],
      featured: true,
      order: 2,
    },
    {
      slug: "real-estate-platform",
      title: "Real Estate Platform",
      subtitle: "Property discovery and agent operations",
      industry: "Real Estate",
      timeline: "12 weeks",
      coverImage: "/images/projects/real-estate.svg",
      problem: "Agents lacked a modern listing platform with inquiry routing and inventory control.",
      solution:
        "Designed a real estate platform with listings, inquiry CRM, agent dashboards, and lead distribution.",
      features: ["Property listings", "Agent CRM", "Inquiry routing", "Map search", "Admin CMS"],
      technologies: ["Next.js", "PostgreSQL", "Map APIs", "Cloudflare"],
      results: ["Faster listing updates", "Higher inquiry quality", "Centralized inventory"],
      description: "A premium property platform built for agencies that need brand polish and operational control.",
      gallery: ["/images/projects/real-estate.svg"],
      videos: [],
      pdfs: [],
      featured: true,
      order: 3,
    },
    {
      slug: "manufacturing-erp",
      title: "Manufacturing ERP",
      subtitle: "Inventory, production, and finance in sync",
      industry: "Manufacturing",
      timeline: "20 weeks",
      coverImage: "/images/projects/manufacturing-erp.svg",
      problem: "Production, warehouse, and accounting systems were fragmented.",
      solution:
        "Implemented an ERP covering inventory, purchase, manufacturing, warehouse, and financial reporting.",
      features: ["BOM & production", "Warehouse", "Purchase orders", "Accounting", "Maintenance"],
      technologies: ["Odoo", "PostgreSQL", "Custom Integrations", "Docker"],
      results: ["Reduced stockouts", "Clear production visibility", "Unified financial reporting"],
      description: "An ERP backbone for manufacturing companies ready to scale operations with precision.",
      gallery: ["/images/projects/manufacturing-erp.svg"],
      videos: [],
      pdfs: [],
      featured: true,
      order: 4,
    },
    {
      slug: "marketing-agency-website",
      title: "Marketing Agency Website",
      subtitle: "High-converting agency brand experience",
      industry: "Marketing Agencies",
      timeline: "6 weeks",
      coverImage: "/images/projects/agency-website.svg",
      problem: "The agency needed a premium site that reflected their creative and commercial capability.",
      solution: "Built a cinematic agency website with case studies, service architecture, and lead funnels.",
      features: ["Brand storytelling", "Case study system", "Lead forms", "CMS", "SEO"],
      technologies: ["Next.js", "Framer Motion", "Tailwind CSS", "Vercel"],
      results: ["Stronger brand perception", "More qualified inbound leads"],
      description: "A world-class agency site designed to win enterprise creative and performance retainers.",
      gallery: ["/images/projects/agency-website.svg"],
      videos: [],
      pdfs: [],
      featured: false,
      order: 5,
    },
    {
      slug: "telecom-operations-dashboard",
      title: "Telecommunication Operations Dashboard",
      subtitle: "Real-time network and field operations intelligence",
      industry: "Telecommunication",
      timeline: "16 weeks",
      coverImage: "/images/projects/telecom.svg",
      problem: "Operations leaders lacked a unified view of field performance and SLA metrics.",
      solution: "Delivered an operations dashboard with KPI monitoring, ticketing, and team performance analytics.",
      features: ["Live KPI boards", "Ticket workflows", "SLA tracking", "Field team reports"],
      technologies: ["React", "Node.js", "PostgreSQL", "Charts", "Docker"],
      results: ["Improved SLA adherence", "Faster incident response"],
      description: "An executive and operations command center for telecom service delivery.",
      gallery: ["/images/projects/telecom.svg"],
      videos: [],
      pdfs: [],
      featured: true,
      order: 6,
    },
    {
      slug: "generator-management-system",
      title: "Generator Management System",
      subtitle: "Asset tracking, maintenance, and service logistics",
      industry: "Electrical / Energy",
      timeline: "11 weeks",
      coverImage: "/images/projects/generator.svg",
      problem: "Generator fleets were managed manually with limited maintenance visibility.",
      solution: "Built an asset management system for generators, service schedules, and technician workflows.",
      features: ["Asset registry", "Maintenance schedules", "Service tickets", "Technician app views"],
      technologies: ["Next.js", "Prisma", "PostgreSQL", "WhatsApp Automation"],
      results: ["Fewer missed services", "Better fleet utilization"],
      description: "A specialized operations system for electrical and energy service companies.",
      gallery: ["/images/projects/generator.svg"],
      videos: [],
      pdfs: [],
      featured: false,
      order: 7,
    },
    {
      slug: "inventory-management",
      title: "Inventory Management",
      subtitle: "Warehouse control with actionable stock intelligence",
      industry: "Wholesale / Distribution",
      timeline: "8 weeks",
      coverImage: "/images/projects/inventory.svg",
      problem: "Stock discrepancies and slow replenishment decisions impacted fulfillment.",
      solution: "Created an inventory system with multi-warehouse tracking, alerts, and purchase workflows.",
      features: ["Multi-warehouse", "Stock alerts", "Barcode flows", "Purchase requests"],
      technologies: ["Next.js", "Express.js", "PostgreSQL", "Railway"],
      results: ["Reduced stock variance", "Faster replenishment cycles"],
      description: "Inventory control designed for distributors that need accuracy and speed.",
      gallery: ["/images/projects/inventory.svg"],
      videos: [],
      pdfs: [],
      featured: false,
      order: 8,
    },
    {
      slug: "attendance-system",
      title: "Attendance System",
      subtitle: "Workforce time tracking with HR reporting",
      industry: "Corporate / HR",
      timeline: "5 weeks",
      coverImage: "/images/projects/attendance.svg",
      problem: "HR teams relied on unreliable manual attendance logs.",
      solution: "Delivered a digital attendance system with shift rules, leave, and payroll-ready exports.",
      features: ["Check-in/out", "Shift rules", "Leave management", "HR exports"],
      technologies: ["React", "Node.js", "Prisma", "Supabase Auth"],
      results: ["Accurate payroll inputs", "Lower admin overhead"],
      description: "A clean attendance and HR companion system for growing organizations.",
      gallery: ["/images/projects/attendance.svg"],
      videos: [],
      pdfs: [],
      featured: false,
      order: 9,
    },
    {
      slug: "quotation-system",
      title: "Quotation System",
      subtitle: "Professional proposals with approval workflows",
      industry: "B2B Sales",
      timeline: "7 weeks",
      coverImage: "/images/projects/quotation.svg",
      problem: "Sales teams lost deals due to slow, inconsistent quotation processes.",
      solution: "Built a quotation engine with templates, approvals, versioning, and PDF generation.",
      features: ["Quote templates", "Approvals", "Version history", "PDF export", "CRM sync"],
      technologies: ["Next.js", "TypeScript", "PostgreSQL", "PDF generation"],
      results: ["Shorter sales cycle", "Standardized pricing"],
      description: "A sales-critical system that turns quotations into a controlled revenue process.",
      gallery: ["/images/projects/quotation.svg"],
      videos: [],
      pdfs: [],
      featured: false,
      order: 10,
    },
  ];

  for (const project of projects) {
    await prisma.project.upsert({
      where: { slug: project.slug },
      update: {
        ...project,
        features: JSON.stringify(project.features),
        technologies: JSON.stringify(project.technologies),
        results: JSON.stringify(project.results),
        gallery: JSON.stringify(project.gallery),
        videos: JSON.stringify(project.videos),
        pdfs: JSON.stringify(project.pdfs),
      },
      create: {
        ...project,
        features: JSON.stringify(project.features),
        technologies: JSON.stringify(project.technologies),
        results: JSON.stringify(project.results),
        gallery: JSON.stringify(project.gallery),
        videos: JSON.stringify(project.videos),
        pdfs: JSON.stringify(project.pdfs),
      },
    });
  }

  const caseStudies = [
    {
      slug: "ata-crm-transformation",
      title: "Transforming Sales Operations with ATA CRM",
      clientName: "ATA Group",
      industry: "Corporate Services",
      coverImage: "/images/projects/ata-crm.svg",
      clientProblem:
        "Sales, quotations, commissions, and attendance were fragmented across tools, creating reporting delays and revenue leakage.",
      businessAnalysis:
        "We mapped the full revenue cycle — lead intake, qualification, quotation, closing, fulfillment handoff, and commission settlement — and identified process gaps that technology alone could not solve.",
      solution:
        "Designed and launched a custom CRM ecosystem with role-based workflows, dashboards, and automation that mirrored the company's real operating model.",
      implementation:
        "Discovery workshops, process redesign, UI/UX system design, iterative development, staff training, and phased rollout across departments.",
      businessImpact:
        "Leadership gained real-time sales visibility. Teams moved faster with standardized quotations. Finance received reliable commission data.",
      results: [
        "42% faster quote cycle",
        "Single source of truth for pipeline",
        "Automated commission reports",
        "Higher team accountability",
      ],
      screenshots: ["/images/projects/ata-crm.svg"],
      featured: true,
      order: 1,
    },
    {
      slug: "manufacturing-digital-core",
      title: "Building a Digital Core for Manufacturing",
      clientName: "Industrial Manufacturer",
      industry: "Manufacturing",
      coverImage: "/images/projects/manufacturing-erp.svg",
      clientProblem:
        "Production planning, inventory, and accounting were disconnected, causing delays and inaccurate costing.",
      businessAnalysis:
        "Operational bottlenecks were concentrated between warehouse replenishment, shop-floor execution, and finance reconciliation.",
      solution:
        "Implemented an integrated ERP covering inventory, purchase, manufacturing, warehouse, and accounting with executive reporting.",
      implementation:
        "Process blueprinting, master data cleanup, ERP configuration, custom reports, user training, and go-live support.",
      businessImpact:
        "The company gained predictable production scheduling and trustworthy inventory/financial reporting.",
      results: [
        "Reduced stockouts",
        "Clear production KPIs",
        "Unified financial visibility",
      ],
      screenshots: ["/images/projects/manufacturing-erp.svg"],
      featured: true,
      order: 2,
    },
    {
      slug: "telecom-ops-intelligence",
      title: "Operations Intelligence for Telecom",
      clientName: "Telecom Operator Partner",
      industry: "Telecommunication",
      coverImage: "/images/projects/telecom.svg",
      clientProblem:
        "Field operations lacked a command center for SLA performance and ticket resolution.",
      businessAnalysis:
        "Incidents were tracked inconsistently, making it difficult to prioritize work and measure team performance.",
      solution:
        "Built a telecommunication operations dashboard with live KPIs, ticket workflows, and SLA analytics.",
      implementation:
        "Data model design, dashboard UX, backend APIs, role permissions, and staged deployment for operations teams.",
      businessImpact:
        "Managers can now intervene earlier, allocate teams smarter, and prove SLA performance with confidence.",
      results: ["Improved SLA adherence", "Faster incident response", "Clear field performance visibility"],
      screenshots: ["/images/projects/telecom.svg"],
      featured: true,
      order: 3,
    },
  ];

  for (const study of caseStudies) {
    await prisma.caseStudy.upsert({
      where: { slug: study.slug },
      update: {
        ...study,
        results: JSON.stringify(study.results),
        screenshots: JSON.stringify(study.screenshots),
      },
      create: {
        ...study,
        results: JSON.stringify(study.results),
        screenshots: JSON.stringify(study.screenshots),
      },
    });
  }

  const technologies = [
    { name: "React", category: "Frontend", order: 1 },
    { name: "Next.js", category: "Frontend", order: 2 },
    { name: "TypeScript", category: "Frontend", order: 3 },
    { name: "Tailwind CSS", category: "Frontend", order: 4 },
    { name: "Node.js", category: "Backend", order: 5 },
    { name: "Express.js", category: "Backend", order: 6 },
    { name: "Prisma", category: "Backend", order: 7 },
    { name: "PostgreSQL", category: "Backend", order: 8 },
    { name: "Supabase", category: "Backend", order: 9 },
    { name: "Authentication", category: "Backend", order: 10 },
    { name: "Docker", category: "Cloud", order: 11 },
    { name: "Railway", category: "Cloud", order: 12 },
    { name: "Vercel", category: "Cloud", order: 13 },
    { name: "Cloudflare", category: "Cloud", order: 14 },
    { name: "GitHub", category: "Cloud", order: 15 },
    { name: "OpenAI", category: "AI", order: 16 },
    { name: "Claude", category: "AI", order: 17 },
    { name: "Gemini", category: "AI", order: 18 },
    { name: "Make.com", category: "AI", order: 19 },
    { name: "n8n", category: "AI", order: 20 },
  ];

  await prisma.technology.deleteMany();
  await prisma.technology.createMany({ data: technologies });

  const clients = [
    { name: "ATA Group", industry: "Corporate", logo: "/images/clients/client-1.svg", order: 1 },
    { name: "Gulf Build Co.", industry: "Construction", logo: "/images/clients/client-2.svg", order: 2 },
    { name: "MediCare Plus", industry: "Medical", logo: "/images/clients/client-3.svg", order: 3 },
    { name: "Nova Estates", industry: "Real Estate", logo: "/images/clients/client-4.svg", order: 4 },
    { name: "Volt Electric", industry: "Electrical", logo: "/images/clients/client-5.svg", order: 5 },
    { name: "SignalTel", industry: "Telecom", logo: "/images/clients/client-6.svg", order: 6 },
    { name: "Forge Manufacturing", industry: "Manufacturing", logo: "/images/clients/client-7.svg", order: 7 },
    { name: "Pulse Agency", industry: "Marketing", logo: "/images/clients/client-8.svg", order: 8 },
  ];

  await prisma.client.deleteMany();
  await prisma.client.createMany({ data: clients });

  const testimonials = [
    {
      clientName: "Omar Al Hashimi",
      clientRole: "CEO",
      company: "ATA Group",
      companyLogo: "/images/clients/client-1.svg",
      clientPhoto: "/images/avatars/avatar-1.svg",
      review:
        "Mahmoud didn't deliver a website — he delivered a business operating system. Our sales, quotations, and team performance finally live in one place.",
      rating: 5,
      order: 1,
    },
    {
      clientName: "Sara Benton",
      clientRole: "Operations Director",
      company: "Forge Manufacturing",
      companyLogo: "/images/clients/client-7.svg",
      clientPhoto: "/images/avatars/avatar-2.svg",
      review:
        "The ERP rollout was precise, strategic, and practical. We now have inventory, production, and reporting working as one connected system.",
      rating: 5,
      order: 2,
    },
    {
      clientName: "Khalid Rahman",
      clientRole: "Founder",
      company: "Nova Estates",
      companyLogo: "/images/clients/client-4.svg",
      clientPhoto: "/images/avatars/avatar-3.svg",
      review:
        "Premium thinking from strategy to execution. The real estate platform elevated our brand and tightened our lead operations.",
      rating: 5,
      order: 3,
    },
    {
      clientName: "Lina Farouk",
      clientRole: "Marketing Director",
      company: "Pulse Agency",
      companyLogo: "/images/clients/client-8.svg",
      clientPhoto: "/images/avatars/avatar-4.svg",
      review:
        "Rare combination of technical depth and commercial mindset. Our digital presence and lead systems finally feel enterprise-grade.",
      rating: 5,
      order: 4,
    },
  ];

  await prisma.testimonial.deleteMany();
  await prisma.testimonial.createMany({ data: testimonials });

  const processSteps = [
    { title: "Discovery", description: "Understand business goals, constraints, and growth priorities.", icon: "Search", order: 1 },
    { title: "Research", description: "Analyze operations, competitors, users, and market dynamics.", icon: "Microscope", order: 2 },
    { title: "Planning", description: "Define architecture, roadmap, KPIs, and delivery milestones.", icon: "Map", order: 3 },
    { title: "Wireframes", description: "Structure information architecture and user journeys.", icon: "LayoutTemplate", order: 4 },
    { title: "UI Design", description: "Craft a premium visual system that communicates trust and authority.", icon: "Palette", order: 5 },
    { title: "Development", description: "Build robust systems with clean architecture and scalable code.", icon: "Code2", order: 6 },
    { title: "Testing", description: "Validate quality, performance, security, and business workflows.", icon: "ShieldCheck", order: 7 },
    { title: "Deployment", description: "Launch with production-grade infrastructure and monitoring.", icon: "Rocket", order: 8 },
    { title: "Support", description: "Iterate, optimize, and evolve the system as the business grows.", icon: "LifeBuoy", order: 9 },
  ];

  await prisma.processStep.deleteMany();
  await prisma.processStep.createMany({ data: processSteps });

  const blogs = [
    {
      slug: "crm-as-a-growth-system",
      title: "Why CRM Should Be Treated as a Growth System",
      excerpt: "A CRM is not a contact book — it is the operating system of revenue.",
      category: "CRM",
      coverImage: "/images/blog/crm.svg",
      content: `Modern companies do not lose deals because they lack talent. They lose deals because the revenue process is fragmented.

A well-designed CRM connects lead capture, qualification, quotation, closing, and after-sales into one measurable system.

When leadership can see pipeline health in real time, teams move with clarity — and growth becomes operational, not accidental.`,
      tags: ["CRM", "Sales", "Operations"],
    },
    {
      slug: "erp-for-midsize-manufacturers",
      title: "ERP for Mid-Size Manufacturers: Where to Start",
      excerpt: "The right ERP sequence creates operational confidence before full complexity.",
      category: "ERP",
      coverImage: "/images/blog/erp.svg",
      content: `Manufacturers often jump into ERP too broadly and too early.

Start with inventory accuracy, purchase control, and production visibility. Then connect accounting and reporting once the operational core is stable.

This staged approach reduces risk and increases adoption across teams.`,
      tags: ["ERP", "Manufacturing", "Operations"],
    },
    {
      slug: "ai-automation-in-operations",
      title: "Practical AI Automation for Business Operations",
      excerpt: "AI creates value when it removes friction from real workflows.",
      category: "AI",
      coverImage: "/images/blog/ai.svg",
      content: `The highest ROI AI projects are rarely chatbots alone.

They are workflow automations: lead qualification, WhatsApp follow-ups, report generation, document processing, and internal routing.

Combine LLMs with tools like Make.com and n8n to turn repetitive work into reliable systems.`,
      tags: ["AI", "Automation", "Productivity"],
    },
    {
      slug: "digital-transformation-for-ceos",
      title: "Digital Transformation for CEOs: A Practical Framework",
      excerpt: "Transformation succeeds when technology follows business architecture.",
      category: "Digital Transformation",
      coverImage: "/images/blog/transformation.svg",
      content: `Digital transformation is not a website redesign project.

It is the redesign of how a company sells, operates, measures, and scales.

Start with clarity: What decisions are slow? Where does data break? Which processes create revenue leakage? Then build systems that close those gaps.`,
      tags: ["Strategy", "Leadership", "Digital Transformation"],
    },
    {
      slug: "performance-marketing-systems",
      title: "From Campaigns to Marketing Systems",
      excerpt: "Campaigns create spikes. Systems create compounding demand.",
      category: "Marketing",
      coverImage: "/images/blog/marketing.svg",
      content: `Paid ads can generate leads quickly, but without CRM integration, funnel design, and content architecture, spend becomes noise.

The winning model is a marketing system: acquisition, qualification, nurture, conversion, and retention — measured end to end.`,
      tags: ["Marketing", "Funnels", "Lead Generation"],
    },
    {
      slug: "business-automation-roadmap",
      title: "A 90-Day Business Automation Roadmap",
      excerpt: "Automate the bottlenecks that slow sales and operations first.",
      category: "Business Automation",
      coverImage: "/images/blog/automation.svg",
      content: `In 90 days, most companies can automate high-friction workflows without disrupting the business.

Week 1-3: map processes. Week 4-6: automate lead handling and internal notifications. Week 7-9: connect CRM/ERP reporting. Week 10-12: refine with AI agents and quality checks.`,
      tags: ["Automation", "Operations", "Roadmap"],
    },
  ];

  for (const post of blogs) {
    await prisma.blogPost.upsert({
      where: { slug: post.slug },
      update: {
        ...post,
        tags: JSON.stringify(post.tags),
      },
      create: {
        ...post,
        tags: JSON.stringify(post.tags),
      },
    });
  }

  const experience = [
    {
      title: "Digital Transformation Consultant",
      organization: "Independent Practice",
      description: "Advising and building digital ecosystems for companies across UAE and regional markets.",
      startYear: "2018",
      endYear: "Present",
      type: "experience",
      order: 1,
    },
    {
      title: "CRM & ERP Solutions Architect",
      organization: "Enterprise Clients",
      description: "Designed and delivered custom CRM/ERP platforms for sales, manufacturing, and operations teams.",
      startYear: "2019",
      endYear: "Present",
      type: "experience",
      order: 2,
    },
    {
      title: "Marketing Systems Strategist",
      organization: "Growth Partnerships",
      description: "Built acquisition funnels, paid media systems, and conversion infrastructure for B2B brands.",
      startYear: "2017",
      endYear: "Present",
      type: "experience",
      order: 3,
    },
    {
      title: "B.Sc. Information Systems",
      organization: "University",
      description: "Foundations in software systems, databases, and business information architecture.",
      startYear: "2012",
      endYear: "2016",
      type: "education",
      order: 4,
    },
  ];

  await prisma.experience.deleteMany();
  await prisma.experience.createMany({ data: experience });

  const certificates = [
    { title: "Digital Transformation Strategy", issuer: "Professional Program", year: "2023", image: "/images/certificates/cert-1.svg", order: 1 },
    { title: "Advanced CRM Architecture", issuer: "Systems Institute", year: "2022", image: "/images/certificates/cert-2.svg", order: 2 },
    { title: "ERP Implementation Specialist", issuer: "Enterprise Academy", year: "2021", image: "/images/certificates/cert-3.svg", order: 3 },
    { title: "Performance Marketing Mastery", issuer: "Growth School", year: "2020", image: "/images/certificates/cert-4.svg", order: 4 },
  ];

  await prisma.certificate.deleteMany();
  await prisma.certificate.createMany({ data: certificates });

  const skills = [
    { name: "Digital Transformation Strategy", category: "Strategy", level: 96, order: 1 },
    { name: "CRM Architecture", category: "Systems", level: 95, order: 2 },
    { name: "ERP Consulting", category: "Systems", level: 92, order: 3 },
    { name: "Full-Stack Development", category: "Technology", level: 94, order: 4 },
    { name: "Marketing Systems", category: "Growth", level: 90, order: 5 },
    { name: "AI Automation", category: "Technology", level: 91, order: 6 },
    { name: "Operations Design", category: "Strategy", level: 93, order: 7 },
    { name: "Enterprise UX", category: "Design", level: 88, order: 8 },
  ];

  await prisma.skill.deleteMany();
  await prisma.skill.createMany({ data: skills });

  console.log("Seed completed successfully.");
  console.log("Admin login: admin@mahmoudatef.com / admin123");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
