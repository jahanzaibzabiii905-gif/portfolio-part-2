import SectionHeading from "@/components/ui/SectionHeading";
import { timeline } from "@/data/experience";

export default function Experience() {
  return (
    <section id="experience" className="scroll-mt-20 py-24">
      <div className="section-shell">
        <SectionHeading eyebrow="path" title="Experience & education" />

        <ol className="relative border-l border-white/10 pl-8">
          {timeline.map((item, i) => (
            <li key={i} className="mb-10 last:mb-0">
              <span className="absolute -left-[7px] mt-1.5 h-3 w-3 rounded-full bg-stack-gradient" />
              <span className="font-mono text-xs uppercase tracking-widest text-teal">
                {item.period}
              </span>
              <h3 className="mt-1 text-lg font-semibold text-mist">
                {item.title}
              </h3>
              <p className="text-sm text-mist-dim">{item.org}</p>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-mist-dim">
                {item.description}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
