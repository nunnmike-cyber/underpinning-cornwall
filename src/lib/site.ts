export const SITE_URL = "https://underpinningcornwall.co.uk";
export const SITE_NAME = "Underpinning Cornwall";
export const SITE_EMAIL = "enquiries@underpinningcornwall.co.uk";
export const SITE_TAGLINE =
  "Specialist underpinning and subsidence repair enquiries across Cornwall";

export const DEFAULT_WEB3FORMS_ACCESS_KEY = "3f3be44b-a34e-43b2-b754-e293be24a8db";

export function getWeb3FormsAccessKey(): string {
  return process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY || DEFAULT_WEB3FORMS_ACCESS_KEY;
}

export const NAV = [
  { href: "/services", label: "Services" },
  { href: "/areas", label: "Areas" },
  { href: "/guides", label: "Guides" },
  { href: "/get-a-quote", label: "Get a quote" },
] as const;

export function getPublicPhone(): string | null {
  const value = process.env.NEXT_PUBLIC_PHONE_NUMBER?.trim() ?? "";
  return value === "" ? null : value;
}

export function absoluteUrl(path: string): string {
  if (path === "/") return SITE_URL;
  return `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
}
