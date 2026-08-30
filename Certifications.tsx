import SectionHeading from "@/components/ui/SectionHeading";
import { certifications } from "@/data/experience";
import { BadgeCheck } from "lucide-react";

export default function Certifications() {
  if (certifications.length === 0) return null;

  return (
    <section id="certifications" className="scroll-mt-20 py-24">
      <div className="section-shell">
        <SectionHeading eyebrow="proof" title="Certifications" />

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {certifications.map((cert) => (
            <div
              key={cert.name}
              className="stack-panel flex items-start gap-3 p-5"
            >
              <BadgeCheck className="mt-0.5 h-5 w-5 shrink-0 text-teal" />
              <div>
                <h3 className="text-sm font-semibold text-mist">
                  {cert.name}
                </h3>
                <p className="mt-1 text-xs text-mist-dim">
                  {cert.issuer} · {cert.year}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
