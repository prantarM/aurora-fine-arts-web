export interface PhoneNumberEntry {
  display: string;
  href: string;
  isPrimary?: boolean;
}

export const SITE_URL = "https://www.aurorafinearts.com";
export const SITE_NAME = "Aurora Fine Arts";
export const FOUNDING_YEAR = 1992;
export const LEGACY_YEARS_LABEL = "30+";
export const LOCALITY = "Bamunimaidam";
export const PUBLIC_EMAIL = "aurorafinearts14@gmail.com";
export const BUSINESS_HOURS = "Mon to Sat, 9:30 AM to 6:30 PM";
export const GBP_MAPS_URL = "https://maps.app.goo.gl/JiLHjk98qQ97Tgjn8";
export const PLUS_CODE = "5QPQ+62 Guwahati, Assam";
export const PRIMARY_WHATSAPP_URL = "https://wa.me/917002034353";
export const OG_IMAGE_PATH = "/images/home/01-offset-printing-1200w.webp";

export const FLAGSHIP_PRESSES = [
  "Komori Lithrone GL-437 (640 × 940 mm)",
  "Komori Enthrone (530 × 750 mm)",
] as const;

export const PHONE_NUMBERS: readonly PhoneNumberEntry[] = [
  { display: "+91 70020 34353", href: "tel:+917002034353", isPrimary: true },
  { display: "+91 98540 72352", href: "tel:+919854072352" },
  { display: "+91 98540 03205", href: "tel:+919854003205" },
  { display: "+91 98542 67112", href: "tel:+919854267112" },
] as const;
