"use client";

import Link from "next/link";
import Image from "next/image";

const footerLinks = {
  proposals: [
    { label: "Beach Proposals", href: "/beach-proposal-bali" },
    { label: "Cliff Proposals", href: "/uluwatu-cliff-proposal" },
    { label: "Villa Proposals", href: "/villa-proposal-bali" },
    { label: "Waterfall Proposals", href: "/waterfall-proposal-bali" },
    { label: "Dinner Proposals", href: "/dinner-proposal-bali" },
    { label: "Custom Proposals", href: "/custom-proposal-bali" },
  ],
  weddings: [
    { label: "Wedding Planner", href: "/bali-wedding-planner" },
    { label: "Wedding Packages", href: "/bali-wedding-packages" },
    { label: "Elopements", href: "/bali-elopement" },
    { label: "Intimate Weddings", href: "/intimate-wedding-bali" },
  ],
  company: [
    { label: "About Us", href: "/#about" },
    { label: "Our Portfolio", href: "/#portfolio" },
    { label: "Contact", href: "/contact" },
    { label: "Packages & Prices", href: "/packages" },
    { label: "FAQ", href: "/#faq" },
  ],
  locations: [
    { label: "Seminyak", href: "/seminyak-proposal" },
    { label: "Uluwatu", href: "/uluwatu-cliff-proposal" },
    { label: "Ubud", href: "/ubud-proposal" },
    { label: "Canggu", href: "/canggu-proposal" },
    { label: "Nusa Dua", href: "/nusa-dua-proposal" },
  ],
};

export default function Footer() {
  return (
    <footer className="bg-charcoal pt-16 pb-8">
      <div className="max-w-7xl mx-auto section-padding">
        <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-10 mb-16">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link href="/" className="inline-block mb-4">
              <Image
                src="/images/logo-hires.png"
                alt="Flawless Proposal Bali"
                width={120}
                height={80}
                className="brightness-0 invert opacity-80"
              />
            </Link>
            <p className="text-white/40 text-sm leading-relaxed mb-6">
              Bali&apos;s premier proposal and wedding planning team. Creating
              unforgettable moments since 2019.
            </p>
            <div className="flex gap-3">
              <a
                href="https://www.instagram.com/flawlessproposalbali"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-primary transition-colors"
                aria-label="Instagram"
              >
                <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
                </svg>
              </a>
              <a
                href="https://www.tiktok.com/@flawlessproposalbali"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-primary transition-colors"
                aria-label="TikTok"
              >
                <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.1v-3.5a6.37 6.37 0 00-.79-.05A6.34 6.34 0 003.15 15.2a6.34 6.34 0 0010.86 4.46V13a8.28 8.28 0 005.58 2.14v-3.44a4.85 4.85 0 01-3.77-1.78v-3.23z" />
                </svg>
              </a>
              <a
                href="https://wa.me/message/FEWKZ5ZBGMRCP1"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-primary transition-colors"
                aria-label="WhatsApp"
              >
                <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Proposals */}
          <div>
            <h4 className="text-white font-medium text-sm uppercase tracking-wider mb-4">
              Proposals
            </h4>
            <ul className="space-y-2.5">
              {footerLinks.proposals.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-white/40 text-sm hover:text-primary transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Weddings */}
          <div>
            <h4 className="text-white font-medium text-sm uppercase tracking-wider mb-4">
              Weddings
            </h4>
            <ul className="space-y-2.5">
              {footerLinks.weddings.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-white/40 text-sm hover:text-primary transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-white font-medium text-sm uppercase tracking-wider mb-4">
              Company
            </h4>
            <ul className="space-y-2.5">
              {footerLinks.company.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-white/40 text-sm hover:text-primary transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Locations */}
          <div>
            <h4 className="text-white font-medium text-sm uppercase tracking-wider mb-4">
              Locations
            </h4>
            <ul className="space-y-2.5">
              {footerLinks.locations.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-white/40 text-sm hover:text-primary transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-white/30 text-xs">
            &copy; {new Date().getFullYear()} Flawless Proposal Bali. All rights reserved.
          </p>
          <p className="text-white/30 text-xs">
            Based in Bali, Indonesia · Serving couples worldwide
          </p>
        </div>
      </div>
    </footer>
  );
}
