"use client";

import { useState } from "react";
import {
  AudioWaveform,
  CheckSquare,
  Globe2,
  Hash,
  ListChecks,
  Square,
} from "lucide-react";
import { Reveal } from "./Reveal";

const BENTO_TASKS_INIT = [
  { id: "t1", label: "Send enterprise SLA redlines", owner: "Nina", done: true },
  { id: "t2", label: "Publish API v3 changelog", owner: "Devon", done: false },
  {
    id: "t3",
    label: "Book Q1 customer advisory sync",
    owner: "Aria",
    done: false,
  },
];

const SLACK_CHANNELS = {
  "#product-sync": {
    headline: "Q4 Roadmap Sync · 38m",
    bullet1: "Decision: Launch Slack digests Thursday 9 AM PT",
    bullet2: "Next: @liam to finalize 220ms streaming benchmark",
  },
  "#design-crit": {
    headline: "Pricing UI Review · 24m",
    bullet1: "Decision: Keep Pro tier elevated with minimal styling",
    bullet2: "Next: @elena to ship 20% yearly billing toggle",
  },
  "#enterprise-deals": {
    headline: "Northstar Discovery · 45m",
    bullet1: "Decision: 250-seat Team pilot kicks off Monday",
    bullet2: "Next: @maya to share SOC 2 Type II packet",
  },
} as const;

type SlackChannelKey = keyof typeof SLACK_CHANNELS;

const LANGUAGES = [
  {
    code: "EN",
    label: "English",
    snippet:
      "Decision confirmed: roll out instant Slack summaries to all Pro teams before Friday's release.",
  },
  {
    code: "ES",
    label: "Español",
    snippet:
      "Decisión confirmada: lanzar resúmenes instantáneos en Slack para todos los equipos Pro antes del viernes.",
  },
  {
    code: "JA",
    label: "日本語",
    snippet:
      "決定事項：金曜日のリリース前に、すべてのProチームへSlack即時サマリーを展開します。",
  },
  {
    code: "DE",
    label: "Deutsch",
    snippet:
      "Entscheidung bestätigt: Sofortige Slack-Zusammenfassungen bis Freitag für alle Pro-Teams ausrollen.",
  },
  {
    code: "FR",
    label: "Français",
    snippet:
      "Décision confirmée : déployer les résumés Slack instantanés pour les équipes Pro avant vendredi.",
  },
] as const;

export function FeaturesBento() {
  const [tasks, setTasks] = useState(BENTO_TASKS_INIT);
  const [activeChannel, setActiveChannel] =
    useState<SlackChannelKey>("#product-sync");
  const [activeLang, setActiveLang] = useState<string>("EN");

  const currentLang =
    LANGUAGES.find((l) => l.code === activeLang) ?? LANGUAGES[0];
  const currentChannel = SLACK_CHANNELS[activeChannel];

  const toggleTask = (id: string) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t))
    );
  };

  return (
    <section id="features" className="scroll-mt-24 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <Reveal className="max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-wider text-slate-500">
            Capabilities
          </p>
          <h2 className="mt-3 text-3xl font-semibold tracking-[-0.03em] text-white sm:text-4xl">
            Everything your team needs once the call wraps.
          </h2>
          <p className="mt-4 text-base text-slate-400 leading-relaxed">
            Built for clarity and speed — without cluttering your calls or
            forcing a new workflow.
          </p>
        </Reveal>

        {/* Bento Grid */}
        <div className="mt-14 grid grid-cols-1 gap-4 lg:grid-cols-12">
          {/* Card 1: Instant Transcription */}
          <Reveal className="lg:col-span-7" delayMs={40}>
            <div className="h-full rounded-2xl glass-card p-6 sm:p-7 hover:border-white/15 transition-colors flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] text-slate-200">
                    <AudioWaveform className="h-4 w-4" />
                  </div>
                  <span className="font-mono text-xs text-slate-500">
                    99.2% accuracy &middot; &lt;250ms
                  </span>
                </div>
                <h3 className="mt-5 text-lg sm:text-xl font-semibold tracking-tight text-white">
                  Instant Transcription
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">
                  Real-time speaker diarization captures every word with custom
                  team vocabulary — searchable the second it&apos;s spoken.
                </p>
              </div>

              {/* Clean Live Transcript Strip */}
              <div className="mt-7 rounded-xl border border-white/[0.07] bg-[#0B0F19] p-4 space-y-3">
                <div className="flex items-center justify-between text-xs text-slate-500">
                  <span className="inline-flex items-center gap-2 text-slate-300">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                    Streaming audio
                  </span>
                  <div
                    className="flex items-center gap-0.5 h-3.5"
                    aria-hidden="true"
                  >
                    {[6, 11, 8, 14, 9, 13, 7, 12, 8, 10].map((h, idx) => (
                      <span
                        key={idx}
                        style={{
                          height: `${h}px`,
                          animationDelay: `${idx * 0.09}s`,
                        }}
                        className="w-[2px] rounded-full bg-slate-400 animate-wave"
                      />
                    ))}
                  </div>
                </div>
                <div className="space-y-2 text-xs sm:text-sm">
                  <div className="flex items-start gap-2.5">
                    <span className="font-mono text-[11px] text-slate-600 mt-0.5">
                      14:02
                    </span>
                    <p className="text-slate-400">
                      <span className="font-medium text-slate-200">Maya:</span>{" "}
                      Zero latency spikes across US-East and EU-Central after
                      enabling edge streaming.
                    </p>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <span className="font-mono text-[11px] text-slate-600 mt-0.5">
                      14:09
                    </span>
                    <p className="text-slate-300">
                      <span className="font-medium text-white">Liam:</span>{" "}
                      Great — let&apos;s promote the build to production right
                      after standup.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Card 2: Action Items */}
          <Reveal className="lg:col-span-5" delayMs={80}>
            <div className="h-full rounded-2xl glass-card p-6 sm:p-7 hover:border-white/15 transition-colors flex flex-col justify-between">
              <div>
                <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] text-slate-200">
                  <ListChecks className="h-4 w-4" />
                </div>
                <h3 className="mt-5 text-lg sm:text-xl font-semibold tracking-tight text-white">
                  Action Items
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">
                  Detects commitments, assigns owners, and records due dates
                  automatically so follow-ups never get lost.
                </p>
              </div>

              <div className="mt-7 space-y-2">
                {tasks.map((task) => (
                  <button
                    key={task.id}
                    type="button"
                    onClick={() => toggleTask(task.id)}
                    className={`w-full flex items-center gap-3 rounded-xl border px-3.5 py-2.5 text-left transition-colors cursor-pointer ${
                      task.done
                        ? "border-white/[0.05] bg-white/[0.02]"
                        : "border-white/[0.08] bg-[#0B0F19] hover:border-white/15"
                    }`}
                  >
                    {task.done ? (
                      <CheckSquare className="h-4 w-4 shrink-0 text-slate-300" />
                    ) : (
                      <Square className="h-4 w-4 shrink-0 text-slate-600" />
                    )}
                    <span
                      className={`flex-1 text-xs sm:text-sm truncate ${
                        task.done
                          ? "line-through text-slate-500"
                          : "text-slate-200"
                      }`}
                    >
                      {task.label}
                    </span>
                    <span className="shrink-0 font-mono text-[11px] text-slate-500">
                      @{task.owner}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </Reveal>

          {/* Card 3: Slack Sync */}
          <Reveal className="lg:col-span-5" delayMs={120}>
            <div className="h-full rounded-2xl glass-card p-6 sm:p-7 hover:border-white/15 transition-colors flex flex-col justify-between">
              <div>
                <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] text-slate-200">
                  <Hash className="h-4 w-4" />
                </div>
                <h3 className="mt-5 text-lg sm:text-xl font-semibold tracking-tight text-white">
                  Slack Sync
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">
                  Route structured digests directly to the right Slack channels
                  the moment a meeting finishes.
                </p>
              </div>

              <div className="mt-7 rounded-xl border border-white/[0.07] bg-[#0B0F19] p-4">
                <div className="flex flex-wrap gap-1.5 mb-3.5">
                  {(Object.keys(SLACK_CHANNELS) as SlackChannelKey[]).map(
                    (channel) => (
                      <button
                        key={channel}
                        type="button"
                        onClick={() => setActiveChannel(channel)}
                        className={`rounded-md px-2.5 py-1 font-mono text-[11px] transition-colors cursor-pointer ${
                          activeChannel === channel
                            ? "bg-white/12 text-white"
                            : "bg-white/[0.03] text-slate-500 hover:text-slate-300"
                        }`}
                      >
                        {channel}
                      </button>
                    )
                  )}
                </div>
                <div className="border-l-2 border-white/20 pl-3 space-y-1.5">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-medium text-white">
                      PulseNote
                    </span>
                    <span className="rounded bg-white/[0.08] px-1.5 py-0.5 font-mono text-[10px] text-slate-400">
                      APP
                    </span>
                  </div>
                  <p className="text-xs font-medium text-slate-200">
                    {currentChannel.headline}
                  </p>
                  <p className="text-xs text-slate-400">
                    &bull; {currentChannel.bullet1}
                  </p>
                  <p className="text-xs text-slate-500">
                    &bull; {currentChannel.bullet2}
                  </p>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Card 4: Multi-language Support */}
          <Reveal className="lg:col-span-7" delayMs={160}>
            <div className="h-full rounded-2xl glass-card p-6 sm:p-7 hover:border-white/15 transition-colors flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] text-slate-200">
                    <Globe2 className="h-4 w-4" />
                  </div>
                  <span className="font-mono text-xs text-slate-500">
                    38+ languages &middot; Auto-detect
                  </span>
                </div>
                <h3 className="mt-5 text-lg sm:text-xl font-semibold tracking-tight text-white">
                  Multi-language Support
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">
                  Run distributed meetings without language barriers. PulseNote
                  transcribes multilingual calls and translates summaries into
                  each teammate&apos;s preferred language.
                </p>
              </div>

              <div className="mt-7 rounded-xl border border-white/[0.07] bg-[#0B0F19] p-4">
                <div className="flex flex-wrap items-center gap-1.5 mb-4">
                  {LANGUAGES.map((lang) => (
                    <button
                      key={lang.code}
                      type="button"
                      onClick={() => setActiveLang(lang.code)}
                      className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                        activeLang === lang.code
                          ? "bg-white text-[#0B0F19]"
                          : "bg-white/[0.04] text-slate-400 hover:text-slate-200"
                      }`}
                    >
                      <span
                        className={`font-mono text-[10px] ${
                          activeLang === lang.code
                            ? "text-slate-600"
                            : "text-slate-500"
                        }`}
                      >
                        {lang.code}
                      </span>
                      <span>{lang.label}</span>
                    </button>
                  ))}
                </div>
                <div className="rounded-lg border border-white/[0.06] bg-white/[0.02] p-3.5">
                  <div className="font-mono text-[11px] text-slate-500 mb-1.5">
                    Summary ({currentLang.label})
                  </div>
                  <p className="text-sm leading-relaxed text-slate-200">
                    {currentLang.snippet}
                  </p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
