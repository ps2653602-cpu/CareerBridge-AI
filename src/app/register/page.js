
"use client";

import { useState } from "react";
import Link from "next/link";
import {
  BriefcaseBusiness,
  UserRound,
  Building2,
  Mail,
  Lock,
  User,
  ArrowRight,
  Eye,
  EyeOff,
  CheckCircle2,
} from "lucide-react";

export default function Register() {
  const [role, setRole] = useState("student");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (!formData.name.trim()) {
      setError("Please enter your full name.");
      return;
    }

    if (!formData.email.includes("@")) {
      setError("Please enter a valid email address.");
      return;
    }

    if (formData.password.length < 6) {
      setError("Password must contain at least 6 characters.");
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    setSuccess(
      `Registration form validated successfully as a ${
        role === "student" ? "Student" : "Recruiter"
      }!`
    );
  };

  return (
    <main className="flex min-h-screen bg-slate-50">

      {/* LEFT SECTION */}
      <section className="relative hidden w-1/2 flex-col justify-between overflow-hidden bg-gradient-to-br from-blue-700 to-indigo-900 p-14 text-white lg:flex">

        <Link href="/" className="flex items-center gap-3">
          <div className="rounded-xl bg-white/15 p-3">
            <BriefcaseBusiness size={28} />
          </div>
          <span className="text-2xl font-extrabold">
            CareerBridge AI
          </span>
        </Link>

        <div className="relative z-10 max-w-lg">
          <p className="font-semibold text-blue-200">
            YOUR CAREER STARTS HERE
          </p>

          <h1 className="mt-5 text-5xl font-extrabold leading-tight">
            Connect Your Skills With Your Dream Career.
          </h1>

          <p className="mt-6 text-lg leading-8 text-blue-100">
            Join CareerBridge AI to discover opportunities,
            improve your skills and take control of your professional journey.
          </p>

          <div className="mt-10 space-y-5">
            {[
              "AI-powered job recommendations",
              "Personalized skill gap analysis",
              "Smart resume improvement",
            ].map((item) => (
              <div key={item} className="flex items-center gap-3">
                <CheckCircle2 className="text-green-300" />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>

        <p className="text-sm text-blue-200">
          © 2026 CareerBridge AI. All rights reserved.
        </p>

        <div className="absolute -bottom-24 -right-24 h-80 w-80 rounded-full bg-blue-400/20 blur-3xl" />
      </section>

      {/* RIGHT SECTION */}
      <section className="flex flex-1 items-center justify-center px-6 py-12">

        <div className="w-full max-w-md">

          <Link href="/" className="mb-8 flex items-center gap-2 font-bold text-blue-700 lg:hidden">
            <BriefcaseBusiness />
            CareerBridge AI
          </Link>

          <div className="mb-8">
            <h2 className="text-3xl font-extrabold text-slate-900">
              Create Your Account
            </h2>

            <p className="mt-2 text-slate-500">
              Join us and start building your career today.
            </p>
          </div>

          {/* ROLE SELECTION */}
          <div className="mb-7">
            <label className="mb-3 block text-sm font-semibold text-slate-700">
              I want to register as
            </label>

            <div className="grid grid-cols-2 gap-4">

              <button
                type="button"
                onClick={() => setRole("student")}
                className={`rounded-xl border-2 p-4 text-left transition ${
                  role === "student"
                    ? "border-blue-600 bg-blue-50"
                    : "border-slate-200 bg-white"
                }`}
              >
                <UserRound
                  className={role === "student" ? "text-blue-600" : "text-slate-500"}
                  size={25}
                />
                <p className="mt-3 font-bold text-slate-800">Student</p>
                <p className="mt-1 text-xs text-slate-500">
                  Find your dream job
                </p>
              </button>

              <button
                type="button"
                onClick={() => setRole("recruiter")}
                className={`rounded-xl border-2 p-4 text-left transition ${
                  role === "recruiter"
                    ? "border-blue-600 bg-blue-50"
                    : "border-slate-200 bg-white"
                }`}
              >
                <Building2
                  className={role === "recruiter" ? "text-blue-600" : "text-slate-500"}
                  size={25}
                />
                <p className="mt-3 font-bold text-slate-800">Recruiter</p>
                <p className="mt-1 text-xs text-slate-500">
                  Hire talented people
                </p>
              </button>

            </div>
          </div>

          {/* REGISTRATION FORM */}
          <form onSubmit={handleSubmit} className="space-y-5">

            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-700">
                Full Name
              </label>

              <div className="flex items-center rounded-xl border border-slate-200 bg-white px-4 focus-within:border-blue-500">
                <User size={19} className="text-slate-400" />
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter your full name"
                  className="w-full bg-transparent px-3 py-3.5 text-sm outline-none"
                />
              </div>
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-700">
                Email Address
              </label>

              <div className="flex items-center rounded-xl border border-slate-200 bg-white px-4 focus-within:border-blue-500">
                <Mail size={19} className="text-slate-400" />
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                  className="w-full bg-transparent px-3 py-3.5 text-sm outline-none"
                />
              </div>
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-700">
                Password
              </label>

              <div className="flex items-center rounded-xl border border-slate-200 bg-white px-4 focus-within:border-blue-500">
                <Lock size={19} className="text-slate-400" />

                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="Minimum 6 characters"
                  className="w-full bg-transparent px-3 py-3.5 text-sm outline-none"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="text-slate-400"
                  aria-label="Toggle password visibility"
                >
                  {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
                </button>
              </div>
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-700">
                Confirm Password
              </label>

              <div className="flex items-center rounded-xl border border-slate-200 bg-white px-4 focus-within:border-blue-500">
                <Lock size={19} className="text-slate-400" />
                <input
                  type="password"
                  name="confirmPassword"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  placeholder="Re-enter your password"
                  className="w-full bg-transparent px-3 py-3.5 text-sm outline-none"
                />
              </div>
            </div>

            {error && (
              <p className="rounded-lg bg-red-50 p-3 text-sm text-red-600">
                {error}
              </p>
            )}

            {success && (
              <p className="rounded-lg bg-green-50 p-3 text-sm text-green-700">
                {success}
              </p>
            )}

            <button
              type="submit"
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 py-4 font-bold text-white shadow-lg shadow-blue-100 transition hover:bg-blue-700"
            >
              Create Account <ArrowRight size={19} />
            </button>

          </form>

          <p className="mt-7 text-center text-sm text-slate-500">
            Already have an account?{" "}
            <Link href="/login" className="font-bold text-blue-600 hover:underline">
              Login
            </Link>
          </p>

          <p className="mt-8 text-center text-xs text-slate-400">
            By registering, you agree to our Terms of Service and Privacy Policy.
          </p>

        </div>
      </section>
    </main>
  );
}
