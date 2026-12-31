import { Achievement } from '@/data/types';
import Icon from '@/components/Icon';


// Visual treatment for each achievement type (icon asset + badge label)
const KIND_META: Record<Achievement['kind'], { label: string; icon: string }> = {
  award: { label: 'Award', icon: 'medal' },
  certification: { label: 'Certification', icon: 'certificate' },
};


interface AchievementsSectionProps {
  title?: string;
  items: Achievement[];
}


export default function AchievementsSection({ title = 'Achievements', items }: AchievementsSectionProps) {
  return (
    <section className="py-12">
      <div className="w-full px-6 md:px-10">
        {/* Section heading */}
        <div className="mb-6">
          <h2 className="font-headline font-semibold text-heading text-primary accent-line-animated pb-1.5 inline-block surface-transition">
            {title}
          </h2>
        </div>

        {/* Awards and certifications share one grid, ordered by significance */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {items.map((item, index) => {
            const kind = KIND_META[item.kind];

            return (
              <article
                key={index}
                className="achievement-card flex gap-3.5 bg-surface-muted border border-border-subtle rounded-lg p-5 surface-transition"
              >
                {/* Type icon */}
                <div className="shrink-0 flex items-center justify-center w-10 h-10 rounded-lg bg-accent-subtle border border-accent-border surface-transition">
                  <Icon baseIconName={kind.icon} baseFolderName="achievements" size={22} alt={`${kind.label} icon`} hasThemeVariant={true} />
                </div>

                {/* Details */}
                <div className="flex flex-col flex-1 min-w-0">
                  {/* Type badge and date */}
                  <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1">
                    <span className="font-mono text-[11px] font-medium uppercase tracking-widest text-primary bg-accent-subtle border border-accent-border rounded-pill px-2.5 py-0.5 surface-transition">
                      {kind.label}
                    </span>
                    <span className="font-mono text-body-sm text-on-background-muted">
                      {item.date}
                    </span>
                  </div>

                  <h3 className="font-headline font-semibold text-body-lg text-primary mt-2.5">
                    {item.title}
                  </h3>

                  <p className="font-body text-body-sm text-on-background-muted mt-0.5">
                    {item.organization}
                  </p>

                  <p className="font-body text-body-sm text-on-background-muted mt-2">
                    {item.description}
                  </p>

                  {/* Optional supporting media: certificate, photo, or verification page */}
                  {item.link && (
                    <div className="mt-auto">
                      <div className="flex flex-wrap items-center gap-4 mt-3.5 pt-3 border-t border-border-subtle surface-transition">
                        <a
                          href={item.link.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-1.5 font-mono text-body-sm text-primary hover:text-accent uppercase tracking-wider hover:underline underline-offset-4 transition-colors duration-200"
                        >
                          <Icon baseIconName={item.link.icon} baseFolderName="links" size={18} alt={item.link.label} hasThemeVariant={true} />
                          {item.link.label}
                        </a>
                      </div>
                    </div>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
