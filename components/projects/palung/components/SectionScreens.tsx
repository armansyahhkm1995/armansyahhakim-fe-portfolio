import { Prose, Section } from "./shared";

const ROLES = [
  {
    role: "Trainee",
    line: "Pick, dive, and find out how it went.",
    screens: [
      ["Choose a vehicle", "Four ROVs, small and work class."],
      ["Choose a mission", "Three scenarios, then practice or exam mode."],
      ["Briefing", "What to do underwater, before getting wet."],
      ["Cockpit", "Drive, read the sonar, tick off the objectives."],
      ["Result", "Score, what happened, and the instructor’s note."],
      ["History", "Past sessions, tucked into the menu."],
    ],
  },
  {
    role: "Instructor",
    line: "Watch, interfere a little, then talk it through.",
    screens: [
      ["Instructor centre", "Who is diving now, and which sessions still need grading."],
      ["Live session", "The trainee’s camera and path, with a tab for notes."],
      ["Fault simulation", "A second tab to stir up current, visibility, and thrusters."],
      ["Assessment", "The automatic score, plus a short note back to the trainee."],
      ["Replay", "The dive again, with the important moments marked."],
    ],
  },
] as const;

export default function SectionScreens() {
  return (
    <Section id="screens" index="04" label="The screens" title="Two roles, two very different days">
      <div className="mb-10">
        <Prose>
          <p>
            After signing in, the app splits in two. The trainee gets as few choices as possible before reaching the
            water. The instructor gets an overview first, then details when something is worth a closer look.
          </p>
        </Prose>
      </div>
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {ROLES.map(({ role, line, screens }) => (
          <article key={role} className="rounded-2xl border border-[var(--cs-color-border)] bg-[var(--cs-color-bg-alt)] p-6 md:p-8">
            <h3 className="font-serif text-2xl text-[var(--cs-color-text-primary)]">{role}</h3>
            <p className="mt-1 text-sm text-[var(--cs-color-text-secondary)]">{line}</p>
            <ol className="mt-6 flex flex-col">
              {screens.map(([name, what], i) => (
                <li key={name} className="flex gap-4 border-t border-[var(--cs-color-border)] py-4">
                  <span className="font-mono text-[11px] leading-6 text-[var(--cs-color-accent)]">{i + 1}</span>
                  <div>
                    <p className="text-sm font-semibold text-[var(--cs-color-text-primary)]">{name}</p>
                    <p className="text-sm leading-relaxed text-[var(--cs-color-text-secondary)]">{what}</p>
                  </div>
                </li>
              ))}
            </ol>
          </article>
        ))}
      </div>
    </Section>
  );
}
