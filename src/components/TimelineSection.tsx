import { TimelineEntry } from '@/data/types';

export default function TimelineSection({ title, items }: { title: string; items: TimelineEntry[]; }) {

  return (
    <section className="py-12">
      <div className="w-full px-6 md:px-10">
        {/* Section heading */}
        <div className="mb-6">
          <h2 className="font-headline font-semibold text-heading text-primary accent-line-animated pb-1.5 inline-block surface-transition">
            {title}
          </h2>
        </div>

        {/* Timeline with constrained width */}
        <div className="relative">
          {/* Vertical line */}
          <div className="timeline-line absolute left-2 top-0 bottom-0 w-1 bg-border-subtle surface-transition" aria-hidden="true" />
          
          {items.map((item, index) => (
            <div
              key={index}
              className="timeline-entry flex"
              style={{ animationDelay: `${index * 90}ms` }}
            >
              {/* Timeline dot */}
              <div className="top-1.5 w-5 h-5 rounded-full border-4 bg-primary border-border-subtle timeline-dot-pulse surface-transition"/>
              
              {/* Content */}
              <div className="flex-1 pl-5 pb-3">
                <h3 className="font-headline font-semibold text-body-lg text-primary">
                  {item.role}
                </h3>

                <div className="flex flex-wrap items-center gap-x-2 gap-y-1 mt-0.5">
                  <span className="font-body text-body text-on-background-muted">
                    {item.organization}
                  </span>
                  <span className="text-body text-on-background-soft">·</span>
                  <span className="font-mono text-body-sm text-on-background-muted">
                    {item.period}
                  </span>
                </div>

                <p className="font-body text-body-sm text-on-background-muted mt-1">
                  {item.location}
                </p>

                {/* Key information */}
                {typeof item.description === 'string' ? (
                  <p className="font-body text-body text-on-background-muted mt-3">
                    {item.description}
                  </p>
                ) : (
                  <ul className="flex flex-col gap-2 mt-3">
                    {item.description.map((desc, index) => (
                      <li
                        key={index}
                        className="font-body text-body text-on-background-muted flex gap-2.5 items-start"
                      >
                        <span className="mt-1.5 shrink-0">
                          <svg
                            className="w-4 h-4 text-accent"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                          >
                            <path d="M12 2L22 12L12 22L2 12Z" />
                            <path d="M12 6L18 12L12 18L6 12Z" />
                          </svg>
                        </span>
                        <span>{desc}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
