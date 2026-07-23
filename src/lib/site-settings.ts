import { prisma } from "@/lib/prisma";
import { SITE } from "@/lib/constants";

const DEFAULT_HERO = {
  headline: "Building Powerful Digital Systems\nfor Modern Businesses.",
  subheadline:
    "I help companies increase sales, automate operations, and improve productivity through Websites, CRM Systems, ERP Solutions, and AI Automation.",
};

export async function getSiteSettings() {
  const settings = await prisma.siteSettings.findUnique({ where: { id: "main" } });

  return {
    siteName: settings?.siteName ?? SITE.name,
    tagline: settings?.tagline ?? SITE.title,
    heroHeadline: settings?.heroHeadline ?? DEFAULT_HERO.headline,
    heroSubheadline: settings?.heroSubheadline ?? DEFAULT_HERO.subheadline,
    aboutBio: settings?.aboutBio ?? "",
    email: settings?.email ?? SITE.email,
    phone: settings?.phone ?? SITE.whatsapp,
    whatsapp: settings?.whatsapp ?? SITE.whatsapp,
    linkedin: settings?.linkedin ?? SITE.linkedin,
    github: settings?.github ?? SITE.github,
    location: settings?.location ?? SITE.location,
    mapEmbedUrl: settings?.mapEmbedUrl ?? "",
    seoTitle: settings?.seoTitle ?? `${SITE.name} | Digital Transformation Consultant`,
    seoDescription:
      settings?.seoDescription ??
      "Premium digital transformation consulting — websites, CRM, ERP, AI automation, and marketing systems for modern businesses.",
    seoKeywords: settings?.seoKeywords ?? "digital transformation, CRM, ERP, AI automation, UAE",
    ogImage: settings?.ogImage ?? "",
    projectsCount: settings?.projectsCount ?? 48,
    clientsCount: settings?.clientsCount ?? 32,
    crmCount: settings?.crmCount ?? 14,
    erpCount: settings?.erpCount ?? 8,
    campaignsCount: settings?.campaignsCount ?? 60,
    websitesCount: settings?.websitesCount ?? 40,
    yearsExperience: settings?.yearsExperience ?? 8,
  };
}

export type SiteSettingsData = Awaited<ReturnType<typeof getSiteSettings>>;

export function getStatsFromSettings(settings: SiteSettingsData) {
  return [
    { value: settings.projectsCount, label: "Projects Delivered" },
    { value: settings.clientsCount, label: "Clients Served" },
    { value: settings.crmCount, label: "CRM Systems" },
    { value: settings.erpCount, label: "ERP Solutions" },
    { value: settings.campaignsCount, label: "Campaigns" },
    { value: settings.websitesCount, label: "Websites Built" },
    { value: settings.yearsExperience, suffix: "+", label: "Years Experience" },
  ];
}
