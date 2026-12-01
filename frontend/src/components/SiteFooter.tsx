import { Link } from "react-router-dom";
import { categories } from "@/data/catalogue";
import { siteConfig } from "@/lib/siteConfig";

export function SiteFooter() {
  const { contact } = siteConfig;
  return (
    <footer className="mt-24 border-t border-line bg-panel">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 md:grid-cols-4">
        <div>
          <p className="font-display text-2xl font-semibold">rajendra process</p>
          <p className="mt-3 max-w-xs text-sm leading-6 text-muted">{siteConfig.tagline}.</p>
        </div>

        <div>
          <h2 className="text-xs font-bold uppercase tracking-widest text-accent">Products</h2>
          <ul className="mt-4 space-y-2 text-sm">
            {categories.map((c) => (
              <li key={c.slug}>
                <Link to={`/products/${c.slug}`} className="text-paper/80 hover:text-accent">
                  {c.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="text-xs font-bold uppercase tracking-widest text-accent">Contact</h2>
          <ul className="mt-4 space-y-3 text-sm text-paper/80">
            <li>{contact.headOffice}</li>
            <li>
              <a href={`tel:${contact.phoneE164}`} className="hover:text-accent">
                {contact.phoneDisplay}
              </a>
            </li>
            <li>
              <a href={`mailto:${contact.email}`} className="hover:text-accent">
                {contact.email}
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h2 className="text-xs font-bold uppercase tracking-widest text-accent">Legal</h2>
          <ul className="mt-4 space-y-2 text-sm">
            <li>
              <Link to="/terms-and-conditions" className="text-paper/80 hover:text-accent">
                Terms &amp; Conditions
              </Link>
            </li>
            <li>
              <Link to="/privacy-policy" className="text-paper/80 hover:text-accent">
                Privacy Policy
              </Link>
            </li>
            <li>
              <Link to="/accessibility-statement" className="text-paper/80 hover:text-accent">
                Accessibility Statement
              </Link>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-line">
        <p className="mx-auto max-w-6xl px-5 py-6 text-xs text-muted">
          © {siteConfig.copyrightYear} by {siteConfig.legalName}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
