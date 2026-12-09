
"use client";

import { useState } from "react";
import { useAppContext } from "../../../../context/AppContext";
import {
  Plus,
  Pencil,
  Trash2,
  X,
  Search,
  MapPin,
  BriefcaseBusiness,
} from "lucide-react";

export default function RecruiterJobsPage() {
  const { jobs, addJob, updateJob, deleteJob } = useAppContext();

  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [search, setSearch] = useState("");
  const [error, setError] = useState("");

  const emptyForm = {
    title: "",
    company: "",
    location: "",
    type: "Full Time",
    salary: "",
    experience: "",
    skills: "",
  };

  const [formData, setFormData] = useState(emptyForm);

  function handleChange(e) {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  }

  function openAddForm() {
    setEditingId(null);
    setFormData(emptyForm);
    setError("");
    setShowForm(true);
  }

  function handleEdit(job) {
    setEditingId(job.id);
    setFormData({
      title: job.title || "",
      company: job.company || "",
      location: job.location || "",
      type: job.type || "Full Time",
      salary: job.salary || "",
      experience: job.experience || "",
      skills: Array.isArray(job.skills)
        ? job.skills.join(", ")
        : job.skills || "",
    });
    setError("");
    setShowForm(true);
  }

  function handleSubmit(e) {
    e.preventDefault();

    if (
      !formData.title.trim() ||
      !formData.company.trim() ||
      !formData.location.trim() ||
      !formData.salary.trim() ||
      !formData.experience.trim() ||
      !formData.skills.trim()
    ) {
      setError("Please fill in all fields.");
      return;
    }

    const jobData = {
      ...formData,
      skills: formData.skills
        .split(",")
        .map((skill) => skill.trim())
        .filter(Boolean),
    };

    if (editingId !== null) {
      updateJob(editingId, jobData);
    } else {
      addJob(jobData);
    }

    setFormData(emptyForm);
    setEditingId(null);
    setShowForm(false);
    setError("");
  }

  function handleDelete(id) {
    if (window.confirm("Are you sure you want to delete this job?")) {
      deleteJob(id);
    }
  }

  const filteredJobs = jobs.filter((job) =>
    `${job.title} ${job.company} ${job.location}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  const inputStyle =
    "w-full rounded-xl border border-gray-200 px-4 py-3 text-gray-800 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100";

  return (
    <div className="min-h-screen bg-gray-50 p-5 md:p-10">
      <div className="mx-auto max-w-6xl">
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">
              Manage Jobs
            </h1>
            <p className="mt-2 text-gray-500">
              Create, update and manage your job opportunities.
            </p>
          </div>

          <button
            onClick={openAddForm}
            className="flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3 font-semibold text-white hover:bg-blue-700"
          >
            <Plus size={20} />
            Post New Job
          </button>
        </div>

        <div className="mb-6 rounded-2xl bg-white p-4 shadow-sm">
          <div className="relative">
            <Search
              className="absolute left-4 top-3.5 text-gray-400"
              size={20}
            />
            <input
              type="text"
              placeholder="Search jobs by title, company or location..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full rounded-xl border border-gray-200 py-3 pl-12 pr-4 outline-none focus:border-blue-500"
            />
          </div>
        </div>

        {showForm && (
          <div className="mb-8 rounded-2xl bg-white p-6 shadow-sm">
            <div className="mb-6 flex items-center justify-between">
              <h2 className="text-xl font-bold text-gray-900">
                {editingId !== null ? "Edit Job" : "Post a New Job"}
              </h2>

              <button
                onClick={() => {
                  setShowForm(false);
                  setError("");
                }}
                className="rounded-lg p-2 text-gray-500 hover:bg-gray-100"
              >
                <X size={22} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid gap-4 md:grid-cols-2">
                <input
                  name="title"
                  value={formData.title}
                  onChange={handleChange}
                  placeholder="Job Title"
                  className={inputStyle}
                />

                <input
                  name="company"
                  value={formData.company}
                  onChange={handleChange}
                  placeholder="Company Name"
                  className={inputStyle}
                />

                <input
                  name="location"
                  value={formData.location}
                  onChange={handleChange}
                  placeholder="Location"
                  className={inputStyle}
                />

                <select
                  name="type"
                  value={formData.type}
                  onChange={handleChange}
                  className={inputStyle}
                >
                  <option>Full Time</option>
                  <option>Part Time</option>
                  <option>Internship</option>
                  <option>Remote</option>
                </select>

                <input
                  name="salary"
                  value={formData.salary}
                  onChange={handleChange}
                  placeholder="Salary (e.g. ₹3-5 LPA)"
                  className={inputStyle}
                />

                <input
                  name="experience"
                  value={formData.experience}
                  onChange={handleChange}
                  placeholder="Experience (e.g. Fresher)"
                  className={inputStyle}
                />
              </div>

              <input
                name="skills"
                value={formData.skills}
                onChange={handleChange}
                placeholder="Required Skills (comma separated)"
                className={inputStyle}
              />

              {error && (
                <p className="text-sm font-medium text-red-600">
                  {error}
                </p>
              )}

              <button
                type="submit"
                className="rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white hover:bg-blue-700"
              >
                {editingId !== null ? "Update Job" : "Publish Job"}
              </button>
            </form>
          </div>
        )}

        <div className="mb-5 flex items-center justify-between">
          <h2 className="text-xl font-bold text-gray-900">
            Your Job Listings
          </h2>
          <span className="text-sm text-gray-500">
            {filteredJobs.length} jobs found
          </span>
        </div>

        <div className="space-y-4">
          {filteredJobs.map((job) => (
            <div
              key={job.id}
              className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm"
            >
              <div className="flex flex-col justify-between gap-4 sm:flex-row">
                <div>
                  <h3 className="text-lg font-bold text-gray-900">
                    {job.title}
                  </h3>

                  <p className="mt-1 font-medium text-blue-600">
                    {job.company}
                  </p>

                  <div className="mt-3 flex flex-wrap gap-4 text-sm text-gray-500">
                    <span className="flex items-center gap-1">
                      <MapPin size={16} />
                      {job.location}
                    </span>

                    <span className="flex items-center gap-1">
                      <BriefcaseBusiness size={16} />
                      {job.type}
                    </span>
                  </div>

                  <p className="mt-3 text-sm text-gray-600">
                    Salary: {job.salary} | Experience: {job.experience}
                  </p>

                  <div className="mt-3 flex flex-wrap gap-2">
                    {(Array.isArray(job.skills)
                      ? job.skills
                      : []
                    ).map((skill, index) => (
                      <span
                        key={index}
                        className="rounded-full bg-blue-50 px-3 py-1 text-xs font-medium text-blue-700"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex gap-2 sm:self-start">
                  <button
                    onClick={() => handleEdit(job)}
                    className="flex items-center gap-2 rounded-lg bg-blue-50 px-4 py-2 text-sm font-semibold text-blue-700 hover:bg-blue-100"
                  >
                    <Pencil size={16} />
                    Edit
                  </button>

                  <button
                    onClick={() => handleDelete(job.id)}
                    className="flex items-center gap-2 rounded-lg bg-red-50 px-4 py-2 text-sm font-semibold text-red-600 hover:bg-red-100"
                  >
                    <Trash2 size={16} />
                    Delete
                  </button>
                </div>
              </div>
            </div>
          ))}

          {filteredJobs.length === 0 && (
            <div className="rounded-2xl bg-white p-10 text-center">
              <BriefcaseBusiness
                size={40}
                className="mx-auto mb-3 text-gray-300"
              />
              <h3 className="font-semibold text-gray-800">
                No jobs found
              </h3>
              <p className="mt-1 text-sm text-gray-500">
                Try another search or post a new job.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
