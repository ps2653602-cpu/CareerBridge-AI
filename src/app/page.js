
"use client";

import { useState } from "react";
import {
  ArrowRight,
  Search,
  MapPin,
  BriefcaseBusiness,
  BrainCircuit,
  FileText,
  Target,
  Menu,
  X,
  CheckCircle2,
  Users,
  Building2,
  TrendingUp,
  Sparkles,
} from "lucide-react";

const jobs = [
  {
    role: "Frontend Developer",
    company: "TechNova Solutions",
    location: "Bangalore",
    type: "Full Time",
    salary: "4-6 LPA",
    color: "bg-blue-100 text-blue-600",
    letter: "T",
  },
  {
    role: "Python Developer",
    company: "Innovate Labs",
    location: "Mangalore",
    type: "Internship",
    salary: "15K/month",
    color: "bg-purple-100 text-purple-600",
    letter: "I",
  },
  {
    role: "UI/UX Designer",
    company: "Creative Minds",
    location: "Remote",
    type: "Full Time",
    salary: "3-5 LPA",
    color: "bg-orange-100 text-orange-600",
    letter: "C",
  },
];

const features = [
  {
    icon: FileText,
    title: "AI Resume Analyzer",
    description:
      "Analyze your resume and discover areas where you can improve your professional profile.",
  },
  {
    icon: Target,
    title: "Smart Job Matching",
    description:
      "Find opportunities that match your skills, education and career interests.",
  },
  {
    icon: BrainCircuit,
    title: "Skill Gap Analysis",
    description:
      "Identify missing skills and get personalized recommendations to improve.",
  },
];

export default function Home() {
  const [search, setSearch] = useState("");
  const [location, setLocation] = useState("");
  const [mobileMenu, setMobileMenu] = useState(false);

  const filteredJobs = jobs.filter((job) => {
    const matchesSearch =
      job.role.toLowerCase().includes(search.toLowerCase()) ||
      job.company.toLowerCase().includes(search.toLowerCase());

    const matchesLocation =
      job.location.toLowerCase().includes(location.toLowerCase());

    return matchesSearch && matchesLocation;
  });

  return (
    <main className="min-h-screen bg-white text-slate-800">

      {/* NAVBAR */}
      <nav className="sticky top-0 z-50 border-b border-slate-100 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">

          <a href="#" className="flex items-center gap-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 text-white">
              <BriefcaseBusiness size={22} />
            </div>
            <span className="text-xl font-extrabold tracking-tight">
              Career<span className="text-blue-600">Bridge</span>
              <span className="ml-1 text-xs font-semibold text-purple-600">AI</span>
            </span>
          </a>

          <div className="hidden items-center gap-8 text-sm font-medium text-slate-600 md:flex">
            <a href="#home" className="hover:text-blue-600">Home</a>
            <a href="#jobs" className="hover:text-blue-600">Find Jobs</a>
            <a href="#features" className="hover:text-blue-600">AI Features</a>
            <a href="#about" className="hover:text-blue-600">About Us</a>
          </div>

          <div className="hidden items-center gap-3 md:flex">
            <a href="/login" className="rounded-lg px-4 py-2 text-sm font-semibold hover:text-blue-600">
              Login
            </a>
            <a href="/register" className="rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-blue-200 hover:bg-blue-700">
              Get Started
            </a>
          </div>

          <button
            onClick={() => setMobileMenu(!mobileMenu)}
            className="rounded-lg p-2 md:hidden"
            aria-label="Toggle navigation"
          >
            {mobileMenu ? <X /> : <Menu />}
          </button>
        </div>

        {mobileMenu && (
          <div className="flex flex-col gap-4 border-t border-slate-100 bg-white px-6 py-5 md:hidden">
            <a href="#home" onClick={() => setMobileMenu(false)}>Home</a>
            <a href="#jobs" onClick={() => setMobileMenu(false)}>Find Jobs</a>
            <a href="#features" onClick={() => setMobileMenu(false)}>AI Features</a>
            <a href="/login">Login</a>
            <a href="/register" className="rounded-lg bg-blue-600 p-3 text-center text-white">Get Started</a>
          </div>
        )}
      </nav>

      {/* HERO SECTION */}
      <section id="home" className="relative overflow-hidden bg-gradient-to-br from-blue-50 via-white to-purple-50">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-24 md:grid-cols-2 md:py-32">

          <div>
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-blue-100 bg-white px-4 py-2 text-sm font-semibold text-blue-700 shadow-sm">
              <Sparkles size={16} />
              AI-Powered Career Platform
            </div>

            <h1 className="text-4xl font-extrabold leading-tight tracking-tight text-slate-900 md:text-6xl">
              Your Skills.
              <br />
              Your Future.
              <br />
              <span className="text-blue-600">Your Career.</span>
            </h1>

            <p className="mt-6 max-w-lg text-lg leading-8 text-slate-600">
              Discover the right opportunities, analyze your skills and
              build your career with intelligent AI-powered guidance.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <a href="#jobs" className="flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-4 font-semibold text-white shadow-xl shadow-blue-200 transition hover:-translate-y-1 hover:bg-blue-700">
                Explore Jobs <ArrowRight size={19} />
              </a>

              <a href="/register" className="rounded-xl border border-slate-200 bg-white px-6 py-4 font-semibold text-slate-700 transition hover:border-blue-300">
                Create Account
              </a>
            </div>

            <div className="mt-10 flex flex-wrap gap-6 text-sm text-slate-600">
              <span className="flex items-center gap-2">
                <CheckCircle2 className="text-green-500" size={18} />
                Smart job matching
              </span>
              <span className="flex items-center gap-2">
                <CheckCircle2 className="text-green-500" size={18} />
                AI career guidance
              </span>
            </div>
          </div>

          {/* HERO DASHBOARD CARD */}
          <div className="relative">
            <div className="absolute -right-10 -top-10 h-64 w-64 rounded-full bg-blue-200 opacity-40 blur-3xl" />

            <div className="relative rounded-3xl border border-slate-100 bg-white p-6 shadow-2xl shadow-blue-100 md:p-8">

              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-500">Career Overview</p>
                  <h3 className="mt-1 text-xl font-bold text-slate-900">Your Career Journey</h3>
                </div>
                <div className="rounded-xl bg-blue-50 p-3 text-blue-600">
                  <TrendingUp size={25} />
                </div>
              </div>

              <div className="mt-8 rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-600 p-6 text-white">
                <div className="flex items-center gap-2 text-sm text-blue-100">
                  <Sparkles size={17} />
                  AI Career Match
                </div>
                <div className="mt-3 text-4xl font-bold">92%</div>
                <p className="mt-2 text-sm text-blue-100">
                  Illustrative career compatibility score
                </p>
                <div className="mt-5 h-2 overflow-hidden rounded-full bg-blue-400">
                  <div className="h-full w-[92%] rounded-full bg-white" />
                </div>
              </div>

              <div className="mt-7 grid grid-cols-2 gap-4">
                <div className="rounded-2xl bg-slate-50 p-4">
                  <div className="text-sm text-slate-500">Recommended Jobs</div>
                  <div className="mt-2 text-2xl font-bold">24+</div>
                  <div className="mt-1 text-xs text-green-600">Explore opportunities</div>
                </div>

                <div className="rounded-2xl bg-slate-50 p-4">
                  <div className="text-sm text-slate-500">Skills to Improve</div>
                  <div className="mt-2 text-2xl font-bold">03</div>
                  <div className="mt-1 text-xs text-blue-600">Build your skills</div>
                </div>
              </div>

              <div className="mt-6 flex items-center gap-3 rounded-xl border border-slate-100 p-4">
                <div className="rounded-xl bg-green-50 p-3 text-green-600">
                  <CheckCircle2 size={23} />
                </div>
                <div>
                  <p className="font-semibold text-slate-800">Your next opportunity awaits!</p>
                  <p className="text-xs text-slate-500">Take the next step in your career.</p>
                </div>
              </div>

            </div>
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="border-y border-slate-100 bg-white py-10">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-8 px-6 text-center md:grid-cols-4">
          {[
            { icon: Users, number: "10K+", label: "Job Seekers" },
            { icon: Building2, number: "500+", label: "Companies" },
            { icon: BriefcaseBusiness, number: "2K+", label: "Job Opportunities" },
            { icon: Target, number: "AI", label: "Smart Matching" },
          ].map((item) => (
            <div key={item.label}>
              <item.icon className="mx-auto mb-3 text-blue-600" size={25} />
              <h3 className="text-2xl font-extrabold text-slate-900">{item.number}</h3>
              <p className="mt-1 text-sm text-slate-500">{item.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* JOB SEARCH */}
      <section id="jobs" className="bg-slate-50 py-24">
        <div className="mx-auto max-w-7xl px-6">

          <div className="text-center">
            <p className="font-semibold text-blue-600">FIND YOUR OPPORTUNITY</p>
            <h2 className="mt-3 text-3xl font-extrabold text-slate-900 md:text-4xl">
              Explore Latest Jobs
            </h2>
            <p className="mt-4 text-slate-500">
              Discover opportunities that match your career goals.
            </p>
          </div>

          <div className="mx-auto mt-10 grid max-w-4xl gap-3 rounded-2xl bg-white p-4 shadow-lg md:grid-cols-[1fr_1fr_auto]">
            <div className="flex items-center gap-3 rounded-xl bg-slate-50 px-4">
              <Search className="text-blue-600" size={20} />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Job title or company"
                className="w-full bg-transparent py-4 text-sm outline-none"
              />
            </div>

            <div className="flex items-center gap-3 rounded-xl bg-slate-50 px-4">
              <MapPin className="text-blue-600" size={20} />
              <input
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="Location"
                className="w-full bg-transparent py-4 text-sm outline-none"
              />
            </div>

            <button
              onClick={() => document.getElementById("job-results")?.scrollIntoView({ behavior: "smooth" })}
              className="rounded-xl bg-blue-600 px-7 py-4 font-semibold text-white hover:bg-blue-700"
            >
              Search Jobs
            </button>
          </div>

          <div id="job-results" className="mt-12 grid gap-6 md:grid-cols-3">
            {filteredJobs.length > 0 ? (
              filteredJobs.map((job) => (
                <div key={job.role} className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-xl">

                  <div className="flex items-center justify-between">
                    <div className={`flex h-12 w-12 items-center justify-center rounded-xl text-xl font-bold ${job.color}`}>
                      {job.letter}
                    </div>
                    <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-600">
                      {job.type}
                    </span>
                  </div>

                  <h3 className="mt-5 text-lg font-bold text-slate-900">{job.role}</h3>
                  <p className="mt-1 text-sm text-slate-500">{job.company}</p>

                  <div className="mt-5 flex items-center justify-between text-sm text-slate-500">
                    <span className="flex items-center gap-1"><MapPin size={15} />{job.location}</span>
                    <span className="font-semibold text-slate-800">{job.salary}</span>
                  </div>

                  <a href="/register" className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl border border-blue-100 py-3 font-semibold text-blue-600 transition hover:bg-blue-600 hover:text-white">
                    Apply Now <ArrowRight size={17} />
                  </a>
                </div>
              ))
            ) : (
              <div className="col-span-full rounded-2xl bg-white p-10 text-center text-slate-500">
                No matching jobs found. Try another search.
              </div>
            )}
          </div>
        </div>
      </section>

      {/* AI FEATURES */}
      <section id="features" className="py-24">
        <div className="mx-auto max-w-7xl px-6">

          <div className="text-center">
            <p className="font-semibold text-blue-600">POWERED BY ARTIFICIAL INTELLIGENCE</p>
            <h2 className="mt-3 text-3xl font-extrabold text-slate-900 md:text-4xl">
              Build Your Career Smarter
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-slate-500">
              Use intelligent tools to understand your strengths and find the right career opportunities.
            </p>
          </div>

          <div className="mt-14 grid gap-7 md:grid-cols-3">
            {features.map((feature) => (
              <div key={feature.title} className="rounded-2xl border border-slate-100 bg-white p-8 shadow-sm transition hover:-translate-y-2 hover:shadow-xl">
                <div className="inline-flex rounded-2xl bg-blue-50 p-4 text-blue-600">
                  <feature.icon size={29} />
                </div>
                <h3 className="mt-6 text-xl font-bold text-slate-900">{feature.title}</h3>
                <p className="mt-3 leading-7 text-slate-500">{feature.description}</p>
                <a href="/register" className="mt-6 inline-flex items-center gap-2 font-semibold text-blue-600">
                  Explore Feature <ArrowRight size={17} />
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ABOUT / CTA */}
      <section id="about" className="px-6 pb-24">
        <div className="mx-auto max-w-7xl overflow-hidden rounded-3xl bg-gradient-to-r from-blue-700 to-indigo-700 px-8 py-16 text-center text-white md:px-16">
          <Sparkles className="mx-auto mb-5" size={35} />
          <h2 className="text-3xl font-extrabold md:text-4xl">
            Ready to Take the Next Step?
          </h2>
          <p className="mx-auto mt-5 max-w-2xl leading-7 text-blue-100">
            Create your profile, discover opportunities and let AI help you move closer to your dream career.
          </p>
          <a href="/register" className="mt-8 inline-flex items-center gap-2 rounded-xl bg-white px-7 py-4 font-bold text-blue-700 transition hover:bg-blue-50">
            Get Started Today <ArrowRight size={19} />
          </a>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-slate-100 bg-slate-950 px-6 py-12 text-white">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-8 md:flex-row">
          <div>
            <h2 className="text-2xl font-extrabold">
              Career<span className="text-blue-400">Bridge</span> AI
            </h2>
            <p className="mt-3 max-w-sm text-sm leading-6 text-slate-400">
              Bridging the gap between skills and opportunities through intelligent career solutions.
            </p>
          </div>

          <div className="flex flex-wrap gap-8 text-sm text-slate-400">
            <a href="#home" className="hover:text-white">Home</a>
            <a href="#jobs" className="hover:text-white">Jobs</a>
            <a href="#features" className="hover:text-white">Features</a>
            <a href="/login" className="hover:text-white">Login</a>
          </div>
        </div>

        <div className="mx-auto mt-10 max-w-7xl border-t border-slate-800 pt-6 text-center text-xs text-slate-500">
          © 2026 CareerBridge AI. All rights reserved.
        </div>
      </footer>

    </main>
  );
}
