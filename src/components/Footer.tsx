import Link from "next/link";
import { navGroups } from "@/content/nav";
import { CLINIC, DOCTOR, LEGAL } from "@/lib/clinic";
import { WhatsAppCTA } from "./cta";
import CookieSettingsButton from "./CookieSettingsButton";

export default function Footer() {
  // Only confirmed legal details are shown; missing ones are filled in src/lib/clinic.ts (LEGAL).
  const legalLine = [
    LEGAL.companyName,
    LEGAL.taxOffice && LEGAL.taxNumber ? `Tax office: ${LEGAL.taxOffice}, tax no. ${LEGAL.taxNumber}` : undefined,
    LEGAL.healthTourismCertificateNo ? `Health tourism authorisation certificate no. ${LEGAL.healthTourismCertificateNo}` : undefined,
  ].filter(Boolean).join(" · ");
  return (
    <footer className="bg-black border-t border-teal-700/40 text-neutral-300 pt-12 pb-28 md:pb-10">
      <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-5 gap-8">
        <div className="md:col-span-1">
          <p className="text-white font-bold text-lg mb-2">{CLINIC.name}</p>
          <p className="text-sm leading-relaxed mb-4">{DOCTOR.name}, {DOCTOR.title}. {CLINIC.specialty}. {CLINIC.city}, {CLINIC.country}.</p>
          {CLINIC.streetAddress && <p className="text-sm mb-2">{CLINIC.streetAddress}, {CLINIC.postalCode} {CLINIC.district} / {CLINIC.region}</p>}
          {CLINIC.phone && <p className="text-sm mb-2"><a href={`tel:${CLINIC.phone}`} className="hover:text-white">{CLINIC.phoneDisplay}</a></p>}
          {CLINIC.email && <p className="text-sm mb-4"><a href={`mailto:${CLINIC.email}`} className="hover:text-white">{CLINIC.email}</a></p>}
          <WhatsAppCTA placement="footer" variant="onDark" className="text-sm px-4 py-2" />
        </div>
        {navGroups.map((group) => (
          <nav key={group.title} aria-label={group.title}>
            <p className="text-white font-semibold mb-3">{group.title}</p>
            <ul className="space-y-2 text-sm">
              {group.links.map(([href, label]) => <li key={href}><Link href={href} className="hover:text-white inline-block py-1">{label}</Link></li>)}
            </ul>
          </nav>
        ))}
      </div>
      <div className="max-w-7xl mx-auto px-4 mt-10 pt-6 border-t border-neutral-800 text-xs text-neutral-400 space-y-3">
        <p>Medical information on this site does not replace an individual assessment. PRP, stem-cell and exosome therapies are experimental or investigational for erectile dysfunction, and no outcome is guaranteed.</p>
        {legalLine && <p>{legalLine}</p>}
        <p className="flex flex-wrap gap-x-5 gap-y-0">
          <span>© {new Date().getFullYear()} {CLINIC.name}</span>
          <Link href="/ed-treatment-options" className="hover:text-white inline-block py-2">ED treatment options</Link>
          <Link href="/side-effects" className="hover:text-white inline-block py-2">P-Shot side effects</Link>
          <Link href="/price" className="hover:text-white inline-block py-2">Price</Link>
          <Link href="/patient-experiences" className="hover:text-white inline-block py-2">Patient experiences</Link>
          <Link href="/international-patients" className="hover:text-white inline-block py-2">International patients</Link>
          <Link href="/ed-knowledge-hub" className="hover:text-white inline-block py-2">Knowledge hub</Link>
          <Link href="/editorial-policy" className="hover:text-white inline-block py-2">Editorial policy</Link>
          <Link href="/evidence-methodology" className="hover:text-white inline-block py-2">Evidence methodology</Link>
          <Link href="/privacy" className="hover:text-white inline-block py-2">Privacy</Link>
          <Link href="/kvkk" hrefLang="tr" className="hover:text-white inline-block py-2">KVKK</Link>
          <Link href="/terms" className="hover:text-white inline-block py-2">Terms of use</Link>
          <Link href="/medical-disclaimer" className="hover:text-white inline-block py-2">Medical disclaimer</Link>
          <CookieSettingsButton />
        </p>
      </div>
    </footer>
  );
}
