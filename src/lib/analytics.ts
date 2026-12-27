export const DEFAULT_GA_MEASUREMENT_ID = "G-LJ6R1R0NYC";

const GA_MEASUREMENT_ID_PATTERN = /^G-[A-Z0-9]+$/i;

export type GenerateLeadParams = {
  form_location: string;
  service_type: string;
  property_type: string;
};

type GtagCommand = "js" | "config" | "event" | "set";

type Gtag = {
  (command: "js", date: Date): void;
  (command: "config", targetId: string, config?: Record<string, unknown>): void;
  (command: "event", eventName: string, params?: Record<string, unknown>): void;
  (command: GtagCommand, ...args: unknown[]): void;
};

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: Gtag;
  }
}

export function getGaMeasurementId(): string {
  const fromEnv = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID?.trim() ?? "";
  if (fromEnv && GA_MEASUREMENT_ID_PATTERN.test(fromEnv)) {
    return fromEnv;
  }
  return DEFAULT_GA_MEASUREMENT_ID;
}

function ensureGtag(): Gtag | null {
  if (typeof window === "undefined") return null;

  window.dataLayer = window.dataLayer ?? [];
  if (typeof window.gtag !== "function") {
    window.gtag = ((...args: unknown[]) => {
      window.dataLayer?.push(args);
    }) as Gtag;
  }
  return window.gtag;
}

export function trackGenerateLead(params: GenerateLeadParams): void {
  const gtag = ensureGtag();
  if (!gtag) return;

  gtag("event", "generate_lead", {
    form_location: params.form_location,
    service_type: params.service_type,
    property_type: params.property_type,
  });
}
