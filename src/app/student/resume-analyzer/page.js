
"use client";

import { useState } from "react";
import Link from "next/link";
import {
  FileText,
  Sparkles,
  Upload,
  ArrowLeft,
  Loader2,
} from "lucide-react";

export default function ResumeAnalyzer() {
  const [resumeText, setResumeText] = useState("");
  const [jobRole, setJobRole] = useState("");
  const [analysis, setAnalysis] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  function handleFileUpload(e) {
    const file = e.target.files[0];

    if (!file) return;

    if (!file.name.endsWith(".txt")) {
      setError("Please upload a .txt file.");
      return;
    }

    const reader = new FileReader();

    reader.onload = () => {
      setResumeText(reader.result);
      setError("");
    };

    reader.readAsText(file);
  }

  async function handleAnalyze() {
    setError("");
    setAnalysis("");

    if (resumeText.trim().length < 50) {
      setError("Please enter at least 50 characters of resume text.");
      return;
    }

    setLoading(true);

    try {
      const response = await fetch("/api/analyze-resume", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ resumeText, jobRole }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Analysis failed.");
      }

      setAnalysis(data.analysis);
    } catch (err) {
      setError(err.message || "Unable to analyze resume.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-slate-50 p-5 md:p-10">
      <div className="mx-auto max-w-4xl">

        <Link
          href="/student/dashboard"
          className="mb-6 inline-flex items-center gap-2 text-sm font-semibold text-blue-700 hover:underline"
        >
          <ArrowLeft size={18} /> Back to Dashboard
        </Link>

        <div className="mb-8">
          <div className="mb-3 inline-flex rounded-xl bg-purple-100 p-3 text-purple-700">
            <Sparkles size={28} />
          </div>

          <h1 className="text-3xl font-bold text-slate-800">
            AI Resume Analyzer
          </h1>

          <p className="mt-2 text-slate-500">
            Analyze your resume and get AI-powered suggestions to improve your
            career opportunities.
          </p>
        </div>

        <div className="space-y-6 rounded-2xl border bg-white p-6 md:p-8">

          <div>
            <label className="mb-2 block text-sm font-semibold">
              Target Job Role
            </label>

            <input
              type="text"
              value={jobRole}
              onChange={(e) => setJobRole(e.target.value)}
              placeholder="Example: Frontend Developer"
              className="w-full rounded-xl border px-4 py-3 outline-none focus:border-blue-500"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold">
              Upload Resume (.txt)
            </label>

            <label className="flex cursor-pointer flex-col items-center rounded-xl border-2 border-dashed border-blue-200 bg-blue-50 p-6 text-center hover:bg-blue-100">
              <Upload size={30} className="mb-2 text-blue-600" />
              <span className="font-semibold text-blue-700">
                Click to upload your resume
              </span>
              <span className="mt-1 text-xs text-slate-500">
                TXT files only
              </span>

              <input
                type="file"
                accept=".txt,text/plain"
                onChange={handleFileUpload}
                className="hidden"
              />
            </label>
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold">
              Or Paste Your Resume Text
            </label>

            <textarea
              rows={10}
              value={resumeText}
              onChange={(e) => setResumeText(e.target.value)}
              placeholder="Paste your resume details here..."
              className="w-full rounded-xl border p-4 outline-none focus:border-blue-500"
            />

            <p className="mt-2 text-xs text-slate-400">
              Minimum 50 characters required.
            </p>
          </div>

          {error && (
            <p className="rounded-xl bg-red-50 p-3 text-sm text-red-600">
              {error}
            </p>
          )}

          <button
            onClick={handleAnalyze}
            disabled={loading}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 py-3 font-semibold text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading ? (
              <>
                <Loader2 className="animate-spin" size={20} />
                Analyzing Resume...
              </>
            ) : (
              <>
                <Sparkles size={20} />
                Analyze My Resume
              </>
            )}
          </button>
        </div>

        {analysis && (
          <div className="mt-8 rounded-2xl border bg-white p-6 md:p-8">
            <div className="mb-5 flex items-center gap-3">
              <FileText className="text-blue-600" size={25} />
              <h2 className="text-xl font-bold text-slate-800">
                Resume Analysis Result
              </h2>
            </div>

            <div className="whitespace-pre-wrap leading-7 text-slate-700">
              {analysis}
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
