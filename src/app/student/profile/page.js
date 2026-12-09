
"use client";

import { useState } from "react";
import Link from "next/link";
import {
  UserRound,
  Mail,
  Phone,
  MapPin,
  GraduationCap,
  Code,
  FileText,
  ArrowLeft,
  Save,
} from "lucide-react";

export default function StudentProfile() {
  const [profile, setProfile] = useState({
    name: "Student",
    email: "",
    phone: "",
    location: "",
    college: "",
    degree: "B.Tech Computer Science",
    skills: "",
    about: "",
  });

  const [saved, setSaved] = useState(false);

  function handleChange(e) {
    setProfile({
      ...profile,
      [e.target.name]: e.target.value,
    });
    setSaved(false);
  }

  function handleSubmit(e) {
    e.preventDefault();
    localStorage.setItem("studentProfile", JSON.stringify(profile));
    setSaved(true);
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
          <h1 className="text-3xl font-bold text-slate-800">
            My Profile
          </h1>
          <p className="mt-2 text-slate-500">
            Manage your personal information and career details.
          </p>
        </div>

        {/* Profile Header */}
        <div className="mb-6 rounded-2xl bg-gradient-to-r from-blue-700 to-indigo-600 p-7 text-white">
          <div className="flex items-center gap-4">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-white text-blue-700">
              <UserRound size={35} />
            </div>

            <div>
              <h2 className="text-xl font-bold">{profile.name}</h2>
              <p className="text-sm text-blue-100">
                Student / Job Seeker
              </p>
            </div>
          </div>
        </div>

        {/* Profile Form */}
        <form
          onSubmit={handleSubmit}
          className="space-y-6 rounded-2xl border bg-white p-6 md:p-8"
        >
          <div>
            <h2 className="text-lg font-bold text-slate-800">
              Personal Information
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Enter your basic details.
            </p>
          </div>

          <div className="grid gap-5 md:grid-cols-2">

            <div>
              <label className="mb-2 block text-sm font-medium">
                Full Name
              </label>
              <div className="relative">
                <UserRound className="absolute left-3 top-3 text-slate-400" size={19} />
                <input
                  name="name"
                  value={profile.name}
                  onChange={handleChange}
                  required
                  placeholder="Enter your name"
                  className="w-full rounded-xl border py-3 pl-10 pr-3 outline-none focus:border-blue-500"
                />
              </div>
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium">
                Email Address
              </label>
              <div className="relative">
                <Mail className="absolute left-3 top-3 text-slate-400" size={19} />
                <input
                  type="email"
                  name="email"
                  value={profile.email}
                  onChange={handleChange}
                  required
                  placeholder="Enter your email"
                  className="w-full rounded-xl border py-3 pl-10 pr-3 outline-none focus:border-blue-500"
                />
              </div>
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium">
                Phone Number
              </label>
              <div className="relative">
                <Phone className="absolute left-3 top-3 text-slate-400" size={19} />
                <input
                  name="phone"
                  value={profile.phone}
                  onChange={handleChange}
                  placeholder="Enter phone number"
                  className="w-full rounded-xl border py-3 pl-10 pr-3 outline-none focus:border-blue-500"
                />
              </div>
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium">
                Location
              </label>
              <div className="relative">
                <MapPin className="absolute left-3 top-3 text-slate-400" size={19} />
                <input
                  name="location"
                  value={profile.location}
                  onChange={handleChange}
                  placeholder="Enter your location"
                  className="w-full rounded-xl border py-3 pl-10 pr-3 outline-none focus:border-blue-500"
                />
              </div>
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium">
                College Name
              </label>
              <div className="relative">
                <GraduationCap className="absolute left-3 top-3 text-slate-400" size={19} />
                <input
                  name="college"
                  value={profile.college}
                  onChange={handleChange}
                  placeholder="Enter college name"
                  className="w-full rounded-xl border py-3 pl-10 pr-3 outline-none focus:border-blue-500"
                />
              </div>
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium">
                Degree
              </label>
              <input
                name="degree"
                value={profile.degree}
                onChange={handleChange}
                className="w-full rounded-xl border px-4 py-3 outline-none focus:border-blue-500"
              />
            </div>
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium">
              Skills
            </label>
            <div className="relative">
              <Code className="absolute left-3 top-3 text-slate-400" size={19} />
              <input
                name="skills"
                value={profile.skills}
                onChange={handleChange}
                placeholder="Example: Java, Python, React, HTML"
                className="w-full rounded-xl border py-3 pl-10 pr-3 outline-none focus:border-blue-500"
              />
            </div>
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium">
              About Me
            </label>
            <div className="relative">
              <FileText className="absolute left-3 top-3 text-slate-400" size={19} />
              <textarea
                name="about"
                value={profile.about}
                onChange={handleChange}
                rows={4}
                placeholder="Write something about yourself..."
                className="w-full rounded-xl border py-3 pl-10 pr-3 outline-none focus:border-blue-500"
              />
            </div>
          </div>

          {saved && (
            <p className="rounded-xl bg-green-50 p-3 text-sm font-medium text-green-700">
              Profile saved successfully!
            </p>
          )}

          <button
            type="submit"
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 py-3 font-semibold text-white hover:bg-blue-700"
          >
            <Save size={19} /> Save Profile
          </button>
        </form>
      </div>
    </div>
  );
}
