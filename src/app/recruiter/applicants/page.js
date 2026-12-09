
"use client";

import { useAppContext } from "../../../context/AppContext";
import {
  Users,
  BriefcaseBusiness,
  FileText,
  Search,
} from "lucide-react";
import { useState } from "react";

export default function RecruiterApplicantsPage() {
  const { applications, updateApplicationStatus } = useAppContext();
  const [search, setSearch] = useState("");

  const filteredApplications = applications.filter((application) =>
    `${application.student} ${application.jobTitle} ${application.company}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  const statusOptions = [
    "Applied",
    "Reviewed",
    "Shortlisted",
    "Selected",
    "Rejected",
  ];

  const statusColors = {
    Applied: "bg-blue-100 text-blue-700",
    Reviewed: "bg-yellow-100 text-yellow-700",
    Shortlisted: "bg-purple-100 text-purple-700",
    Selected: "bg-green-100 text-green-700",
    Rejected: "bg-red-100 text-red-700",
  };

  return (
    <div className="min-h-screen bg-gray-50 px-5 py-10">
      <div className="mx-auto max-w-6xl">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">
            Manage Applicants
          </h1>
          <p className="mt-2 text-gray-500">
            Review applications and update candidate status.
          </p>
        </div>

        <div className="mb-8 grid gap-5 sm:grid-cols-3">
          <div className="rounded-2xl bg-white p-5 shadow-sm">
            <Users className="mb-3 text-blue-600" size={25} />
            <p className="text-sm text-gray-500">Total Applicants</p>
            <h2 className="mt-1 text-3xl font-bold text-gray-900">
              {applications.length}
            </h2>
          </div>

          <div className="rounded-2xl bg-white p-5 shadow-sm">
            <FileText className="mb-3 text-purple-600" size={25} />
            <p className="text-sm text-gray-500">Shortlisted</p>
            <h2 className="mt-1 text-3xl font-bold text-gray-900">
              {applications.filter(
                (app) => app.status === "Shortlisted"
              ).length}
            </h2>
          </div>

          <div className="rounded-2xl bg-white p-5 shadow-sm">
            <BriefcaseBusiness className="mb-3 text-green-600" size={25} />
            <p className="text-sm text-gray-500">Selected</p>
            <h2 className="mt-1 text-3xl font-bold text-gray-900">
              {applications.filter(
                (app) => app.status === "Selected"
              ).length}
            </h2>
          </div>
        </div>

        <div className="mb-6 rounded-2xl bg-white p-4 shadow-sm">
          <div className="relative">
            <Search
              size={20}
              className="absolute left-4 top-3.5 text-gray-400"
            />
            <input
              type="text"
              placeholder="Search applicant or job..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full rounded-xl border border-gray-200 py-3 pl-12 pr-4 outline-none focus:border-blue-500"
            />
          </div>
        </div>

        <div className="overflow-hidden rounded-2xl bg-white shadow-sm">
          <div className="border-b border-gray-100 p-5">
            <h2 className="text-xl font-bold text-gray-900">
              Application Records
            </h2>
          </div>

          {filteredApplications.length === 0 ? (
            <div className="p-12 text-center">
              <Users
                size={45}
                className="mx-auto mb-4 text-gray-300"
              />
              <h3 className="font-semibold text-gray-800">
                No applicants found
              </h3>
              <p className="mt-2 text-sm text-gray-500">
                Applications will appear here when students apply for jobs.
              </p>
            </div>
          ) : (
            <div className="divide-y divide-gray-100">
              {filteredApplications.map((application) => (
                <div
                  key={application.id}
                  className="flex flex-col justify-between gap-5 p-5 md:flex-row md:items-center"
                >
                  <div>
                    <h3 className="font-bold text-gray-900">
                      {application.student}
                    </h3>
                    <p className="mt-1 text-sm text-blue-600">
                      {application.jobTitle}
                    </p>
                    <p className="mt-1 text-sm text-gray-500">
                      {application.company}
                    </p>
                  </div>

                  <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
                    <span
                      className={`w-fit rounded-full px-3 py-2 text-xs font-semibold ${
                        statusColors[application.status] ||
                        "bg-gray-100 text-gray-700"
                      }`}
                    >
                      {application.status}
                    </span>

                    <select
                      value={application.status}
                      onChange={(e) =>
                        updateApplicationStatus(
                          application.id,
                          e.target.value
                        )
                      }
                      className="rounded-xl border border-gray-200 px-4 py-2 text-sm outline-none focus:border-blue-500"
                    >
                      {statusOptions.map((status) => (
                        <option key={status} value={status}>
                          {status}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
