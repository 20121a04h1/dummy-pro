"use client";
import { useState } from "react";
import Link from "next/link";


export default function Home() {
const [jobs] = useState([
{ id: 1, title: "Frontend Developer", desc: "Build UI components." },
{ id: 2, title: "Backend Developer", desc: "Work on APIs & DB." },
{ id: 3, title: "DevOps Engineer", desc: "Manage CI/CD pipelines." },
{ id: 4, title: "Mobile Developer", desc: "Build mobile apps." },
{ id: 5, title: "UI/UX Designer", desc: "Design user experiences." },
]);


return (
<div className="p-10 grid grid-cols-1 md:grid-cols-3 gap-6">
{jobs.map((job) => (
<Link
key={job.id}
href={`/job/${job.id}?title=${encodeURIComponent(job.title)}&desc=${encodeURIComponent(job.desc)}`}
>
<div className="border p-6 shadow rounded-xl cursor-pointer hover:bg-gray-100">
<h2 className="text-xl font-bold">{job.title}</h2>
<p className="mt-2 text-sm text-gray-700">{job.desc}</p>
</div>
</Link>
))}
</div>
);
}