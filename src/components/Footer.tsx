import Icon from '@/components/Icon';


interface FooterContact {
  label: string;
  url: string;
  icon?: string;
}


export default function Footer(
  { action, name, year, tagline, contacts }: { action: string; name: string; year: string; tagline: string; contacts: FooterContact[] }
) {
  return (
    <footer className="py-20 md:py-28">
      <div className="w-full px-6 md:px-10">
        <div className="flex flex-col gap-10 md:flex-row md:items-end md:justify-between">
          {/* Call to action */}
          <div className="max-w-content-medium">
            <h2 className="font-headline font-semibold text-subtitle text-band-text uppercase tracking-tight">
              {action}
            </h2>

            <p className="font-body text-body-lg text-band-text mt-4">
              {tagline}
            </p>

            <p className="font-mono text-body-sm text-band-muted mt-8">
              © {year} {name}
            </p>
          </div>

          {/* Contact links */}
          <nav className="flex flex-wrap gap-3 md:justify-end" aria-label="Contact links">
            {contacts.map((link, index) => (
              <a
                key={index}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 font-mono text-body-sm uppercase tracking-wider text-band-text border border-band-muted rounded-pill px-4 py-2 hover:bg-band-text hover:text-accent-border hover:border-band-text hover:-translate-y-0.5 transition-all duration-200"
              >
                <Icon baseIconName={link.icon ?? ""} baseFolderName="links" size={18} alt={link.label} hasThemeVariant={true} />
                {link.label}
              </a>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  );
}
