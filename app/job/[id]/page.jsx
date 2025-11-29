"use client";

import { use, useState, useEffect } from "react";
import Link from "next/link";

export default function JobDetail(props) {
  // Unwrap params (mandatory in Next.js 15)
  const { id } = use(props.params);
  const jobId = String(id);

  // Your job list (source of truth)
  const jobs = [
    { id: 1, title: "Frontend Developer", desc: "Build UI components and interfaces." },
    { id: 2, title: "Backend Developer", desc: "Create APIs, databases, and backend logic." },
    { id: 3, title: "DevOps Engineer", desc: "Manage CI/CD, servers, deployments." },
    { id: 4, title: "Mobile Developer", desc: "Build Android/iOS apps." },
    { id: 5, title: "UI/UX Designer", desc: "Design modern user interfaces." },
  ];

  // Get current job details safely
  const currentJob = jobs.find((j) => String(j.id) === jobId) ?? {
    id: jobId,
    title: "Unknown Title",
    desc: "",
  };

  const [tabs, setTabs] = useState([]);

  // -----------------------------
  // TAB LOGIC (LOCAL STORAGE SAFE)
  // -----------------------------
  useEffect(() => {
    let savedIds = [];

    try {
      // load saved
      savedIds = JSON.parse(localStorage.getItem("openedTabs") || "[]");

      // sanitize -> strings only, no objects, no empty/null
      savedIds = savedIds
        .map((x) => String(x))
        .filter(
          (x) =>
            x &&
            x !== "null" &&
            x !== "undefined" &&
            !x.includes("[object") // REMOVE INVALID OBJECTS
        );
    } catch {
      savedIds = [];
    }

    // VALID id only
    if (
      jobId &&
      jobId !== "null" &&
      jobId !== "undefined" &&
      !savedIds.includes(jobId)
    ) {
      savedIds.push(jobId);
      localStorage.setItem("openedTabs", JSON.stringify(savedIds));
    }

    // Convert to tab objects
    const resolvedTabs = savedIds.map((id) => {
      const job = jobs.find((j) => String(j.id) === id);
      return { id, title: job ? job.title : "Unknown Title" };
    });

    setTabs(resolvedTabs);
  }, [jobId]);

  // ---------------------------
  // COMPONENT UI RENDER
  // ---------------------------
  return (
    <div className="p-8">
      {/* NAVIGATION TABS */}
      <div className="flex gap-3 mb-6 border-b pb-3 overflow-x-auto">
        {tabs.map((t) => (
          <Link
            key={t.id}
            href={`/job/${t.id}`}
            className={`px-4 py-2 rounded-lg whitespace-nowrap ${
              t.id === jobId ? "bg-blue-600 text-white" : "bg-gray-200"
            }`}
          >
            {t.title}
          </Link>
        ))}
      </div>

      {/* JOB DETAIL */}
      <h1 className="text-3xl font-bold">{currentJob.title}</h1>
      <p className="mt-4 text-gray-700">{currentJob.desc}</p>

      {/* BACK */}
      <Link href="/" className="mt-6 inline-block text-blue-600">
        ← Back to job list
      </Link>
    </div>
  );
}
