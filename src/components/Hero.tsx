export default function Hero({ name, title, tagline }: { name: string; title: string; tagline: string }) {
  return (
    <section className="flex flex-col justify-center items-center py-24">
      <div className="w-full text-center px-6 md:px-10">
        {/* Name - bold, prominent but constrained, centered */}
        <h1
          className="font-display font-bold text-title text-primary uppercase hero-stagger"
        >
          {name}
        </h1>
        
        {/* Title - medium weight, muted color, centered */}
        <p
          className="font-body text-subtitle text-primary-muted mt-4 hero-stagger"
        >
          {title}
        </p>
        
        {/* Tagline - body text, muted, constrained width, centered */}
        <p
          className="w-full lg:w-3/4 xl:w-1/2 font-body text-body-lg text-on-background-muted mx-auto mt-6 hero-stagger"
        >
          {tagline}
        </p>
        
        {/* Accent line separator - small, centered, draws outward from the centre */}
        <div
          className="hero-line w-24 h-0.5 bg-accent mx-auto mt-8"
        />
      </div>
    </section>
  );
}
