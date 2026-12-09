
"use client";

import { useState } from "react";
import { useAppContext } from "../../context/AppContext";
import {
  Search,
  MapPin,
  BriefcaseBusiness,
  Bookmark,
  IndianRupee,
} from "lucide-react";

export default function JobsPage() {
  const { jobs, applyForJob } = useAppContext();

  const [search, setSearch] = useState("");
  const [location, setLocation] = useState("");
  const [jobType, setJobType] = useState("All");
  const [savedJobs, setSavedJobs] = useState([]);

  function toggleSave(id) {
    setSavedJobs((previous) =>
      previous.includes(id)
        ? previous.filter((jobId) => jobId !== id)
        : [...previous, id]
    );
  }

  function handleApply(job) {
    const alreadyApplied = applications.some(
      (application) => application.jobId === job.id
    );

    if (alreadyApplied) {
      alert("You have already applied for this job.");
      return;
    }

    applyForJob(job, "Student");
    alert("Application submitted successfully!");
  }

  const { applications } = useAppContext();

  const filteredJobs = jobs.filter((job) => {
    const matchesSearch = `${job.title} ${job.company} ${
      Array.isArray(job.skills) ? job.skills.join(" ") : ""
    }`
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesLocation = job.location
      .toLowerCase()
      .includes(location.toLowerCase());

    const matchesType =
      jobType === "All" || job.type === jobType;

    return matchesSearch && matchesLocation && matchesType;
  });

  return (
    <div className="min-h-screen bg-gray-50 px-5 py-10">
      <div className="mx-auto max-w-6xl">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">
            Explore Jobs
          </h1>
          <p className="mt-2 text-gray-500">
            Discover opportunities posted by recruiters.
          </p>
        </div>

        <div className="mb-8 grid gap-4 rounded-2xl bg-white p-5 shadow-sm md:grid-cols-3">
          <div className="relative">
            <Search
              className="absolute left-4 top-3.5 text-gray-400"
              size={20}
            />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search job title, company or skills"
              className="w-full rounded-xl border border-gray-200 py-3 pl-12 pr-4 outline-none focus:border-blue-500"
            />
          </div>

          <div className="relative">
            <MapPin
              className="absolute left-4 top-3.5 text-gray-400"
              size={20}
            />
            <input
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              placeholder="Search location"
              className="w-full rounded-xl border border-gray-200 py-3 pl-12 pr-4 outline-none focus:border-blue-500"
            />
          </div>

          <select
            value={jobType}
            onChange={(e) => setJobType(e.target.value)}
            className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none focus:border-blue-500"
          >
            <option value="All">All Job Types</option>
            <option value="Full Time">Full Time</option>
            <option value="Part Time">Part Time</option>
            <option value="Internship">Internship</option>
            <option value="Remote">Remote</option>
          </select>
        </div>

        <div className="mb-5 flex items-center justify-between">
          <h2 className="text-xl font-bold text-gray-900">
            Available Opportunities
          </h2>
          <span className="text-sm text-gray-500">
            {filteredJobs.length} jobs found
          </span>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          {filteredJobs.map((job) => {
            const isApplied = applications.some(
              (application) => application.jobId === job.id
            );

            return (
              <div
                key={job.id}
                className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
              >
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="text-lg font-bold text-gray-900">
                      {job.title}
                    </h3>
                    <p className="mt-1 font-medium text-blue-600">
                      {job.company}
                    </p>
                  </div>

                  <button
                    onClick={() => toggleSave(job.id)}
                    aria-label="Save job"
                    className={`rounded-xl p-3 ${
                      savedJobs.includes(job.id)
                        ? "bg-blue-100 text-blue-600"
                        : "bg-gray-100 text-gray-500"
                    }`}
                  >
                    <Bookmark
                      size={20}
                      fill={
                        savedJobs.includes(job.id)
                          ? "currentColor"
                          : "none"
                      }
                    />
                  </button>
                </div>

                <div className="mt-5 flex flex-wrap gap-4 text-sm text-gray-500">
                  <span className="flex items-center gap-1">
                    <MapPin size={16} />
                    {job.location}
                  </span>

                  <span className="flex items-center gap-1">
                    <BriefcaseBusiness size={16} />
                    {job.type}
                  </span>
                </div>

                <div className="mt-4 flex items-center gap-2 text-sm font-medium text-gray-700">
                  <IndianRupee size={16} />
                  {job.salary}
                </div>

                <p className="mt-2 text-sm text-gray-500">
                  Experience: {job.experience}
                </p>

                <div className="mt-4 flex flex-wrap gap-2">
                  {(Array.isArray(job.skills) ? job.skills : []).map(
                    (skill, index) => (
                      <span
                        key={index}
                        className="rounded-full bg-blue-50 px-3 py-1 text-xs font-medium text-blue-700"
                      >
                        {skill}
                      </span>
                    )
                  )}
                </div>

                <button
                  onClick={() => handleApply(job)}
                  disabled={isApplied}
                  className={`mt-6 w-full rounded-xl py-3 font-semibold text-white ${
                    isApplied
                      ? "cursor-not-allowed bg-green-600"
                      : "bg-blue-600 hover:bg-blue-700"
                  }`}
                >
                  {isApplied ? "Already Applied" : "Apply Now"}
                </button>
              </div>
            );
          })}
        </div>

        {filteredJobs.length === 0 && (
          <div className="rounded-2xl bg-white p-10 text-center">
            <h3 className="font-semibold text-gray-800">
              No jobs found
            </h3>
            <p className="mt-2 text-sm text-gray-500">
              Try changing your search filters.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
