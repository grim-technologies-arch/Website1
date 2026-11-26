"use client";

import { useState } from "react";
import {
  Check,
  CheckSquare,
  Hash,
  Pause,
  Play,
  Send,
  Square,
  Users,
} from "lucide-react";

type MockupTab = "summary" | "actions" | "transcript";

interface ActionItem {
  id: string;
  text: string;
  owner: string;
  due: string;
  done: boolean;
}

const INITIAL_ACTIONS: ActionItem[] = [
  {
    id: "act-1",
    text: "Ship automatic Slack thread recaps to beta workspaces",
    owner: "Maya Chen",
    due: "Thu 5:00 PM",
    done: true,
  },
  {
    id: "act-2",
    text: "Verify Japanese & German diarization latency under 250ms",
    owner: "Liam Patel",
    due: "Fri 12:00 PM",
    done: false,
  },
  {
    id: "act-3",
    text: "Publish annual 20% discount toggle on billing portal",
    owner: "Elena Novak",
    due: "Mon 10:00 AM",
    done: false,
  },
];

const TRANSCRIPT_LINES = [
  {
    time: "41:52",
    speaker: "Maya Chen",
    role: "Product",
    text: "Enterprise pilots cut post-meeting recap time by 84% once Slack auto-sync turned on.",
  },
  {
    time: "42:04",
    speaker: "Liam Patel",
    role: "Engineering",
    text: "Streaming transcription is holding steady at 220ms across Tokyo and Berlin test clusters.",
  },
  {
    time: "42:15",
    speaker: "Elena Novak",
    role: "Operations",
    text: "Let's lock Q4 launch for Tuesday and surface the 20% annual Pro pricing clearly.",
  },
];

const WAVE_HEIGHTS = [38, 72, 54, 90, 62, 82, 44];

export function HeroMockup() {
  const [activeTab, setActiveTab] = useState<MockupTab>("summary");
  const [isLivePlaying, setIsLivePlaying] = useState(true);
  const [actions, setActions] = useState<ActionItem[]>(INITIAL_ACTIONS);
  const [slackSynced, setSlackSynced] = useState(false);

  const toggleAction = (id: string) => {
    setActions((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, done: !item.done } : item
      )
    );
  };

  const completedCount = actions.filter((a) => a.done).length;

  return (
    <div className="mx-auto mt-14 sm:mt-16 max-w-5xl">
      <div className="overflow-hidden rounded-2xl border border-white/[0.09] bg-[#0F1422] shadow-[0_28px_70px_-30px_rgba(0,0,0,0.85)]">
        {/* Window Chrome */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.07] bg-[#0C101B] px-4 py-3 sm:px-6">
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1.5" aria-hidden="true">
              <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
              <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
              <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
            </div>
            <div className="h-3.5 w-px bg-white/10 hidden sm:block" />
            <div className="flex items-center gap-2">
              <span
                className={`h-2 w-2 rounded-full ${
                  isLivePlaying ? "bg-emerald-400" : "bg-slate-600"
                }`}
              />
              <span className="text-xs sm:text-sm font-medium text-slate-200">
                Q4 Product Roadmap Sync
              </span>
              <span className="hidden sm:inline font-mono text-[11px] text-slate-500">
                42:18
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {/* Live Audio Waveform Toggle */}
            <button
              type="button"
              onClick={() => setIsLivePlaying((v) => !v)}
              aria-label={
                isLivePlaying ? "Pause live capture" : "Resume live capture"
              }
              className="inline-flex items-center gap-2 rounded-lg border border-white/[0.09] bg-white/[0.03] px-2.5 py-1.5 text-xs text-slate-300 hover:bg-white/[0.07] transition-colors cursor-pointer"
            >
              {isLivePlaying ? (
                <Pause className="h-3 w-3 text-slate-200" />
              ) : (
                <Play className="h-3 w-3 text-slate-200" />
              )}
              <span
                className="flex h-3 items-center gap-0.5"
                aria-hidden="true"
              >
                {WAVE_HEIGHTS.map((h, i) => (
                  <span
                    key={i}
                    style={{
                      height: `${Math.round(h * 0.13)}px`,
                      animationDelay: `${i * 0.11}s`,
                    }}
                    className={`w-[2px] rounded-full bg-slate-300 ${
                      isLivePlaying ? "animate-wave" : "opacity-35"
                    }`}
                  />
                ))}
              </span>
              <span className="hidden sm:inline font-mono text-[11px] text-slate-400">
                {isLivePlaying ? "LIVE" : "PAUSED"}
              </span>
            </button>

            <div className="hidden sm:flex items-center gap-1.5 rounded-lg border border-white/[0.07] px-2.5 py-1.5 text-xs text-slate-400">
              <Users className="h-3.5 w-3.5 text-slate-500" />
              <span>4 speakers</span>
            </div>
          </div>
        </div>

        {/* Main Split Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12">
          {/* Left Interactive Area */}
          <div className="lg:col-span-8 p-5 sm:p-7 border-b lg:border-b-0 lg:border-r border-white/[0.07]">
            {/* Minimal Underline / Segmented Tabs */}
            <div
              role="tablist"
              aria-label="Meeting summary views"
              className="inline-flex flex-wrap items-center gap-1 rounded-lg border border-white/[0.07] bg-[#0B0F19] p-1 mb-6"
            >
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === "summary"}
                onClick={() => setActiveTab("summary")}
                className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                  activeTab === "summary"
                    ? "bg-white/10 text-white"
                    : "text-slate-400 hover:text-slate-200"
                }`}
              >
                AI Summary
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === "actions"}
                onClick={() => setActiveTab("actions")}
                className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                  activeTab === "actions"
                    ? "bg-white/10 text-white"
                    : "text-slate-400 hover:text-slate-200"
                }`}
              >
                <span>Action Items</span>
                <span className="font-mono text-[11px] text-slate-400">
                  {completedCount}/{actions.length}
                </span>
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === "transcript"}
                onClick={() => setActiveTab("transcript")}
                className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                  activeTab === "transcript"
                    ? "bg-white/10 text-white"
                    : "text-slate-400 hover:text-slate-200"
                }`}
              >
                Live Transcript
              </button>
            </div>

            {/* Tab Views */}
            {activeTab === "summary" && (
              <div className="space-y-6 text-left">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-wider text-slate-500 mb-2">
                    Overview
                  </p>
                  <p className="text-sm leading-relaxed text-slate-300">
                    The team approved the{" "}
                    <span className="text-white font-medium">
                      Tuesday Q4 launch
                    </span>{" "}
                    after enterprise pilots cut recap overhead by{" "}
                    <span className="text-white font-medium">84%</span>.
                    Streaming multilingual transcription is averaging{" "}
                    <span className="font-mono text-slate-200">220ms</span>{" "}
                    across Tokyo and Berlin clusters.
                  </p>
                </div>

                <div className="h-px bg-white/[0.06]" />

                <div>
                  <p className="font-mono text-[11px] uppercase tracking-wider text-slate-500 mb-3">
                    Key Decisions
                  </p>
                  <ul className="space-y-2.5 text-sm text-slate-300">
                    <li className="flex items-start gap-2.5">
                      <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-slate-400" />
                      <span>
                        Enable automatic{" "}
                        <span className="font-mono text-xs text-slate-200">
                          #product-sync
                        </span>{" "}
                        Slack digests for all Pro workspaces on Thursday.
                      </span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-slate-400" />
                      <span>
                        Introduce 20% annual billing discount ahead of Q4
                        self-serve rollout.
                      </span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-slate-400" />
                      <span>
                        Keep zero-retention encryption on by default for SOC 2
                        enterprise workspaces.
                      </span>
                    </li>
                  </ul>
                </div>
              </div>
            )}

            {activeTab === "actions" && (
              <div className="space-y-2 text-left">
                {actions.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => toggleAction(item.id)}
                    className={`w-full flex items-start gap-3 rounded-xl border p-3.5 text-left transition-colors cursor-pointer ${
                      item.done
                        ? "border-white/[0.06] bg-white/[0.02]"
                        : "border-white/[0.08] bg-[#0C101B] hover:border-white/15"
                    }`}
                  >
                    <span className="mt-0.5 shrink-0">
                      {item.done ? (
                        <CheckSquare className="h-4 w-4 text-slate-300" />
                      ) : (
                        <Square className="h-4 w-4 text-slate-600" />
                      )}
                    </span>
                    <div className="flex-1 min-w-0">
                      <p
                        className={`text-sm ${
                          item.done
                            ? "line-through text-slate-500"
                            : "text-slate-200"
                        }`}
                      >
                        {item.text}
                      </p>
                      <div className="mt-1.5 flex flex-wrap items-center gap-3 text-xs text-slate-500">
                        <span className="text-slate-400">{item.owner}</span>
                        <span>&middot;</span>
                        <span className="font-mono text-[11px]">
                          Due {item.due}
                        </span>
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            )}

            {activeTab === "transcript" && (
              <div className="divide-y divide-white/[0.06] text-left">
                {TRANSCRIPT_LINES.map((line) => (
                  <div key={line.time} className="py-3.5 first:pt-0 last:pb-0">
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-medium text-white">
                          {line.speaker}
                        </span>
                        <span className="text-[11px] text-slate-500">
                          {line.role}
                        </span>
                      </div>
                      <span className="font-mono text-[11px] text-slate-500">
                        {line.time}
                      </span>
                    </div>
                    <p className="text-sm text-slate-400 leading-relaxed">
                      {line.text}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Right Sidebar */}
          <div className="lg:col-span-4 bg-[#0C101B]/70 p-5 sm:p-6 flex flex-col justify-between gap-6 text-left">
            <div className="space-y-5">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[11px] uppercase tracking-wider text-slate-500">
                  Metadata
                </span>
                <span className="font-mono text-[11px] text-slate-400">
                  Auto-saved
                </span>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-xl border border-white/[0.07] bg-[#0F1422] p-3">
                  <div className="text-[11px] text-slate-500">Decisions</div>
                  <div className="mt-1 text-lg font-semibold text-white font-mono">
                    03
                  </div>
                </div>
                <div className="rounded-xl border border-white/[0.07] bg-[#0F1422] p-3">
                  <div className="text-[11px] text-slate-500">Tasks done</div>
                  <div className="mt-1 text-lg font-semibold text-white font-mono">
                    {completedCount}/{actions.length}
                  </div>
                </div>
              </div>

              <div>
                <div className="text-[11px] text-slate-500 mb-2">Topics</div>
                <div className="flex flex-wrap gap-1.5">
                  {["Q4 Launch", "Slack Sync", "Latency", "Pricing"].map(
                    (tag) => (
                      <span
                        key={tag}
                        className="rounded-md border border-white/[0.07] bg-white/[0.02] px-2 py-0.5 text-[11px] text-slate-400"
                      >
                        {tag}
                      </span>
                    )
                  )}
                </div>
              </div>
            </div>

            {/* Slack Push Action */}
            <div className="rounded-xl border border-white/[0.08] bg-[#0F1422] p-3.5">
              <div className="flex items-center justify-between text-xs text-slate-300 mb-3">
                <span className="inline-flex items-center gap-1.5 font-mono">
                  <Hash className="h-3.5 w-3.5 text-slate-500" />
                  product-sync
                </span>
                <span className="text-[11px] text-slate-500">Slack</span>
              </div>
              <button
                type="button"
                onClick={() => setSlackSynced((v) => !v)}
                className={`w-full inline-flex items-center justify-center gap-2 rounded-lg px-3 py-2 text-xs font-medium transition-colors cursor-pointer ${
                  slackSynced
                    ? "border border-emerald-500/30 bg-emerald-500/10 text-emerald-300"
                    : "bg-white text-[#0B0F19] hover:bg-slate-200"
                }`}
              >
                {slackSynced ? (
                  <>
                    <Check className="h-3.5 w-3.5" />
                    Synced to #product-sync
                  </>
                ) : (
                  <>
                    <Send className="h-3.5 w-3.5" />
                    Push Summary to Slack
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
