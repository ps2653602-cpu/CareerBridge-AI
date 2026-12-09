
"use client";

import { useAppContext } from "../../../context/AppContext";
import {
  BriefcaseBusiness,
  MapPin,
  Clock,
  FileText,
} from "lucide-react";

export default function StudentApplicationsPage() {
  const { applications } = useAppContext();

  const statusColors = {
    Applied: "bg-blue-100 text-blue-700",
    Reviewed: "bg-yellow-100 text-yellow-700",
    Shortlisted: "bg-purple-100 text-purple-700",
    Rejected: "bg-red-100 text-red-700",
    Selected: "bg-green-100 text-green-700",
  };

  return (
    <div className="min-h-screen bg-gray-50 px-5 py-10">
      <div className="mx-auto max-w-6xl">
        <h1 className="text-3xl font-bold text-gray-900">
          My Applications
        </h1>

        <p className="mt-2 text-gray-500">
          Track the progress of your job applications.
        </p>

        <div className="mt-8 grid gap-5 sm:grid-cols-3">
          <div className="rounded-2xl bg-white p-5 shadow-sm">
            <p className="text-sm text-gray-500">Total Applications</p>
            <h2 className="mt-2 text-3xl font-bold text-gray-900">
              {applications.length}
            </h2>
          </div>

          <div className="rounded-2xl bg-white p-5 shadow-sm">
            <p className="text-sm text-gray-500">Under Review</p>
            <h2 className="mt-2 text-3xl font-bold text-yellow-600">
              {applications.filter((app) =>
                ["Reviewed", "Shortlisted"].includes(app.status)
              ).length}
            </h2>
          </div>

          <div className="rounded-2xl bg-white p-5 shadow-sm">
            <p className="text-sm text-gray-500">Selected</p>
            <h2 className="mt-2 text-3xl font-bold text-green-600">
              {applications.filter((app) => app.status === "Selected").length}
            </h2>
          </div>
        </div>

        <div className="mt-8">
          <h2 className="mb-5 text-xl font-bold text-gray-900">
            Application History
          </h2>

          {applications.length === 0 ? (
            <div className="rounded-2xl bg-white p-12 text-center shadow-sm">
              <FileText
                size={45}
                className="mx-auto mb-4 text-gray-300"
              />
              <h3 className="text-lg font-semibold text-gray-800">
                No applications yet
              </h3>
              <p className="mt-2 text-sm text-gray-500">
                Explore available jobs and apply for opportunities.
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {applications.map((application) => (
                <div
                  key={application.id}
                  className="rounded-2xl bg-white p-6 shadow-sm"
                >
                  <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                    <div>
                      <h3 className="text-lg font-bold text-gray-900">
                        {application.jobTitle}
                      </h3>

                      <p className="mt-1 font-medium text-blue-600">
                        {application.company}
                      </p>

                      <p className="mt-3 flex items-center gap-2 text-sm text-gray-500">
                        <BriefcaseBusiness size={16} />
                        Applicant: {application.student}
                      </p>
                    </div>

                    <div className="flex flex-col items-start gap-3 sm:items-end">
                      <span
                        className={`rounded-full px-4 py-2 text-sm font-semibold ${
                          statusColors[application.status] ||
                          "bg-gray-100 text-gray-700"
                        }`}
                      >
                        {application.status}
                      </span>

                      <span className="flex items-center gap-1 text-xs text-gray-400">
                        <Clock size={14} />
                        Application submitted
                      </span>
                    </div>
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
