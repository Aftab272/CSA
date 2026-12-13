import React, { createContext, useContext, useState, useEffect } from 'react';

type SectionVisibility = {
  newsletter: boolean;
  quicklinks: boolean;
  services: boolean;
  contact: boolean;
  social: boolean;
  legal: boolean;
};

type FooterData = {
  logoUrl: string | null;
  description: string;
  quickLinks: { id: string; label: string; url: string }[];
  services: { id: string; label: string; url: string }[];
  courses: { id: string; label: string; url: string }[];
  projects: { id: string; label: string; url: string }[];
  legalLinks: { id: string; label: string; url: string }[];
  contactInfo: { email: string; phone: string; address: string; hours: string };
  socialLinks: { id: string; platform: string; url: string; enabled: boolean; iconName: string }[];
  copyrightText: string;
  sections: SectionVisibility;
};

const defaultFooterData: FooterData = {
  logoUrl: '',
  description: "We are a creative digital agency providing modern web solutions to help your business grow online.",
  quickLinks: [
    { id: '1', label: 'Home', url: '/' },
    { id: '2', label: 'About', url: '/about' },
    { id: '3', label: 'Services', url: '/services' },
    { id: '4', label: 'Projects', url: '/projects' },
    { id: '5', label: 'Our Team', url: '/team' },
    { id: '6', label: 'Blog', url: '/blog' },
    { id: '7', label: 'Contact', url: '/contact' },
  ],
  services: [
    { id: '1', label: 'Web Development', url: '/services' },
    { id: '2', label: 'UI/UX Design', url: '/services' },
    { id: '3', label: 'Digital Marketing', url: '/services' },
    { id: '4', label: 'Branding', url: '/services' },
  ],
  courses: [
    { id: '1', label: 'Frontend Mastery', url: '/courses' },
    { id: '2', label: 'Backend Architecture', url: '/courses' },
    { id: '3', label: 'UI/UX Fundamentals', url: '/courses' },
    { id: '4', label: 'Full Stack Development', url: '/courses' },
  ],
  projects: [
    { id: '1', label: 'E-commerce', url: '/projects' },
    { id: '2', label: 'Corporate', url: '/projects' },
    { id: '3', label: 'Startups', url: '/projects' },
    { id: '4', label: 'Education', url: '/projects' },
  ],
  legalLinks: [
    { id: '1', label: 'Privacy Policy', url: '/privacy-policy' },
    { id: '2', label: 'Terms of Service', url: '/terms-and-conditions' },
    { id: '3', label: 'Cookie Policy', url: '/cookie-policy' },
  ],
  contactInfo: {
    email: 'creativestackagency513@gmail.com',
    phone: '+92 302 7434569',
    address: 'Pakistan & Global Remote',
    hours: 'Mon - Fri: 9:00 AM - 6:00 PM PKT (UTC+5), Sat: 10:00 AM - 4:00 PM PKT (UTC+5)',
  },
  socialLinks: [
    { id: '1', platform: 'Facebook', url: 'https://www.facebook.com/people/Creative-Stack-Agency/61590618728298/', enabled: true, iconName: 'facebook' },
    { id: '2', platform: 'Instagram', url: 'https://www.instagram.com/creativestackagency', enabled: true, iconName: 'instagram' },
    { id: '3', platform: 'TikTok', url: 'https://www.tiktok.com/@creative.stack.ag', enabled: true, iconName: 'tiktok' },
    { id: '4', platform: 'LinkedIn', url: 'https://www.linkedin.com/in/m-aftab-akram-3a297b407', enabled: true, iconName: 'linkedin' },
    { id: '5', platform: 'GitHub', url: 'https://github.com/Aftab272', enabled: true, iconName: 'github' },
    { id: '6', platform: 'WhatsApp', url: 'https://wa.me/923027434569', enabled: true, iconName: 'whatsapp' },
  ],
  copyrightText: '© {year} Creative Stack Agency. All Rights Reserved.',
  sections: {
    newsletter: false,
    quicklinks: true,
    services: true,
    contact: true,
    social: true,
    legal: true,
  },
};

type SeoData = {
  siteTitle: string;
  metaDescription: string;
  metaKeywords: string;
};

const defaultSeoData: SeoData = {
  siteTitle: 'Creative Stack Agency | Modern Digital Solutions',
  metaDescription: 'Creative Stack Agency is a 14-member Pakistan-based team building websites, web apps, Shopify and WordPress stores, UI/UX, SEO and digital marketing for clients worldwide.',
  metaKeywords: 'web development, software engineering, digital marketing, AI automation, branding, UI/UX design, mobile apps'
};

type AdminContextType = {
  footerData: FooterData;
  setFooterData: React.Dispatch<React.SetStateAction<FooterData>>;
  seoData: SeoData;
  setSeoData: React.Dispatch<React.SetStateAction<SeoData>>;
};

// Official agency links (provided by Aftab, 13 Dec 2026). These always win over
// stale saved footer data so old handles never resurface from localStorage.
const OFFICIAL_SOCIAL_URLS: Record<string, string> = {
  facebook: 'https://www.facebook.com/people/Creative-Stack-Agency/61590618728298/',
  instagram: 'https://www.instagram.com/creativestackagency',
  tiktok: 'https://www.tiktok.com/@creative.stack.ag',
  linkedin: 'https://www.linkedin.com/in/m-aftab-akram-3a297b407',
  github: 'https://github.com/Aftab272',
  whatsapp: 'https://wa.me/923027434569',
};

const normalizeFooterData = (data: FooterData): FooterData => {
  const seen = new Set<string>();
  const socialLinks = (data.socialLinks || []).map((link) => {
    const key = `${link.iconName || ''} ${link.platform || ''}`.toLowerCase();
    const officialKey = Object.keys(OFFICIAL_SOCIAL_URLS).find((k) => key.includes(k));
    if (officialKey) {
      seen.add(officialKey);
      return { ...link, url: OFFICIAL_SOCIAL_URLS[officialKey], iconName: link.iconName || officialKey };
    }
    return link;
  });
  for (const fallback of defaultFooterData.socialLinks) {
    if (!seen.has(fallback.iconName)) socialLinks.push(fallback);
  }
  return {
    ...data,
    socialLinks,
    contactInfo: {
      ...data.contactInfo,
      phone:
        !data.contactInfo?.phone || data.contactInfo.phone.includes('000-0000')
          ? defaultFooterData.contactInfo.phone
          : data.contactInfo.phone,
    },
  };
};

const AdminContext = createContext<AdminContextType | undefined>(undefined);

export function AdminProvider({ children }: { children: React.ReactNode }) {
  const [footerData, setFooterData] = useState<FooterData>(() => {
    const saved = localStorage.getItem('csa_footer_data');
    if (saved) {
      try {
        return normalizeFooterData({ ...defaultFooterData, ...JSON.parse(saved) });
      } catch (e) {
        return defaultFooterData;
      }
    }
    return defaultFooterData;
  });

  const [seoData, setSeoData] = useState<SeoData>(() => {
    const saved = localStorage.getItem('csa_seo_data');
    if (saved) {
      try {
        return { ...defaultSeoData, ...JSON.parse(saved) };
      } catch (e) {
        return defaultSeoData;
      }
    }
    return defaultSeoData;
  });

  useEffect(() => {
    localStorage.setItem('csa_footer_data', JSON.stringify(footerData));
  }, [footerData]);

  useEffect(() => {
    localStorage.setItem('csa_seo_data', JSON.stringify(seoData));
  }, [seoData]);

  return (
    <AdminContext.Provider value={{ footerData, setFooterData, seoData, setSeoData }}>
      {children}
    </AdminContext.Provider>
  );
}

export function useAdmin() {
  const context = useContext(AdminContext);
  if (context === undefined) {
    throw new Error('useAdmin must be used within an AdminProvider');
  }
  return context;
}
