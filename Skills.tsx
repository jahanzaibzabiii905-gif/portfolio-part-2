import SectionHeading from "@/components/ui/SectionHeading";
import { skillCategories } from "@/data/skills";

export default function Skills() {
  return (
    <section id="skills" className="scroll-mt-20 py-24">
      <div className="section-shell">
        <SectionHeading
          eyebrow="skills"
          title="The stack I work with"
          description="Organized the way I think about systems — from what a user sees down to what protects the data underneath."
        />

        <div className="grid gap-6 sm:grid-cols-2">
          {skillCategories.map((category) => (
            <div key={category.label} className="stack-panel p-6">
              <div className="mb-6 flex items-baseline justify-between">
                <h3 className="text-lg font-semibold text-mist">
                  {category.label}
                </h3>
                <span className="font-mono text-xs text-mist-dim">
                  {category.eyebrow}
                </span>
              </div>

              <ul className="space-y-4">
                {category.skills.map((skill) => (
                  <li key={skill.name}>
                    <div className="mb-1.5 flex items-center justify-between text-sm">
                      <span className="text-mist">{skill.name}</span>
                      <span className="font-mono text-xs text-mist-dim">
                        {skill.level}%
                      </span>
                    </div>
                    <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/5">
                      <div
                        className="h-full rounded-full bg-stack-gradient transition-all duration-700"
                        style={{ width: `${skill.level}%` }}
                      />
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
