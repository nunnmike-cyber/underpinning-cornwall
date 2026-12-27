import { IconPhone } from "@/components/Icons";
import { getPublicPhone } from "@/lib/site";

export function PhoneLink({ className }: { className?: string }) {
  const phone = getPublicPhone();
  if (!phone) return null;
  const href = `tel:${phone.replace(/[^\d+]/g, "")}`;
  return (
    <a className={className} href={href}>
      <IconPhone className="h-4 w-4" />
      <span>{phone}</span>
    </a>
  );
}
