import { CalendarCheck2, Cpu, SendHorizonal } from "lucide-react";
import { Reveal } from "./Reveal";

const STEPS = [
  {
    number: "01",
    title: "Connect your calendar",
    description:
      "Link Google Calendar or Outlook in one click. Choose which calls PulseNote joins across Zoom, Google Meet, and Microsoft Teams.",
    icon: CalendarCheck2,
  },
  {
    number: "02",
    title: "Capture & synthesize",
    description:
      "During the meeting, PulseNote transcribes every speaker in real time, distills key decisions, and identifies owners for follow-ups.",
    icon: Cpu,
  },
  {
    number: "03",
    title: "Deliver to your stack",
    description:
      "Seconds after you hang up, clean summaries and action items land in Slack, Notion, or Linear so work moves forward immediately.",
    icon: SendHorizonal,
  },
];

export function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="scroll-mt-24 py-24 sm:py-28 border-t border-white/[0.06]"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <Reveal className="max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-wider text-slate-500">
            How it works
          </p>
          <h2 className="mt-3 text-3xl font-semibold tracking-[-0.03em] text-white sm:text-4xl">
            From live conversation to shared action in three steps.
          </h2>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3">
          {STEPS.map((step, index) => {
            const Icon = step.icon;
            return (
              <Reveal key={step.number} delayMs={index * 70}>
                <div className="h-full rounded-2xl glass-card p-6 sm:p-7">
                  <div className="flex items-center justify-between mb-6">
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] text-slate-200">
                      <Icon className="h-4 w-4" />
                    </div>
                    <span className="font-mono text-xs text-slate-500">
                      {step.number}
                    </span>
                  </div>
                  <h3 className="text-lg font-semibold tracking-tight text-white">
                    {step.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-400">
                    {step.description}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
