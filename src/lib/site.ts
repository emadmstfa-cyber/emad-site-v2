export const siteConfig = {
  name: "Emad Abdullah Almustafa",
  legalName: "Emad Abdullah Almustafa",
  handle: "@emadmstfa",
  domain: "https://emadmstfa.com",
  url: "https://emadmstfa.com",
  title: "Emad Abdullah Almustafa — Managing Director – Marketing, WE Marketing",
  description:
    "Emad Abdullah Almustafa — Managing Director – Marketing, WE Marketing. Founder, MarketPilot. 12+ years (2013 – present). Digital Growth Consultant × AI Automation Specialist × Technology Founder × Marketing Executive. I build growth, automation and monitoring systems that turn marketing, data and AI into measurable business outcomes.",
  locale: "en",
  ogImage: "/og-image.jpg",
  social: {
    linkedin: "https://www.linkedin.com/in/emadmstfa",
    x: "https://x.com/emadmstfa",
    instagram: "https://instagram.com/emadmstfa",
    github: "https://github.com/emadmstfa",
  },
  contact: {
    emailPlaceholder: "hello@emadmstfa.com",
  },
  /**
   * رقم WhatsApp | WhatsApp number
   * المصدر: الرقم المستخدم فعليًا في مشاريع Emad ومراسلاته الرسمية
   * (+966 570 250 760) — لم يُخترع أي رقم.
   */
  whatsapp: {
    number: "966570250760",
    display: "+966 570 250 760",
  },
  /**
   * منصات المشاريع | Project platforms
   * روابط رسمية مؤكدة فقط — لا روابط مُخترعة.
   */
  platforms: {
    marketpilot: "https://newmarketpilot.com",
    damascus: "https://damascusdc.net",
  },
} as const;

/**
 * محتوى الموقع صار من مصدرين فقط | Site content now lives in two places only:
 *  - src/lib/i18n.ts     → كل نصوص الواجهة (EN + AR) ومصفوفات الخبرات والإحصاءات
 *  - src/lib/clients.ts  → كل بيانات العملاء والمشاريع (EN + AR)
 *
 * لا تكرر المحتوى هنا. | Do not duplicate content here.
 */
export { clients, caseStudies } from "@/lib/clients";
export type { Client, CaseStudy, ClientMetric } from "@/lib/clients";
