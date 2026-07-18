import { SkillCategory } from '@/data/types';
import Icon from '@/components/Icon';

export default function SkillsSection({ categories }: { categories: SkillCategory[] }) { 
  return (
    <section className="py-12" id="skills">
      <div className="w-full px-6 md:px-10">
        {/* Section heading */}
        <div className="mb-6">
           <h2 className="font-headline font-semibold text-heading text-primary accent-line-animated pb-1.5 inline-block surface-transition">
             Skills
           </h2>
        </div>

        {/* 2-column grid for skills categories */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {categories.map((category, index) => (
            <div
              key={index}
              className="flex flex-col gap-4"
            >
              {/* Category header with icon */}
              <div className="flex items-center gap-2.5">
                <Icon baseIconName={category.icon} baseFolderName="categories" size={24} className="text-accent" alt={category.title} hasThemeVariant={true} />
                <h3 className="font-headline font-semibold text-subheading text-primary">
                  {category.title}
                </h3>
              </div>

              {/* Skills as flat pills */}
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <span
                    key={skill.label}
                    className={`inline-flex items-center ${skill.icon ? 'gap-1' : ''} bg-surface-muted border border-border-subtle rounded-lg px-2.5 py-1 text-body-sm font-mono text-on-background-muted surface-transition`}
                  >
                    <Icon baseIconName={skill.icon} baseFolderName="skills" size={16} alt={skill.label} />
                    {skill.label}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}