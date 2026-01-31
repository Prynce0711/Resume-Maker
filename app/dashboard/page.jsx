"use client";
import ResumeForm from "@/components/ResumeForm";
import ResumePreview from "@/components/ResumePreview";
import { useState } from "react";

export default function Dashboard() {
  const [resume, setResume] = useState({});

  return (
    <div className="grid grid-cols-2 min-h-screen p-10 gap-6">
      <ResumeForm setResume={setResume} />
      <ResumePreview resume={resume} />
    </div>
  );
}
