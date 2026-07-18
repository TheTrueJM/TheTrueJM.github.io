export default function About({ paragraphs }: { paragraphs: string[] }) {
  return (
    <section id="about" className="flex justify-center py-12">
      {/* Content - narrow width for readability, left-aligned */}
      <div className="w-full px-6 md:px-10">
        {/* Section heading */}
        <div className="mb-6">
          <h2 className="font-headline font-semibold text-heading text-primary accent-line-animated pb-1.5 inline-block surface-transition">
            About Me
          </h2>
        </div>
        
        <div>
          {paragraphs.map((paragraph, index) => (
            <p
              key={index}
              className="font-body text-body text-on-background-muted mb-5 last:mb-0 surface-transition"
            >
              {paragraph}
            </p>
          ))}
        </div>
      </div>
    </section>
  );
}
