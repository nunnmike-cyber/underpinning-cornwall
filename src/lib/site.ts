export const SITE_URL = "https://underpinningcornwall.co.uk";
export const SITE_NAME = "Underpinning Cornwall";
export const SITE_TAGLINE =
  "Specialist underpinning and subsidence repair enquiries across Cornwall";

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
