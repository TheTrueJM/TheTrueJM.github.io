import Link from 'next/link';

export default function Footer(
  { action, name, year, tagline, contacts }: { action: string; name: string; year: string; tagline: string;  contacts: {label: string, url: string}[] }
) {
  return (
    <footer className="py-8">
      <div className="w-full px-6 md:px-10">
        {/* Name and copyright */}
        <div className="flex flex-col gap-4 items-start">
          <span className="font-headline font-semibold text-subheading text-primary uppercase">
            {action}
          </span>

          <span className="font-mono text-body-sm text-on-background-muted">
            © {year} {name}. {tagline}
          </span>
        </div>

        {/* Contact links */}
        <div className="flex flex-wrap gap-5 mt-6">
          {contacts.map((link, index) => (
            <Link
              key={index}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono text-body text-on-background hover:text-primary underline underline-offset-4 transition-colors duration-200"
            >
              {link.label}
            </Link>
          ))}
        </div>
      </div>
    </footer>
  );
}