import SectionHeading from "@/components/ui/SectionHeading";
import Image from "next/image";

// TODO: replace these quick facts with your real details
const FACTS = [
  { label: "Based in", value: "Multan, Pakistan" },
  { label: "Focus", value: "Full-Stack, AI, Security" },
  { label: "Currently", value: "NAVTTC-NETSOL AI Program" },
  { label: "Open to", value: "Internships & Remote Roles" },
];

export default function About() {
  return (
    <section id="about" className="scroll-mt-20 py-24">
      <div className="section-shell">
        <SectionHeading
          eyebrow="about"
          title="Who I am"
        />

        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
          <div className="stack-panel relative aspect-square w-full max-w-xs overflow-hidden">
            {/* TODO: replace with your Canva-edited profile photo at /public/images/profile.jpg (update the src below to match) */}
            <Image
              src="/images/profile.svg"
              alt="Portrait of Jahanzaib"
              fill
              sizes="(min-width: 1024px) 320px, 100vw"
              className="object-cover"
            />
          </div>

          <div>
            <p className="text-base leading-relaxed text-mist-dim sm:text-lg">
              {/* TODO: write your real bio — 2-3 short paragraphs */}
              I&apos;m an IT student and self-taught developer working across
              the full stack — from Flutter mobile apps to web platforms — with
              a growing focus on AI and cybersecurity. I like understanding
              systems end to end: how a request moves from a button tap to a
              database write to a security check.
            </p>
            <p className="mt-4 text-base leading-relaxed text-mist-dim sm:text-lg">
              I&apos;m currently building toward an international tech career,
              combining hands-on projects with formal training in AI, data
              science, and cybersecurity.
            </p>

            <dl className="mt-10 grid grid-cols-2 gap-6">
              {FACTS.map((fact) => (
                <div key={fact.label}>
                  <dt className="font-mono text-xs uppercase tracking-widest text-teal">
                    {fact.label}
                  </dt>
                  <dd className="mt-1 text-sm text-mist">{fact.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
