
"use client";

import Link from "next/link";
import {
  BriefcaseBusiness,
  Users,
  UserRound,
  FileText,
  Plus,
  Eye,
  ArrowRight,
  MapPin,
} from "lucide-react";
import { useAppContext } from "../../../context/AppContext";

export default function RecruiterDashboard() {
  const { jobs, applications } = useAppContext();

  const stats = [
    {
      title: "Total Job Posts",
      value: jobs.length,
      icon: BriefcaseBusiness,
      color: "text-blue-600",
      bg: "bg-blue-50",
    },
    {
      title: "Total Applicants",
      value: applications.length,
      icon: Users,
      color: "text-purple-600",
      bg: "bg-purple-50",
    },
    {
      title: "Shortlisted",
      value: applications.filter(
        (a) => a.status === "Shortlisted"
      ).length,
      icon: UserRound,
      color: "text-green-600",
      bg: "bg-green-50",
    },
    {
      title: "Active Vacancies",
      value: jobs.filter(
        (job) => job.status !== "Closed"
      ).length,
      icon: FileText,
      color: "text-orange-600",
      bg: "bg-orange-50",
    },
  ];

  return (
    <div className="min-h-screen bg-slate-50 p-5 md:p-8">
      <div className="mx-auto max-w-7xl">

        {/* Header */}
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h1 className="text-2xl font-bold text-slate-900 md:text-3xl">
              Recruiter Dashboard
            </h1>
            <p className="mt-2 text-sm text-slate-500">
              Manage your job postings and track applicants.
            </p>
          </div>

          <Link
            href="/recruiter/jobs"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white hover:bg-blue-700"
          >
            <Plus size={18} />
            Post a Job
          </Link>
        </div>

        {/* Statistics */}
        <div className="mb-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.title}
                className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm"
              >
                <div
                  className={`mb-4 inline-flex rounded-xl p-3 ${item.bg} ${item.color}`}
                >
                  <Icon size={24} />
                </div>

                <p className="text-sm text-slate-500">
                  {item.title}
                </p>

                <h2 className="mt-2 text-3xl font-bold text-slate-900">
                  {item.value}
                </h2>
              </div>
            );
          })}
        </div>

        {/* Recent Job Posts */}
        <div className="mb-8 rounded-2xl border border-slate-100 bg-white p-5 shadow-sm md:p-6">
          <div className="mb-6 flex items-center justify-between">
            <div>
              <h2 className="text-lg font-bold text-slate-900">
                Recent Job Posts
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                Your recently posted opportunities
              </p>
            </div>

            <Link
              href="/recruiter/jobs"
              className="flex items-center gap-1 text-sm font-semibold text-blue-600 hover:underline"
            >
              Manage Jobs <ArrowRight size={16} />
            </Link>
          </div>

          <div className="space-y-4">
            {jobs.slice(0, 3).map((job) => {
              const applicantCount = applications.filter(
                (a) => a.jobId === job.id
              ).length;

              return (
                <div
                  key={job.id}
                  className="flex flex-col justify-between gap-4 rounded-xl border border-slate-100 p-4 sm:flex-row sm:items-center"
                >
                  <div>
                    <h3 className="font-semibold text-slate-900">
                      {job.title}
                    </h3>

                    <p className="mt-1 text-sm text-slate-500">
                      {job.company}
                    </p>

                    <div className="mt-2 flex flex-wrap gap-3 text-xs text-slate-500">
                      <span className="flex items-center gap-1">
                        <MapPin size={14} />
                        {job.location}
                      </span>

                      <span>{job.type}</span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between gap-4 sm:justify-end">
                    <div>
                      <p className="text-lg font-bold text-slate-900">
                        {applicantCount}
                      </p>
                      <p className="text-xs text-slate-500">
                        Applicants
                      </p>
                    </div>

                    <span className="rounded-full bg-green-50 px-3 py-1.5 text-xs font-semibold text-green-700">
                      {job.status || "Active"}
                    </span>
                  </div>
                </div>
              );
            })}

            {jobs.length === 0 && (
              <p className="py-8 text-center text-sm text-slate-500">
                No jobs posted yet. Start by posting your first job.
              </p>
            )}
          </div>
        </div>

        {/* Recent Applicants */}
        <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm md:p-6">
          <div className="mb-6 flex items-center justify-between">
            <div>
              <h2 className="text-lg font-bold text-slate-900">
                Recent Applicants
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                Candidates who applied for your jobs
              </p>
            </div>

            <Link
              href="/recruiter/applicants"
              className="flex items-center gap-1 text-sm font-semibold text-blue-600 hover:underline"
            >
              View All <ArrowRight size={16} />
            </Link>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[550px] text-left">
              <thead className="bg-slate-50 text-xs uppercase text-slate-500">
                <tr>
                  <th className="px-5 py-4">Candidate</th>
                  <th className="px-5 py-4">Position</th>
                  <th className="px-5 py-4">Status</th>
                  <th className="px-5 py-4">Action</th>
                </tr>
              </thead>

              <tbody>
                {applications.slice(0, 5).map((person) => (
                  <tr key={person.id} className="border-t">
                    <td className="px-5 py-4 font-semibold text-slate-800">
                      {person.student}
                    </td>

                    <td className="px-5 py-4 text-sm text-slate-600">
                      {person.jobTitle}
                    </td>

                    <td className="px-5 py-4">
                      <span className="rounded-full bg-blue-50 px-3 py-1.5 text-xs font-semibold text-blue-700">
                        {person.status}
                      </span>
                    </td>

                    <td className="px-5 py-4">
                      <Link
                        href="/recruiter/applicants"
                        className="inline-flex items-center gap-1 text-sm font-semibold text-blue-600 hover:underline"
                      >
                        <Eye size={16} />
                        View
                      </Link>
                    </td>
                  </tr>
                ))}

                {applications.length === 0 && (
                  <tr>
                    <td
                      colSpan="4"
                      className="p-8 text-center text-sm text-slate-500"
                    >
                      No applicants yet.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

      </div>
    </div>
  );
}
