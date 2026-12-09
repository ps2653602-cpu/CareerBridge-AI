
"use client";

import { useState } from "react";
import { Building2, MapPin, Mail, Phone, Globe, Save } from "lucide-react";

export default function CompanyProfile() {
  const [company, setCompany] = useState({
    name: "",
    email: "",
    phone: "",
    location: "",
    website: "",
    description: "",
  });

  const [message, setMessage] = useState("");

  function handleChange(e) {
    setCompany({
      ...company,
      [e.target.name]: e.target.value,
    });
  }

  function handleSubmit(e) {
    e.preventDefault();

    localStorage.setItem("companyProfile", JSON.stringify(company));
    setMessage("Company profile saved successfully!");
  }

  return (
    <div className="min-h-screen bg-slate-50 p-5 md:p-8">
      <div className="mx-auto max-w-4xl">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-slate-900">
            Company Profile
          </h1>
          <p className="mt-2 text-slate-500">
            Add and manage your company information.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="rounded-2xl border bg-white p-6 shadow-sm md:p-8"
        >
          <div className="mb-6 flex items-center gap-3">
            <div className="rounded-xl bg-blue-50 p-3 text-blue-600">
              <Building2 size={28} />
            </div>
            <div>
              <h2 className="text-lg font-bold text-slate-900">
                Company Information
              </h2>
              <p className="text-sm text-slate-500">
                Enter your organization details.
              </p>
            </div>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            <div>
              <label className="mb-2 block text-sm font-medium">
                Company Name
              </label>
              <input
                name="name"
                value={company.name}
                onChange={handleChange}
                required
                placeholder="Enter company name"
                className="w-full rounded-xl border p-3 outline-none focus:border-blue-500"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium">
                Company Email
              </label>
              <input
                type="email"
                name="email"
                value={company.email}
                onChange={handleChange}
                required
                placeholder="company@example.com"
                className="w-full rounded-xl border p-3 outline-none focus:border-blue-500"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium">
                Phone Number
              </label>
              <input
                type="tel"
                name="phone"
                value={company.phone}
                onChange={handleChange}
                placeholder="Enter phone number"
                className="w-full rounded-xl border p-3 outline-none focus:border-blue-500"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium">
                Location
              </label>
              <input
                name="location"
                value={company.location}
                onChange={handleChange}
                placeholder="City, State"
                className="w-full rounded-xl border p-3 outline-none focus:border-blue-500"
              />
            </div>

            <div className="md:col-span-2">
              <label className="mb-2 block text-sm font-medium">
                Website
              </label>
              <input
                type="url"
                name="website"
                value={company.website}
                onChange={handleChange}
                placeholder="https://example.com"
                className="w-full rounded-xl border p-3 outline-none focus:border-blue-500"
              />
            </div>

            <div className="md:col-span-2">
              <label className="mb-2 block text-sm font-medium">
                Company Description
              </label>
              <textarea
                name="description"
                value={company.description}
                onChange={handleChange}
                rows="5"
                placeholder="Write about your company..."
                className="w-full rounded-xl border p-3 outline-none focus:border-blue-500"
              />
            </div>
          </div>

          {message && (
            <p className="mt-5 text-sm font-medium text-green-600">
              {message}
            </p>
          )}

          <button
            type="submit"
            className="mt-6 flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white hover:bg-blue-700"
          >
            <Save size={18} />
            Save Profile
          </button>
        </form>
      </div>
    </div>
  );
}
