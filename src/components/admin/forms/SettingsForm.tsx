"use client";

import { useState } from "react";
import { FormField } from "@/components/admin/FormField";
import { TextAreaField } from "@/components/admin/TextAreaField";
import { FormActions } from "@/components/admin/FormActions";

type SettingsFormProps = {
  initial: Record<string, unknown>;
};

export function SettingsForm({ initial }: SettingsFormProps) {
  const [siteName, setSiteName] = useState(String(initial.siteName ?? ""));
  const [tagline, setTagline] = useState(String(initial.tagline ?? ""));
  const [heroHeadline, setHeroHeadline] = useState(String(initial.heroHeadline ?? ""));
  const [heroSubheadline, setHeroSubheadline] = useState(String(initial.heroSubheadline ?? ""));
  const [aboutBio, setAboutBio] = useState(String(initial.aboutBio ?? ""));
  const [email, setEmail] = useState(String(initial.email ?? ""));
  const [phone, setPhone] = useState(String(initial.phone ?? ""));
  const [whatsapp, setWhatsapp] = useState(String(initial.whatsapp ?? ""));
  const [linkedin, setLinkedin] = useState(String(initial.linkedin ?? ""));
  const [github, setGithub] = useState(String(initial.github ?? ""));
  const [location, setLocation] = useState(String(initial.location ?? ""));
  const [mapEmbedUrl, setMapEmbedUrl] = useState(String(initial.mapEmbedUrl ?? ""));
  const [projectsCount, setProjectsCount] = useState(Number(initial.projectsCount ?? 0));
  const [clientsCount, setClientsCount] = useState(Number(initial.clientsCount ?? 0));
  const [crmCount, setCrmCount] = useState(Number(initial.crmCount ?? 0));
  const [erpCount, setErpCount] = useState(Number(initial.erpCount ?? 0));
  const [campaignsCount, setCampaignsCount] = useState(Number(initial.campaignsCount ?? 0));
  const [websitesCount, setWebsitesCount] = useState(Number(initial.websitesCount ?? 0));
  const [yearsExperience, setYearsExperience] = useState(Number(initial.yearsExperience ?? 0));

  const payload = {
    siteName,
    tagline,
    heroHeadline,
    heroSubheadline,
    aboutBio,
    email,
    phone,
    whatsapp,
    linkedin,
    github,
    location,
    mapEmbedUrl,
    projectsCount,
    clientsCount,
    crmCount,
    erpCount,
    campaignsCount,
    websitesCount,
    yearsExperience,
  };

  return (
    <form className="space-y-8">
      <div className="glass rounded-2xl p-6 space-y-5">
        <h2 className="text-lg font-semibold text-white">Site Copy</h2>
        <div className="grid gap-5 md:grid-cols-2">
          <FormField label="Site Name" name="siteName" value={siteName} onChange={setSiteName} />
          <FormField label="Tagline" name="tagline" value={tagline} onChange={setTagline} />
        </div>
        <TextAreaField label="Hero Headline" name="heroHeadline" value={heroHeadline} onChange={setHeroHeadline} rows={2} />
        <TextAreaField label="Hero Subheadline" name="heroSubheadline" value={heroSubheadline} onChange={setHeroSubheadline} rows={3} />
        <TextAreaField label="About Bio" name="aboutBio" value={aboutBio} onChange={setAboutBio} rows={6} />
      </div>

      <div className="glass rounded-2xl p-6 space-y-5">
        <h2 className="text-lg font-semibold text-white">Contact</h2>
        <div className="grid gap-5 md:grid-cols-2">
          <FormField label="Email" name="email" value={email} onChange={setEmail} />
          <FormField label="Phone" name="phone" value={phone} onChange={setPhone} />
          <FormField label="WhatsApp" name="whatsapp" value={whatsapp} onChange={setWhatsapp} />
          <FormField label="Location" name="location" value={location} onChange={setLocation} />
          <FormField label="LinkedIn" name="linkedin" value={linkedin} onChange={setLinkedin} />
          <FormField label="GitHub" name="github" value={github} onChange={setGithub} />
        </div>
        <TextAreaField label="Map Embed URL" name="mapEmbedUrl" value={mapEmbedUrl} onChange={setMapEmbedUrl} rows={2} />
      </div>

      <div className="glass rounded-2xl p-6 space-y-5">
        <h2 className="text-lg font-semibold text-white">Stats Counters</h2>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          <FormField label="Projects" name="projectsCount" type="number" value={projectsCount} onChange={(v) => setProjectsCount(Number(v))} />
          <FormField label="Clients" name="clientsCount" type="number" value={clientsCount} onChange={(v) => setClientsCount(Number(v))} />
          <FormField label="CRM Systems" name="crmCount" type="number" value={crmCount} onChange={(v) => setCrmCount(Number(v))} />
          <FormField label="ERP Systems" name="erpCount" type="number" value={erpCount} onChange={(v) => setErpCount(Number(v))} />
          <FormField label="Campaigns" name="campaignsCount" type="number" value={campaignsCount} onChange={(v) => setCampaignsCount(Number(v))} />
          <FormField label="Websites" name="websitesCount" type="number" value={websitesCount} onChange={(v) => setWebsitesCount(Number(v))} />
          <FormField label="Years Experience" name="yearsExperience" type="number" value={yearsExperience} onChange={(v) => setYearsExperience(Number(v))} />
        </div>
      </div>

      <FormActions apiPath="/api/admin/settings" method="PUT" redirectTo="/admin/settings" payload={payload} />
    </form>
  );
}
