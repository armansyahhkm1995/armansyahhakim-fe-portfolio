import { Prose, Section } from "./shared";

const NEEDS = [
  ["The trainee", "“Let me get it wrong until my hands learn it.”", "Needs: a vehicle that drifts and fights back, a clear next step, and an honest result at the end."],
  ["The instructor", "“Let me see what they do when something breaks.”", "Needs: a live view, a way to cause trouble on purpose, and a record to talk through afterwards."],
  ["The organisation", "“Stop spending a real vehicle on basic practice.”", "Needs: repeatable sessions, comparable scores, and something believable enough to take seriously."],
] as const;

export default function SectionStory() {
  return (
    <>
      <Section id="problem" index="02" label="The problem" title="Practice is the most expensive part">
        <Prose>
          <p>
            An ROV is a robot on a long cable, doing work where people cannot comfortably go. It is also very expensive.
            So there is an awkward loop: you need practice to stop breaking it, but practising on it is how it gets broken.
          </p>
          <p>
            A simulator will not replace time on the real vehicle. What it can do is take the clumsy first hours away
            from it, and let a trainee meet bad situations (a weak thruster, a dead camera, a sudden current) that nobody
            would create on purpose with real hardware.
          </p>
          <p>
            That gave me the two goals I kept returning to: <strong>lower the risk of damage</strong>, and{" "}
            <strong>make the situation feel real enough</strong> that the lesson carries over.
          </p>
        </Prose>
      </Section>

      <Section id="people" index="03" label="Who it is for" title="Three people, three different worries">
        <div className="mb-8">
          <Prose>
            <p>
              I have not interviewed pilots yet. These needs are my working assumptions, taken from the proposal brief,
              and they are the first thing I would check with real users.
            </p>
          </Prose>
        </div>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {NEEDS.map(([who, quote, need]) => (
            <article key={who} className="flex flex-col gap-4 rounded-2xl border border-[var(--cs-color-border)] bg-[var(--cs-color-bg-alt)] p-6 md:p-8">
              <h3 className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--cs-color-accent)]">{who}</h3>
              <p className="font-serif text-2xl leading-snug text-[var(--cs-color-text-primary)]">{quote}</p>
              <p className="text-sm leading-relaxed text-[var(--cs-color-text-secondary)]">{need}</p>
            </article>
          ))}
        </div>
      </Section>
    </>
  );
}
