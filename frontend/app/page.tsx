/* eslint-disable @next/next/no-img-element */
"use client";

import { useState } from "react";

type AnalysisResponse = {
  weak_topics?: string[];
  explanations?: string[];
  practice_questions?: string[];
};

const SUBJECTS = [
  { value: "Math", label: "Math", icon: "📐" },
  { value: "Science", label: "Science", icon: "🔬" },
  { value: "English", label: "English", icon: "📖" }
];

export default function HomePage() {
  const [subject, setSubject] = useState("Math");
  const [studentInput, setStudentInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [analysis, setAnalysis] = useState<AnalysisResponse | null>(null);

  const handleAnalyze = async () => {
    setError(null);
    setAnalysis(null);
    if (!studentInput.trim()) {
      setError("Please describe your quiz answers or learning difficulties.");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("http://localhost:4000/analyze-learning-gap", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          subject,
          student_input: studentInput
        })
      });

      if (!res.ok) {
        throw new Error("Failed to analyze learning gap. Please try again.");
      }

      const data = (await res.json()) as AnalysisResponse;
      setAnalysis(data);
    } catch (e) {
      setError(
        e instanceof Error ? e.message : "Something went wrong. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen flex flex-col">
      <header className="border-b border-slate-800/70 bg-[#050816]/80 backdrop-blur-md">
        <div className="mx-auto max-w-6xl px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="h-9 w-9 rounded-2xl bg-ibm-blue/10 flex items-center justify-center border border-ibm-blue/40">
              <span className="text-lg">AI</span>
            </div>
            <div>
              <h1 className="text-lg font-semibold tracking-tight">
                SDG 4 • AI Learning Gap Assistant
              </h1>
              <p className="text-xs text-slate-400">
                Designed for IBM SkillsBuild / AI internship capstone demos
              </p>
            </div>
          </div>
          <span className="hidden md:inline-flex text-xs px-3 py-1 rounded-full border border-emerald-400/50 text-emerald-300 bg-emerald-400/10">
            SDG 4: Quality Education
          </span>
        </div>
      </header>

      <section className="flex-1">
        <div className="mx-auto max-w-6xl px-4 py-10 md:py-14 grid gap-8 md:grid-cols-[1.1fr,1fr]">
          {/* Left: Intro + Form */}
          <div className="space-y-6">
            <div className="space-y-3">
              <p className="inline-flex items-center gap-2 rounded-full border border-ibm-blue/40 bg-ibm-blue/10 px-3 py-1 text-xs font-medium text-ibm-blue">
                <span className="h-1.5 w-1.5 rounded-full bg-ibm-blue animate-pulse" />
                AI-powered learning gap insights
              </p>
              <h2 className="text-3xl md:text-4xl font-semibold tracking-tight">
                Help students discover{" "}
                <span className="text-ibm-blue">where to focus next</span>.
              </h2>
              <p className="text-sm md:text-base text-slate-300 max-w-xl">
                Paste quiz answers or describe challenges in Math, Science, or English.
                The assistant highlights weak topics, explains them simply, and suggests
                targeted practice questions.
              </p>
            </div>

            <div className="rounded-3xl border border-slate-800/80 bg-gradient-to-b from-[#050816] to-[#020617] p-5 md:p-6 shadow-[0_18px_45px_rgba(15,23,42,0.9)] space-y-5">
              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <label className="text-xs font-medium text-slate-300">
                    Subject
                  </label>
                  <div className="relative">
                    <select
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      className="w-full appearance-none rounded-2xl border border-slate-700/80 bg-slate-900/70 px-3 py-2.5 text-sm text-slate-50 shadow-inner focus:border-ibm-blue focus:outline-none focus:ring-2 focus:ring-ibm-blue/40"
                    >
                      {SUBJECTS.map((s) => (
                        <option key={s.value} value={s.value}>
                          {s.label}
                        </option>
                      ))}
                    </select>
                    <span className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-slate-500 text-xs">
                      ⌄
                    </span>
                  </div>
                  <div className="flex gap-2">
                    {SUBJECTS.map((s) => (
                      <button
                        key={s.value}
                        type="button"
                        onClick={() => setSubject(s.value)}
                        className={`flex-1 inline-flex items-center justify-center gap-1.5 rounded-2xl border px-2.5 py-1.5 text-[11px] font-medium transition ${
                          subject === s.value
                            ? "border-ibm-blue bg-ibm-blue/15 text-ibm-blue"
                            : "border-slate-700/80 bg-slate-900/60 text-slate-300 hover:border-slate-500"
                        }`}
                      >
                        <span>{s.icon}</span>
                        <span>{s.label}</span>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-medium text-slate-300">
                    Student mode
                  </label>
                  <div className="rounded-2xl border border-emerald-500/30 bg-emerald-500/5 px-3 py-2 text-xs text-emerald-200 space-y-1">
                    <p className="font-medium flex items-center gap-1.5">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                      Privacy-first
                    </p>
                    <p className="text-[11px] text-emerald-100/80">
                      No grades stored. Use this assistant to reflect on your learning and
                      plan next steps.
                    </p>
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-medium text-slate-300">
                  Paste quiz answers or describe where you&apos;re struggling
                </label>
                <textarea
                  value={studentInput}
                  onChange={(e) => setStudentInput(e.target.value)}
                  rows={5}
                  placeholder="For example: I always get confused between fractions and decimals"
                  className="w-full rounded-2xl border border-slate-700/80 bg-slate-900/70 px-3 py-3 text-sm text-slate-50 placeholder:text-slate-500 shadow-inner focus:border-ibm-blue focus:outline-none focus:ring-2 focus:ring-ibm-blue/40 resize-none"
                />
              </div>

              {error && (
                <p className="text-xs text-rose-400 bg-rose-500/10 border border-rose-500/40 rounded-2xl px-3 py-2">
                  {error}
                </p>
              )}

              <div className="flex flex-col md:flex-row md:items-center gap-3">
                <button
                  type="button"
                  onClick={handleAnalyze}
                  disabled={loading}
                  className="inline-flex items-center justify-center gap-2 rounded-2xl bg-ibm-blue px-4 py-2.5 text-sm font-semibold text-white shadow-lg shadow-ibm-blue/40 hover:bg-ibm-blue/90 disabled:opacity-60 disabled:cursor-not-allowed transition"
                >
                  {loading ? (
                    <>
                      <span className="relative flex h-4 w-4">
                        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-slate-100/70 opacity-75" />
                        <span className="relative inline-flex h-4 w-4 rounded-full bg-white" />
                      </span>
                      Analyzing learning gap…
                    </>
                  ) : (
                    <>
                      <span className="text-lg">✨</span>
                      Analyze Learning Gap
                    </>
                  )}
                </button>
                <p className="text-[11px] text-slate-400">
                  Powered by AI analysis. Response includes weak topics, friendly
                  explanations, and practice questions.
                </p>
              </div>
            </div>
          </div>

          {/* Right: Results */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-semibold tracking-tight text-slate-100">
                Insight Panel
              </h3>
              <span className="rounded-full border border-slate-700/80 bg-slate-900/80 px-3 py-1 text-[11px] text-slate-400">
                AI view for educators &amp; students
              </span>
            </div>

            <div className="relative rounded-3xl border border-slate-800/80 bg-gradient-to-b from-slate-900/80 to-slate-950 p-4 md:p-5 shadow-[0_18px_45px_rgba(15,23,42,0.95)] min-h-[260px] overflow-hidden">
              <div className="pointer-events-none absolute -top-10 -right-10 h-40 w-40 rounded-full bg-ibm-blue/15 blur-3xl" />
              <div className="pointer-events-none absolute -bottom-10 -left-10 h-40 w-40 rounded-full bg-emerald-500/10 blur-3xl" />

              {!analysis && !loading && (
                <div className="relative h-full flex flex-col items-center justify-center text-center gap-3">
                  <div className="inline-flex items-center justify-center h-12 w-12 rounded-2xl bg-slate-900/90 border border-slate-700/80 shadow-md">
                    <span className="text-2xl">🎯</span>
                  </div>
                  <div className="space-y-1.5">
                    <p className="text-sm font-medium text-slate-100">
                      Insights will appear here
                    </p>
                    <p className="text-xs text-slate-400 max-w-sm">
                      Run an analysis to see highlighted weak topics, plain-language
                      explanations, and practice questions aligned with SDG 4 goals.
                    </p>
                  </div>
                </div>
              )}

              {loading && (
                <div className="relative h-full flex flex-col items-center justify-center gap-4 text-center">
                  <div className="relative h-16 w-16">
                    <div className="absolute inset-0 rounded-3xl border border-ibm-blue/40" />
                    <div className="absolute inset-2 rounded-3xl border border-ibm-blue/30 animate-pulse" />
                    <div className="absolute inset-4 rounded-2xl bg-ibm-blue/80 flex items-center justify-center text-xl shadow-lg shadow-ibm-blue/50">
                      🤖
                    </div>
                  </div>
                  <div className="space-y-1.5 max-w-xs">
                    <p className="text-sm font-medium text-slate-100">
                      Analyzing patterns in your responses…
                    </p>
                    <p className="text-xs text-slate-400">
                      The assistant is mapping your answers to key topic areas to find
                      where extra practice will help most.
                    </p>
                  </div>
                </div>
              )}

              {analysis && !loading && (
                <div className="relative space-y-4">
                  {/* Weak topics */}
                  {analysis.weak_topics && analysis.weak_topics.length > 0 && (
                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <span className="inline-flex h-7 w-7 items-center justify-center rounded-xl bg-rose-500/10 text-lg">
                          ⚠️
                        </span>
                        <div>
                          <p className="text-xs font-semibold text-slate-100 uppercase tracking-wide">
                            Weak topics
                          </p>
                          <p className="text-[11px] text-slate-400">
                            Areas where focused revision will have the biggest impact.
                          </p>
                        </div>
                      </div>
                      <div className="grid grid-cols-2 gap-2">
                        {(analysis.weak_topics || []).map((topic, idx) => (
                          <div
                            key={`${topic}-${idx}`}
                            className="rounded-2xl border border-rose-500/40 bg-rose-500/10 px-3 py-2 text-xs text-rose-100 shadow-sm"
                          >
                            <p className="font-medium truncate">{topic}</p>
                            <p className="text-[10px] text-rose-50/80 mt-0.5">
                              Flagged for extra support
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Explanations */}
                  {analysis.explanations && analysis.explanations.length > 0 && (
                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <span className="inline-flex h-7 w-7 items-center justify-center rounded-xl bg-ibm-blue/15 text-lg">
                          💡
                        </span>
                        <div>
                          <p className="text-xs font-semibold text-slate-100 uppercase tracking-wide">
                            Friendly explanations
                          </p>
                          <p className="text-[11px] text-slate-400">
                            Simple explanations you can walk through with a teacher or on
                            your own.
                          </p>
                        </div>
                      </div>
                      <div className="space-y-1.5 max-h-40 overflow-y-auto pr-1">
                        {(analysis.explanations || []).map((exp, idx) => (
                          <p
                            key={`${idx}-${exp.slice(0, 10)}`}
                            className="text-xs text-slate-100/90 bg-slate-900/70 border border-slate-700/80 rounded-2xl px-3 py-2"
                          >
                            {exp}
                          </p>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Practice questions */}
                  {analysis.practice_questions && analysis.practice_questions.length > 0 && (
                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <span className="inline-flex h-7 w-7 items-center justify-center rounded-xl bg-emerald-500/15 text-lg">
                          ✅
                        </span>
                        <div>
                          <p className="text-xs font-semibold text-slate-100 uppercase tracking-wide">
                            Practice questions
                          </p>
                          <p className="text-[11px] text-slate-400">
                            Use these as a mini-practice set in class or at home.
                          </p>
                        </div>
                      </div>
                      <ul className="space-y-1.5 max-h-36 overflow-y-auto pr-1">
                        {(analysis.practice_questions || []).map((q, idx) => (
                          <li
                            key={`${idx}-${q.slice(0, 10)}`}
                            className="text-xs text-slate-100/90 bg-slate-900/70 border border-slate-700/80 rounded-2xl px-3 py-2 flex gap-2"
                          >
                            <span className="mt-0.5 text-slate-500">{idx + 1}.</span>
                            <span>{q}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-slate-800/80 bg-[#050816]/80 backdrop-blur-md">
        <div className="mx-auto max-w-6xl px-4 py-3 flex flex-col md:flex-row items-start md:items-center justify-between gap-2">
          <p className="text-[11px] text-slate-500">
            Built as an AI Learning Gap Assistant prototype aligned with{" "}
            <span className="text-slate-300 font-medium">UN SDG 4: Quality Education</span>.
          </p>
          <p className="text-[11px] text-slate-500">
            Ready for{" "}
            <span className="text-slate-300 font-medium">
              IBM SkillsBuild / AI internship
            </span>{" "}
            demos.
          </p>
        </div>
      </footer>
    </main>
  );
}