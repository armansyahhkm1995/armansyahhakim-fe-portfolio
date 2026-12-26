import { Prose, Section, Shot } from "./shared";

const DECISIONS = [
  {
    title: "Choosing a vehicle should feel like choosing, not filling a form",
    story: [
      "Four vehicles, and a trainee who may not know them by name. A dropdown would have been quick to build and useless for recognition.",
      "So each vehicle is a tall picture that sits in grey until you point at it. Then it lights up and its specifications slide in. Recognition comes first, numbers come when you ask for them.",
      "The numbers are placeholders, and the card says so. A made-up depth rating that looks official is worse than no rating at all.",
    ],
    cost: "Specs are hidden until hover, so comparing two vehicles takes a second look. On touch screens they stay visible.",
    image: "surface_01_vehicle",
    alt: "Four ROV cards, one highlighted with its specification list",
    caption: "Grey until chosen. The highlighted card shows specs and whether the data is official.",
  },
  {
    title: "The pilot has to know what is hurt, not just what is wrong",
    story: [
      "“Thruster failure” as a line of text tells you something happened. It does not tell you why the vehicle is now pulling to one side.",
      "I drew the vehicle from above and put each thruster where it sits, with its condition on it. When one weakens, you see which corner, and the drift starts to make sense. Grippers are tracked the same way.",
      "Warnings appear just above the action buttons, near the hands, instead of in a far corner of the screen.",
    ],
    cost: "It is one more panel on a busy screen. The health values are simulated rules, not real engineering data.",
    image: "surface_02_cockpit",
    alt: "Cockpit view with sonar, objectives, and a thruster health diagram showing one thruster at 25 percent",
    caption: "Thruster 2 at 25%, shown where it lives on the vehicle.",
  },
  {
    title: "Sometimes the best interface is less of it",
    story: [
      "All those readouts help while you are learning where things are. Once you are threading along a pipe, they are in the way.",
      "One key hides almost everything and keeps two things: sonar, to know where you are, and the objectives, to know why. Warnings still break through, because hiding a failure would teach the wrong lesson.",
    ],
    cost: "Depth and heading disappear too. Whether pilots accept that is a question for testing.",
    image: "surface_focus",
    alt: "Full screen view with only sonar, objectives, and one warning",
    caption: "Focus mode: sonar, objectives, and whatever is currently going wrong.",
  },
  {
    title: "The instructor should be able to ruin the day, gently",
    story: [
      "Scripted failures get memorised by the second run. A real instructor reads the trainee and picks the moment.",
      "So faults are live. While the session runs, the instructor can change current and visibility, weaken any single thruster with a slider, or make sonar and camera cut in and out. Intermittent faults are deliberate: something that is fully dead is obvious, something that flickers makes you doubt it.",
      "The sliders stop at 15% and turn red near the bottom. A thruster at zero ends the exercise; a failing one extends it.",
    ],
    cost: "The instructor screen is dense. I split scoring and fault simulation into two tabs so both fit beside the live camera.",
    image: "surface_03_instructor",
    alt: "Instructor view with the trainee camera, path map, and thruster sliders",
    caption: "Live camera and path on the left, fault controls on the right.",
  },
  {
    title: "The lesson happens after surfacing",
    story: [
      "A score of 70 does not tell anyone what to do differently.",
      "Every session is recorded. In the debrief the instructor replays it with the path on a map, and each moment that matters carries its own mark: a collision, a photo, a grab, a fault. Instead of “you were careless”, the conversation becomes “look at minute two”.",
      "I kept the instructor’s part to one field: a note to the student. An assessment form that takes ten minutes does not get filled in.",
    ],
    cost: "One free-text note is quick to write and hard to compare across students.",
    image: "surface_04_debrief",
    alt: "Debrief replay with path map and event markers",
    caption: "Replay, path, and markers: the raw material for a useful conversation.",
  },
] as const;

export default function SectionDecisions() {
  return (
    <Section id="decisions" index="05" label="Decisions" title="Five choices, and what each one cost">
      <div className="flex flex-col gap-24">
        {DECISIONS.map((decision, i) => (
          <article key={decision.title} className="flex flex-col gap-8">
            <div className="flex flex-col gap-5">
              <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--cs-color-accent)]">Choice {i + 1}</span>
              <h3 className="max-w-[720px] font-serif text-[clamp(1.5rem,2.4vw,2.125rem)] leading-[1.25] text-[var(--cs-color-text-primary)]">
                {decision.title}
              </h3>
              <Prose>
                {decision.story.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </Prose>
              <p className="max-w-[720px] border-l-2 border-[var(--cs-color-accent)] pl-4 text-sm leading-relaxed text-[var(--cs-color-text-secondary)]">
                <strong className="text-[var(--cs-color-text-primary)]">What it costs: </strong>
                {decision.cost}
              </p>
            </div>
            <Shot src={`/images/palung/${decision.image}.webp`} alt={decision.alt} caption={decision.caption} />
          </article>
        ))}
      </div>
    </Section>
  );
}
