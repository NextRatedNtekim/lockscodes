import { ArrowUpRight, Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { siteConfig } from "@/content/site";

export function ContactDetails() {
  const { availability, contactInformation: c, socialLinks, introduction } = siteConfig.contact;
  const rows = [
    c.email && { icon: Mail, label: c.email, href: `mailto:${c.email}` },
    c.phone && { icon: Phone, label: c.phone, href: `tel:${c.phone}` },
    c.whatsapp && { icon: MessageCircle, label: "WhatsApp", href: `https://wa.me/${c.whatsapp.replace(/\D/g, "")}` },
    c.location && { icon: MapPin, label: `${c.location}, remote worldwide` },
    c.timezone && { icon: Clock, label: c.timezone },
  ].filter(Boolean) as { icon: React.ElementType; label: string; href?: string }[];
  const socials = socialLinks.filter((s) => s.url);
  return (
    <aside className="space-y-10">
      <div>
        <p className="flex items-center gap-2 text-[15px]"><span className="h-2 w-2 animate-pulse rounded-full bg-lime" />{availability.status}</p>
        <p className="mt-3 max-w-[34ch] text-paper/60">{availability.message}</p>
        <p className="mt-3 max-w-[34ch] text-paper/60">{introduction}</p>
      </div>
      <ul className="space-y-4">
        {rows.map(({ icon: Icon, label, href }) => (
          <li key={label} className="flex items-center gap-3 text-[15px]">
            <Icon size={17} className="shrink-0 text-lime" />
            {href ? <a href={href} className="break-all underline decoration-paper/25 underline-offset-[6px] hover:decoration-lime">{label}</a> : <span className="text-paper/75">{label}</span>}
          </li>
        ))}
      </ul>
      {socials.length > 0 && (
        <ul className="flex flex-wrap gap-3">
          {socials.map((s) => (
            <li key={s.platform}><a href={s.url} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-4 py-2.5 text-sm hover:border-lime hover:text-lime">{s.platform}<ArrowUpRight size={14} /></a></li>
          ))}
        </ul>
      )}
    </aside>
  );
}
