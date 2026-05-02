import React, { useState } from "react";
import {
  ArrowRight,
  ChevronRight,
  Code2,
  Trophy,
  BrainCircuit,
  TerminalSquare,
  CheckCircle2,
  BarChart3,
  Sparkles,
  Menu,
  X,
} from "lucide-react";
import { Link } from "react-router-dom";

const stats = [
  { value: "1,200+", label: "curated problems" },
  { value: "48", label: "skill tracks" },
  { value: "92%", label: "focused completion rate" },
];

const features = [
  {
    icon: BrainCircuit,
    title: "See patterns faster",
    text: "Topic maps, learning paths, and smart sequencing help users understand why a problem matters before they start coding.",
  },
  {
    icon: TerminalSquare,
    title: "Write code without friction",
    text: "A calm editor, quick run feedback, and clean testcase views keep attention on problem solving, not interface noise.",
  },
  {
    icon: Trophy,
    title: "Compete with purpose",
    text: "Contests, streaks, and performance snapshots create momentum without turning the product into a noisy game.",
  },
];

const activity = [
  { title: "Binary Search", status: "Mastering", progress: "84%" },
  { title: "Graphs", status: "In progress", progress: "61%" },
  { title: "Dynamic Programming", status: "Building", progress: "47%" },
];

export default function AlgoLensHomePage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <>
      <div className="min-h-screen bg-[#0b1020] text-zinc-100 selection:bg-cyan-300/20 selection:text-white">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top_left,rgba(56,189,248,0.10),transparent_28%),radial-gradient(circle_at_85%_15%,rgba(255,255,255,0.05),transparent_18%),linear-gradient(to_bottom,#0b1020,#0d1326_45%,#0a0f1d)]" />
        <div className="absolute inset-0 -z-10 opacity-[0.06] [background-image:linear-gradient(rgba(255,255,255,0.08)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.08)_1px,transparent_1px)] [background-size:72px_72px]" />

        {/* Mobile menu overlay */}
        {mobileMenuOpen && (
          <div
            className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm lg:hidden"
            onClick={() => setMobileMenuOpen(false)}
          />
        )}

        {/* Header */}
        <header className="sticky top-0 z-50 border-b border-white/10 bg-[#0b1020]/95 backdrop-blur-xl">
          <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-10">
            <Link to="/" className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-cyan-400/20 bg-cyan-400/10">
                <svg
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="none"
                  className="text-cyan-300"
                  aria-label="AlgoLens logo"
                >
                  <path
                    d="M4 17.5L12 4l8 13.5"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M8.5 17.5h7"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                  />
                </svg>
              </div>
              <div>
                <div className="text-[15px] font-semibold tracking-tight text-white sm:text-sm">
                  AlgoLens
                </div>
                <div className="text-[11px] uppercase tracking-[0.24em] text-zinc-500 sm:text-xs">
                  Coding platform
                </div>
              </div>
            </Link>

            {/* Desktop nav */}
            <nav className="hidden items-center gap-8 text-sm text-zinc-300 md:flex lg:gap-10">
              <a href="#features" className="transition hover:text-white">
                Product
              </a>
              <a href="#practice" className="transition hover:text-white">
                Practice
              </a>
              <a href="#progress" className="transition hover:text-white">
                Progress
              </a>
              <a href="#community" className="transition hover:text-white">
                Community
              </a>
            </nav>

            {/* Desktop CTA */}
            <div className="hidden items-center gap-3 md:flex">
              <Link to="/login">
                <button className="rounded-full border border-white/12 px-4 py-2.5 text-sm font-medium text-zinc-200 transition hover:border-white/20 hover:bg-white/5 min-h-[44px]">
                  Sign in
                </button>
              </Link>
              <Link to="/register">
                <button className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-[#0b1020] transition hover:scale-[0.99] hover:bg-zinc-100 min-h-[44px]">
                  Start free
                  <ArrowRight size={16} />
                </button>
              </Link>
            </div>

            {/* Mobile menu button */}
            <button
              className="ml-2 flex h-10 w-10 items-center justify-center rounded-full text-zinc-300 md:hidden"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open menu"
            >
              <Menu size={20} />
            </button>
          </div>

          {/* Mobile nav panel */}
          <div
            className={`fixed left-0 top-[75px] z-50 h-[calc(100vh-75px)] w-72 border-r border-white/10 bg-[#0b1020]/95 backdrop-blur-xl transition-transform lg:hidden ${
              mobileMenuOpen ? "translate-x-0" : "-translate-x-full"
            }`}
          >
            <div className="p-6">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold text-white">Menu</h3>
                <button
                  className="p-1 text-zinc-400 hover:text-white"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  <X size={20} />
                </button>
              </div>
              <nav className="mt-8 space-y-4">
                <a
                  href="#features"
                  className="block py-3 text-lg font-medium text-white hover:text-cyan-300"
                >
                  Product
                </a>
                <a
                  href="#practice"
                  className="block py-3 text-lg font-medium text-white hover:text-cyan-300"
                >
                  Practice
                </a>
                <a
                  href="#progress"
                  className="block py-3 text-lg font-medium text-white hover:text-cyan-300"
                >
                  Progress
                </a>
                <a
                  href="#community"
                  className="block py-3 text-lg font-medium text-white hover:text-cyan-300"
                >
                  Community
                </a>
              </nav>
              <div className="mt-8 space-y-3">
                <Link
                  to="/login"
                  className="block w-full rounded-full border border-white/12 py-3.5 text-center text-base font-medium text-white hover:bg-white/5 min-h-[48px]"
                >
                  Sign in
                </Link>
                <Link
                  to="/register"
                  className="block w-full rounded-full bg-white py-3.5 text-center text-base font-semibold text-[#0b1020] hover:bg-zinc-100 min-h-[48px]"
                >
                  Start free
                </Link>
              </div>
            </div>
          </div>
        </header>

        <main>
          {/* Hero */}
         {/* Hero */}
<section className="mx-auto grid min-h-[calc(100vh-80px)] max-w-7xl grid-cols-1 items-center gap-10 px-4 py-10 sm:px-6 sm:py-14 lg:grid-cols-[1.05fr_0.95fr] lg:px-10 lg:py-16">
  <div className="max-w-2xl">
    <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-cyan-400/20 bg-cyan-400/10 px-3 py-1.5 text-xs font-medium tracking-wide text-cyan-200 sm:px-4">
      <Sparkles size={14} />
      Focused practice for serious problem solvers
    </div>

    <h1 className="max-w-2xl text-[clamp(2.4rem,6.5vw,4.8rem)] font-semibold leading-[0.94] tracking-[-0.05em] text-white">
      Train your coding instinct,
      <span className="block text-zinc-400">not just your memory.</span>
    </h1>

    <p className="mt-5 max-w-xl text-base leading-7 text-zinc-400 sm:text-lg">
      AlgoLens helps developers prepare with structured problems,
      contest-like workflows, sharp analytics, and a calmer interface
      that makes deep work easier.
    </p>

    <div className="mt-8 flex flex-col gap-3 sm:flex-row">
      <Link
        to="/problems"
        className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-full bg-cyan-300 px-6 py-3.5 text-sm font-semibold text-slate-950 transition hover:bg-cyan-200"
      >
        Explore problems
        <ArrowRight size={16} />
      </Link>

      <button className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-full border border-white/12 bg-white/5 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-white/10">
        Watch product tour
        <ChevronRight size={16} />
      </button>
    </div>

    <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-3">
      {stats.map((item) => (
        <div
          key={item.label}
          className="rounded-2xl border border-white/10 bg-white/[0.04] px-5 py-5 backdrop-blur-sm"
        >
          <div className="text-xl font-semibold tracking-tight text-white sm:text-2xl">
            {item.value}
          </div>
          <div className="mt-1 text-sm text-zinc-400">{item.label}</div>
        </div>
      ))}
    </div>
  </div>

  <div className="relative mx-auto w-full max-w-[560px]">
    <div className="absolute -left-6 top-10 hidden h-28 w-28 rounded-full bg-cyan-300/10 blur-3xl xl:block" />
    <div className="overflow-hidden rounded-[28px] border border-white/10 bg-[#0f172d] shadow-[0_20px_80px_rgba(0,0,0,0.45)]">
      <div className="flex items-center justify-between border-b border-white/10 px-4 py-3 sm:px-5 sm:py-4">
        <div className="flex items-center gap-1.5 sm:gap-2">
          <span className="h-2 w-2 rounded-full bg-red-400/80 sm:h-2.5 sm:w-2.5" />
          <span className="h-2 w-2 rounded-full bg-yellow-400/80 sm:h-2.5 sm:w-2.5" />
          <span className="h-2 w-2 rounded-full bg-emerald-400/80 sm:h-2.5 sm:w-2.5" />
        </div>
        <div className="rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-[10px] uppercase tracking-[0.22em] text-zinc-400 sm:px-3 sm:text-[11px]">
          Live workspace
        </div>
      </div>

      <div className="grid gap-0 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="border-b border-white/10 bg-[#0c1427] p-4 lg:border-b-0 lg:border-r">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <p className="text-xs uppercase tracking-[0.24em] text-zinc-500">
                Today
              </p>
              <h3 className="mt-1 text-base font-semibold text-white sm:text-lg">
                Your focus queue
              </h3>
            </div>
            <Code2 className="text-cyan-300" size={18} />
          </div>

          <div className="space-y-3">
            {activity.map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-white/8 bg-white/[0.03] p-4"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0 flex-1">
                    <div className="truncate font-medium text-white text-sm sm:text-base">
                      {item.title}
                    </div>
                    <div className="mt-1 text-xs text-zinc-400 sm:text-sm">
                      {item.status}
                    </div>
                  </div>
                  <div className="whitespace-nowrap text-xs font-medium text-cyan-300 sm:text-sm">
                    {item.progress}
                  </div>
                </div>
                <div className="mt-3 h-2 overflow-hidden rounded-full bg-white/8">
                  <div
                    className="h-full rounded-full bg-cyan-300"
                    style={{ width: item.progress }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="p-4 sm:p-5">
          <div className="rounded-2xl border border-white/10 bg-[#0a1120] p-4 sm:p-5">
            <div className="mb-4 flex items-center justify-between">
              <div>
                <p className="text-xs uppercase tracking-[0.24em] text-zinc-500">
                  Problem view
                </p>
                <h3 className="mt-1 text-base font-semibold text-white">
                  Two Sum
                </h3>
              </div>
              <span className="rounded-full border border-emerald-400/20 bg-emerald-400/10 px-3 py-1 text-xs font-medium text-emerald-300">
                Easy
              </span>
            </div>

            <div className="space-y-3 text-sm text-zinc-400">
              <p>
                Given an array of integers and a target value, return indices
                of the two numbers such that they add up to the target.
              </p>

              <div className="rounded-xl border border-white/8 bg-white/[0.03] p-4 font-mono text-[13px] leading-6 text-zinc-300">
                <div className="text-zinc-500">function twoSum(nums, target) {"{"}</div>
                <div>&nbsp;&nbsp;const map = new Map();</div>
                <div>&nbsp;&nbsp;for (let i = 0; i &lt; nums.length; i++) {"{"}</div>
                <div>&nbsp;&nbsp;&nbsp;&nbsp;const need = target - nums[i];</div>
                <div>&nbsp;&nbsp;&nbsp;&nbsp;if (map.has(need)) return [map.get(need), i];</div>
                <div>&nbsp;&nbsp;&nbsp;&nbsp;map.set(nums[i], i);</div>
                <div>&nbsp;&nbsp;{"}"}</div>
                <div>{"}"}</div>
              </div>

              <div className="grid grid-cols-2 gap-3 pt-2">
                <div className="rounded-xl border border-white/8 bg-white/[0.03] p-3">
                  <div className="text-xs uppercase tracking-[0.2em] text-zinc-500">
                    Runtime
                  </div>
                  <div className="mt-2 text-lg font-semibold text-white">
                    92 ms
                  </div>
                </div>
                <div className="rounded-xl border border-white/8 bg-white/[0.03] p-3">
                  <div className="text-xs uppercase tracking-[0.2em] text-zinc-500">
                    Accuracy
                  </div>
                  <div className="mt-2 text-lg font-semibold text-white">
                    98.4%
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>
          {/* Features */}
          <section
            id="features"
            className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-10 lg:py-20"
          >
            <div className="grid gap-6 border-t border-white/10 pt-12 sm:pt-16 lg:grid-cols-[0.8fr_1.2fr] lg:pt-20">
              <div>
                <p className="text-xs uppercase tracking-[0.24em] text-zinc-500">
                  Why AlgoLens
                </p>
                <h2 className="mt-3 max-w-md text-2xl font-semibold tracking-tight text-white sm:text-3xl md:text-4xl">
                  Built for people who want depth, speed, and signal.
                </h2>
              </div>

              <div className="grid gap-5 md:grid-cols-3">
                {features.map((feature) => {
                  const Icon = feature.icon;
                  return (
                    <div
                      key={feature.title}
                      className="rounded-3xl border border-white/10 bg-white/[0.04] p-6 hover:bg-white/5 transition hover:shadow-[0_10px_40px_rgba(255,255,255,0.05)]"
                    >
                      <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-2xl border border-cyan-300/15 bg-cyan-300/10 text-cyan-200">
                        <Icon size={18} />
                      </div>
                      <h3 className="text-lg font-semibold text-white">
                        {feature.title}
                      </h3>
                      <p className="mt-3 text-sm leading-6 text-zinc-400">
                        {feature.text}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          </section>

          {/* Practice & Progress */}
          <section
            id="practice"
            className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-10 lg:py-20"
          >
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1.1fr_0.9fr]">
              <div className="rounded-[30px] border border-white/10 bg-[#11192f] p-6 sm:p-8">
                <p className="text-xs uppercase tracking-[0.24em] text-zinc-500">
                  Practice system
                </p>
                <h2 className="mt-3 text-2xl font-semibold tracking-tight text-white sm:text-3xl">
                  Structured preparation without the clutter.
                </h2>
                <p className="mt-4 max-w-xl text-zinc-400">
                  Move from topic fundamentals to contest pressure with curated
                  progressions, review loops, and submission feedback that is
                  useful at a glance.
                </p>

                <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {[
                    "Topic-wise sheets with progression logic",
                    "Contest mode with clean timer-first layout",
                    "Submission insights and mistake review",
                    "Bookmarks, revision lists, and streak signals",
                  ].map((item) => (
                    <div
                      key={item}
                      className="flex items-start gap-3 rounded-2xl border border-white/8 bg-white/[0.03] p-4"
                    >
                      <CheckCircle2 size={18} className="mt-0.5 text-cyan-300" />
                      <span className="text-sm leading-6 text-zinc-300">
                        {item}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div
                id="progress"
                className="rounded-[30px] border border-white/10 bg-white/[0.04] p-6 sm:p-8"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs uppercase tracking-[0.24em] text-zinc-500">
                      Progress lens
                    </p>
                    <h3 className="mt-3 text-xl font-semibold text-white sm:text-2xl">
                      Measure what improves
                    </h3>
                  </div>
                  <BarChart3 className="text-cyan-300" size={20} />
                </div>

                <div className="mt-8 space-y-4 sm:space-y-5">
                  {[
                    { label: "Consistency", value: "87%" },
                    { label: "Problem accuracy", value: "91%" },
                    { label: "Contest readiness", value: "73%" },
                  ].map((item) => (
                    <div key={item.label}>
                      <div className="mb-2 flex items-center justify-between text-sm">
                        <span className="text-zinc-400">{item.label}</span>
                        <span className="font-medium text-white">
                          {item.value}
                        </span>
                      </div>
                      <div className="h-2 rounded-full bg-white/8">
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-cyan-300 to-sky-400"
                          style={{ width: item.value }}
                        />
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-8 rounded-2xl border border-white/8 bg-[#0c1427] p-4 sm:p-5">
                  <div className="text-sm font-medium text-white">
                    Weekly signal
                  </div>
                  <p className="mt-2 text-sm leading-6 text-zinc-400">
                    Your graph and binary search performance is stabilizing. Next
                    gain likely comes from timed medium-level sets.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* CTA */}
          <section
            id="community"
            className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-10 lg:py-20"
          >
            <div className="overflow-hidden rounded-[32px] border border-white/10 bg-[linear-gradient(135deg,#10192f,#0a1120)] p-6 sm:p-8 lg:p-12">
              <div className="grid items-end gap-8 sm:gap-10 lg:grid-cols-[1fr_auto]">
                <div className="max-w-2xl">
                  <p className="text-xs uppercase tracking-[0.24em] text-zinc-500">
                    Start now
                  </p>
                  <h2 className="mt-3 text-2xl font-semibold tracking-tight text-white sm:text-3xl md:text-4xl">
                    A better home for deliberate coding practice.
                  </h2>
                  <p className="mt-4 text-zinc-400">
                    Build consistency, prepare for interviews, and sharpen problem
                    solving inside a platform that respects attention.
                  </p>
                </div>

                <div className="flex flex-col gap-3 sm:flex-row">
                  <button className="rounded-full bg-white px-6 py-3.5 text-sm font-semibold text-slate-950 transition hover:bg-zinc-100 min-h-[52px]">
                    Create account
                  </button>
                  <button className="rounded-full border border-white/12 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-white/5 min-h-[52px]">
                    Browse problems
                  </button>
                </div>
              </div>
            </div>
          </section>
        </main>
      </div>
    </>
  );
}