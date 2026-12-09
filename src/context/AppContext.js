
"use client";

import { createContext, useContext, useState } from "react";

const AppContext = createContext(null);

const initialJobs = [
  {
    id: 1,
    title: "Frontend Developer Intern",
    company: "TechNova",
    location: "Bangalore",
    type: "Internship",
    salary: "₹15,000/month",
    experience: "Fresher",
    skills: ["React", "JavaScript", "HTML", "CSS"],
  },
  {
    id: 2,
    title: "Python Developer",
    company: "CodeSphere",
    location: "Remote",
    type: "Full Time",
    salary: "₹3-5 LPA",
    experience: "0-1 Years",
    skills: ["Python", "Django", "SQL"],
  },
  {
    id: 3,
    title: "UI/UX Designer",
    company: "PixelWorks",
    location: "Mangalore",
    type: "Internship",
    salary: "₹10,000/month",
    experience: "Fresher",
    skills: ["Figma", "UI Design", "Prototyping"],
  },
];

export function AppProvider({ children }) {
  const [jobs, setJobs] = useState(initialJobs);
  const [applications, setApplications] = useState([]);

  function addJob(job) {
    setJobs((prev) => [
      { ...job, id: Date.now() },
      ...prev,
    ]);
  }

  function updateJob(id, updatedJob) {
    setJobs((prev) =>
      prev.map((job) =>
        job.id === id ? { ...job, ...updatedJob } : job
      )
    );
  }

  function deleteJob(id) {
    setJobs((prev) => prev.filter((job) => job.id !== id));
  }

  function applyForJob(job, student) {
    setApplications((prev) => [
      ...prev,
      {
        id: Date.now(),
        jobId: job.id,
        jobTitle: job.title,
        company: job.company,
        student,
        status: "Applied",
      },
    ]);
  }

  function updateApplicationStatus(id, status) {
    setApplications((prev) =>
      prev.map((application) =>
        application.id === id
          ? { ...application, status }
          : application
      )
    );
  }

  return (
    <AppContext.Provider
      value={{
        jobs,
        applications,
        addJob,
        updateJob,
        deleteJob,
        applyForJob,
        updateApplicationStatus,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useAppContext() {
  const context = useContext(AppContext);

  if (!context) {
    throw new Error("useAppContext must be used inside AppProvider");
  }

  return context;
}
