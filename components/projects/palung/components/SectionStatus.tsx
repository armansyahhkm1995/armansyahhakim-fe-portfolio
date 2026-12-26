import { Prose, Section } from "./shared";

const email = "armansyahhakim263@gmail.com";
const whatsappUrl =
  "https://wa.me/6285974785490?text=Hello%20Arman%2C%20I%20would%20like%20to%20request%20access%20to%20the%20Palung%20prototype.";

const OPEN = [
  "Does the drift and thrust response feel close enough that a habit learned here survives on a real vehicle?",
  "Which readouts do pilots actually look at, and which did I add because they seemed important?",
  "Should the exam mode hide the objective list, or only the hints?",
  "Scoring weights are my own placeholders. An experienced instructor should set them.",
];

export default function SectionStatus() {
  return (
    <Section id="status" index="05" label="Status" title="A prototype, and a list of things I do not know yet">
      <Prose>
        <p>
          Palung is a demo built for a proposal: a clickable browser prototype in plain HTML and Three.js.
          It has not been tested with pilots and it has no impact numbers. Trainee and instructor
          run as two windows on one computer.
        </p>
        <p>If it moves forward, these are the questions I would take into the first pilot session:</p>
        <ul className="flex list-disc flex-col gap-3 pl-5">
          {OPEN.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        <p>Want to try driving it? Ask me for access.</p>
      </Prose>
      <div className="mt-6 flex flex-wrap gap-2">
        <a
          href={`mailto:${email}?subject=Palung%20Prototype%20Access`}
          className="inline-flex min-h-[44px] items-center rounded-full bg-[var(--cs-color-accent)] px-5 font-mono text-[11px] font-semibold uppercase tracking-wider text-white transition-opacity hover:opacity-90"
        >
          Request via Email ↗
        </a>
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[44px] items-center rounded-full border border-[var(--cs-color-border)] px-5 font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--cs-color-text-primary)] transition-colors hover:border-[var(--cs-color-text-primary)]"
        >
          WhatsApp ↗
        </a>
      </div>
    </Section>
  );
}
