
"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Bell, Lock, UserRound, Save } from "lucide-react";

export default function StudentSettings() {
  const [settings, setSettings] = useState({
    notifications: true,
    jobAlerts: true,
    emailUpdates: false,
  });

  const [saved, setSaved] = useState(false);

  function handleChange(e) {
    setSettings({
      ...settings,
      [e.target.name]: e.target.checked,
    });
    setSaved(false);
  }

  function handleSave() {
    localStorage.setItem("studentSettings", JSON.stringify(settings));
    setSaved(true);
  }

  return (
    <div className="min-h-screen bg-slate-50 p-5 md:p-10">
      <div className="mx-auto max-w-3xl">

        <Link
          href="/student/dashboard"
          className="mb-6 inline-flex items-center gap-2 text-sm font-semibold text-blue-700 hover:underline"
        >
          <ArrowLeft size={18} /> Back to Dashboard
        </Link>

        <h1 className="text-3xl font-bold text-slate-800">Settings</h1>
        <p className="mt-2 text-slate-500">
          Manage your account preferences.
        </p>

        <div className="mt-8 space-y-6">

          <section className="rounded-2xl border bg-white p-6">
            <div className="mb-5 flex items-center gap-3">
              <Bell className="text-blue-600" size={22} />
              <h2 className="text-lg font-bold">Notifications</h2>
            </div>

            {[
              {
                name: "notifications",
                label: "Push Notifications",
                description: "Receive important account notifications.",
              },
              {
                name: "jobAlerts",
                label: "Job Alerts",
                description: "Get updates about new job opportunities.",
              },
              {
                name: "emailUpdates",
                label: "Email Updates",
                description: "Receive career updates through email.",
              },
            ].map((item) => (
              <label
                key={item.name}
                className="flex cursor-pointer items-center justify-between border-b py-4 last:border-0"
              >
                <div>
                  <p className="font-semibold text-slate-800">
                    {item.label}
                  </p>
                  <p className="mt-1 text-sm text-slate-500">
                    {item.description}
                  </p>
                </div>

                <input
                  type="checkbox"
                  name={item.name}
                  checked={settings[item.name]}
                  onChange={handleChange}
                  className="h-5 w-5 accent-blue-600"
                />
              </label>
            ))}
          </section>

          <section className="rounded-2xl border bg-white p-6">
            <div className="flex items-center gap-3">
              <UserRound className="text-blue-600" size={22} />
              <div>
                <h2 className="font-bold">Account Settings</h2>
                <p className="text-sm text-slate-500">
                  Manage your student account through your profile.
                </p>
              </div>
            </div>

            <Link
              href="/student/profile"
              className="mt-4 inline-block rounded-xl border border-blue-200 px-4 py-2 text-sm font-semibold text-blue-700 hover:bg-blue-50"
            >
              Edit Profile
            </Link>
          </section>

          <section className="rounded-2xl border bg-white p-6">
            <div className="flex items-center gap-3">
              <Lock className="text-blue-600" size={22} />
              <div>
                <h2 className="font-bold">Privacy</h2>
                <p className="text-sm text-slate-500">
                  Your preferences are saved in this browser.
                </p>
              </div>
            </div>
          </section>

          {saved && (
            <p className="rounded-xl bg-green-50 p-3 text-sm text-green-700">
              Settings saved successfully!
            </p>
          )}

          <button
            onClick={handleSave}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 py-3 font-semibold text-white hover:bg-blue-700"
          >
            <Save size={18} /> Save Settings
          </button>

        </div>
      </div>
    </div>
  );
}
