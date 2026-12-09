
"use client";

import Link from "next/link";
import { useAppContext } from "../../../context/AppContext";
import {
  LayoutDashboard,
  BriefcaseBusiness,
  FileText,
  BrainCircuit,
  UserRound,
  Settings,
  Bell,
  ArrowUpRight,
  MapPin,
  Clock,
  TrendingUp,
  Target,
  Sparkles,
} from "lucide-react";

const jobs = [
  {
    title: "Frontend Developer Intern",
    company: "TechNova",
    location: "Bengaluru",
    type: "Internship",
    match: 95,
  },
  {
    title: "React Developer",
    company: "CodeCraft Solutions",
    location: "Remote",
    type: "Full-time",
    match: 89,
  },
  {
    title: "Software Engineer Intern",
    company: "InnovateLabs",
    location: "Hyderabad",
    type: "Internship",
    match: 84,
  },
];

export default function StudentDashboard() {
  const { applications } = useAppContext();

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800">
      <div className="flex min-h-screen">

        {/* Sidebar */}
        <aside className="hidden w-64 flex-col border-r bg-white p-6 md:flex">
          <Link href="/" className="mb-10 text-2xl font-bold text-blue-700">
            CareerBridge<span className="text-purple-600">.</span>
          </Link>

          <p className="mb-4 text-xs font-semibold uppercase tracking-wider text-slate-400">
            Menu
          </p>

          <nav className="space-y-2">
            <Link
              href="/student/dashboard"
              className="flex items-center gap-3 rounded-xl bg-blue-50 px-4 py-3 font-semibold text-blue-700"
            >
              <LayoutDashboard size={19} /> Dashboard
            </Link>

            <Link
              href="/jobs"
              className="flex items-center gap-3 rounded-xl px-4 py-3 text-slate-600 hover:bg-slate-100"
            >
              <BriefcaseBusiness size={19} /> Find Jobs
            </Link>

            <Link
              href="/student/applications"
              className="flex items-center gap-3 rounded-xl px-4 py-3 text-slate-600 hover:bg-slate-100"
            >
              <FileText size={19} /> My Applications
            </Link>

            <Link
              href="/student/resume-analyzer"
              className="flex items-center gap-3 rounded-xl px-4 py-3 text-slate-600 hover:bg-slate-100"
            >
              <BrainCircuit size={19} /> Resume Analyzer
            </Link>

            <Link
              href="/student/profile"
              className="flex items-center gap-3 rounded-xl px-4 py-3 text-slate-600 hover:bg-slate-100"
            >
              <UserRound size={19} /> My Profile
            </Link>
          </nav>

          <div className="mt-auto">
            <Link
              href="/student/settings"
              className="flex items-center gap-3 rounded-xl px-4 py-3 text-slate-600 hover:bg-slate-100"
            >
              <Settings size={19} /> Settings
            </Link>

            <div className="mt-5 rounded-2xl bg-blue-50 p-4">
              <Sparkles className="mb-2 text-blue-600" size={22} />
              <p className="font-semibold">Career tip</p>
              <p className="mt-1 text-sm text-slate-600">
                Keep your skills updated to improve your job matches.
              </p>
            </div>
          </div>
        </aside>

        {/* Main Content */}
        <main className="min-w-0 flex-1">

          {/* Topbar */}
          <header className="flex items-center justify-between border-b bg-white px-5 py-4 md:px-8">
            <div>
              <h1 className="text-xl font-bold">Student Dashboard</h1>
              <p className="text-sm text-slate-500">
                Your career journey starts here.
              </p>
            </div>

            <div className="flex items-center gap-4">
              <button className="rounded-full bg-slate-100 p-2 text-slate-600">
                <Bell size={20} />
              </button>

              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-100 font-bold text-blue-700">
                S
              </div>
            </div>
          </header>

          <div className="space-y-8 p-5 md:p-8">

            {/* Welcome */}
            <section className="rounded-3xl bg-gradient-to-r from-blue-700 to-indigo-600 p-7 text-white md:p-9">
              <p className="text-sm text-blue-100">WELCOME BACK</p>
              <h2 className="mt-2 text-3xl font-bold">
                Hello, Student! 👋
              </h2>
              <p className="mt-3 max-w-xl text-blue-100">
                Explore opportunities, improve your skills and take the next
                step towards your dream career.
              </p>

              <Link
                href="/jobs"
                className="mt-6 inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 font-semibold text-blue-700 hover:bg-blue-50"
              >
                Explore Jobs <ArrowUpRight size={18} />
              </Link>
            </section>

            {/* Stats */}
            <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
              {[
                {
                  title: "Applications Sent",
                  value: applications.length,
                  icon: FileText,
                  color: "text-blue-600",
                  bg: "bg-blue-50",
                },
                {
                  title: "Jobs Shortlisted",
                  value: applications.filter(
                    (app) => app.status === "Shortlisted"
                  ).length,
                  icon: BriefcaseBusiness,
                  color: "text-purple-600",
                  bg: "bg-purple-50",
                },
                {
                  title: "Profile Completion",
                  value: "75%",
                  icon: UserRound,
                  color: "text-green-600",
                  bg: "bg-green-50",
                },
                {
                  title: "AI Match Score",
                  value: "92%",
                  icon: Target,
                  color: "text-orange-600",
                  bg: "bg-orange-50",
                },
              ].map((item) => {
                const Icon = item.icon;

                return (
                  <div
                    key={item.title}
                    className="rounded-2xl border bg-white p-5"
                  >
                    <div
                      className={`mb-4 inline-flex rounded-xl p-3 ${item.bg} ${item.color}`}
                    >
                      <Icon size={22} />
                    </div>

                    <p className="text-sm text-slate-500">{item.title}</p>
                    <h3 className="mt-1 text-2xl font-bold">{item.value}</h3>
                  </div>
                );
              })}
            </section>

            {/* Recommended Jobs */}
            <section>
              <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 className="text-xl font-bold">Recommended Jobs</h2>
                  <p className="mt-1 text-sm text-slate-500">
                    Opportunities that may match your profile.
                  </p>
                </div>

                <Link
                  href="/jobs"
                  className="text-sm font-semibold text-blue-700 hover:underline"
                >
                  View all jobs →
                </Link>
              </div>

              <div className="grid gap-4 lg:grid-cols-3">
                {jobs.map((job) => (
                  <div
                    key={job.title}
                    className="rounded-2xl border bg-white p-5 transition hover:-translate-y-1 hover:shadow-md"
                  >
                    <div className="flex items-start justify-between">
                      <div className="rounded-xl bg-blue-50 p-3 text-blue-700">
                        <BriefcaseBusiness size={22} />
                      </div>

                      <span className="rounded-full bg-green-50 px-3 py-1 text-xs font-semibold text-green-700">
                        {job.match}% Match
                      </span>
                    </div>

                    <h3 className="mt-5 font-bold">{job.title}</h3>
                    <p className="mt-1 text-sm text-slate-500">
                      {job.company}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-3 text-xs text-slate-500">
                      <span className="flex items-center gap-1">
                        <MapPin size={14} /> {job.location}
                      </span>

                      <span className="flex items-center gap-1">
                        <Clock size={14} /> {job.type}
                      </span>
                    </div>

                    <Link
                      href="/jobs"
                      className="mt-5 block rounded-xl border border-blue-200 py-2.5 text-center text-sm font-semibold text-blue-700 hover:bg-blue-50"
                    >
                      View Details
                    </Link>
                  </div>
                ))}
              </div>
            </section>

            {/* Applications and Progress */}
            <section className="grid gap-6 xl:grid-cols-3">

              {/* Recent Applications */}
              <div className="rounded-2xl border bg-white p-6 xl:col-span-2">
                <h2 className="text-lg font-bold">Recent Applications</h2>

                <div className="mt-5 space-y-4">
                  {applications.length === 0 ? (
                    <p className="py-5 text-sm text-slate-500">
                      You haven't applied for any jobs yet. Explore jobs to
                      get started!
                    </p>
                  ) : (
                    applications.map((app) => (
                      <div
                        key={app.id}
                        className="flex flex-wrap items-center justify-between gap-3 border-b pb-4 last:border-0 last:pb-0"
                      >
                        <div>
                          <h3 className="font-semibold">{app.jobTitle}</h3>
                          <p className="mt-1 text-sm text-slate-500">
                            {app.company}
                          </p>
                        </div>

                        <span
                          className={`rounded-full px-3 py-1.5 text-xs font-semibold ${
                            app.status === "Shortlisted" ||
                            app.status === "Selected"
                              ? "bg-green-50 text-green-700"
                              : app.status === "Reviewed"
                              ? "bg-yellow-50 text-yellow-700"
                              : app.status === "Rejected"
                              ? "bg-red-50 text-red-700"
                              : "bg-blue-50 text-blue-700"
                          }`}
                        >
                          {app.status}
                        </span>
                      </div>
                    ))
                  )}
                </div>
              </div>

              {/* Profile Progress */}
              <div className="rounded-2xl border bg-white p-6">
                <div className="flex items-center gap-2">
                  <TrendingUp className="text-blue-600" size={21} />
                  <h2 className="text-lg font-bold">Profile Progress</h2>
                </div>

                <div className="mt-6 flex items-center justify-between">
                  <span className="text-sm text-slate-500">
                    Profile completed
                  </span>
                  <span className="font-bold text-blue-700">75%</span>
                </div>

                <div className="mt-3 h-3 overflow-hidden rounded-full bg-slate-100">
                  <div className="h-full w-3/4 rounded-full bg-blue-600" />
                </div>

                <p className="mt-4 text-sm leading-6 text-slate-500">
                  Add your education, skills and resume to complete your
                  profile.
                </p>

                <Link
                  href="/student/profile"
                  className="mt-5 block rounded-xl bg-blue-600 py-3 text-center text-sm font-semibold text-white hover:bg-blue-700"
                >
                  Complete Profile
                </Link>
              </div>
            </section>
          </div>
        </main>
      </div>
    </div>
  );
}
