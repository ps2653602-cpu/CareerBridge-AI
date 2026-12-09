
"use client";

import {
  MapPin,
  BriefcaseBusiness,
  IndianRupee,
  Bookmark,
} from "lucide-react";

export default function JobCard({
  job,
  onApply,
  isApplied = false,
  isSaved = false,
  onSave,
}) {
  return (
    <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm transition hover:shadow-md">
      <div className="flex items-start justify-between">
        <div>
          <h3 className="text-lg font-bold text-gray-900">
            {job.title}
          </h3>
          <p className="mt-1 font-medium text-blue-600">
            {job.company}
          </p>
        </div>

        {onSave && (
          <button
            onClick={onSave}
            aria-label="Save job"
            className="rounded-xl bg-gray-100 p-3 text-gray-600 hover:bg-blue-100 hover:text-blue-600"
          >
            <Bookmark
              size={20}
              fill={isSaved ? "currentColor" : "none"}
            />
          </button>
        )}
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

      <p className="mt-4 flex items-center gap-1 text-sm font-medium text-gray-700">
        <IndianRupee size={16} />
        {job.salary}
      </p>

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

      {onApply && (
        <button
          onClick={onApply}
          disabled={isApplied}
          className={`mt-6 w-full rounded-xl py-3 font-semibold text-white ${
            isApplied
              ? "cursor-not-allowed bg-green-600"
              : "bg-blue-600 hover:bg-blue-700"
          }`}
        >
          {isApplied ? "Already Applied" : "Apply Now"}
        </button>
      )}
    </div>
  );
}
