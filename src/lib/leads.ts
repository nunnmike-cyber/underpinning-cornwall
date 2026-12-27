import { randomUUID } from "node:crypto";
import { z } from "zod";
import { sql } from "@/lib/db";

const leadSchema = z.object({
  name: z.string().trim().min(2).max(80),
  email: z.string().trim().email().max(120),
  phone: z.string().trim().max(30).optional().or(z.literal("")),
  location: z.string().trim().min(2).max(80),
  propertyType: z.string().trim().min(2).max(60),
  service: z.string().trim().min(2).max(80),
  description: z.string().trim().min(10).max(2000),
  consent: z.literal(true),
  companyWebsite: z.string().optional(),
  sourcePath: z.string().trim().max(200).optional(),
});

export type LeadInput = z.infer<typeof leadSchema>;

const recentByKey = new Map<string, number[]>();

export function parseLead(body: unknown):
  | { ok: true; data: LeadInput; spam: boolean }
  | { ok: false; message: string } {
  const parsed = leadSchema.safeParse(body);
  if (!parsed.success) {
    return { ok: false, message: "Please complete the required fields and try again." };
  }
  const spam = (parsed.data.companyWebsite ?? "").trim() !== "";
  return { ok: true, data: parsed.data, spam };
}

export function rateLimit(key: string, limit = 5, windowMs = 15 * 60 * 1000): boolean {
  const now = Date.now();
  const stamps = (recentByKey.get(key) ?? []).filter((stamp) => now - stamp < windowMs);
  if (stamps.length >= limit) {
    recentByKey.set(key, stamps);
    return false;
  }
  stamps.push(now);
  recentByKey.set(key, stamps);
  return true;
}

export async function saveLead(data: LeadInput): Promise<string> {
  const id = randomUUID();
  await sql(
    `insert into leads
      (id, name, email, phone, location, property_type, service, description, consent, source_path)
     values ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10)`,
    [
      id,
      data.name,
      data.email.toLowerCase(),
      data.phone?.trim() ? data.phone.trim() : null,
      data.location,
      data.propertyType,
      data.service,
      data.description,
      true,
      data.sourcePath ?? null,
    ],
  );
  return id;
}

export async function forwardLead(data: LeadInput, id: string): Promise<void> {
  const webhook = process.env.LEAD_WEBHOOK_URL?.trim() ?? "";
  if (webhook === "") return;
  let url: URL;
  try {
    url = new URL(webhook);
  } catch {
    return;
  }
  if (url.protocol !== "https:") return;

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 5000);
  try {
    await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        id,
        name: data.name,
        email: data.email,
        phone: data.phone || null,
        location: data.location,
        propertyType: data.propertyType,
        service: data.service,
        description: data.description,
        sourcePath: data.sourcePath ?? null,
      }),
      signal: controller.signal,
    });
  } catch {
    // Keep the stored enquiry even if forwarding fails.
  } finally {
    clearTimeout(timeout);
  }
}
