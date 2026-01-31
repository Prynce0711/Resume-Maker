"use client";
import html2pdf from "html2pdf.js";

export default function ResumePreview({ resume }) {
  const downloadPDF = () => {
    html2pdf().from(document.getElementById("resume")).save();
  };

  return (
    <div>
      <div id="resume" className="p-6 border">
        <h1 className="text-2xl font-bold">{resume.name}</h1>
        <p>{resume.email}</p>
        <h3 className="mt-4 font-semibold">Skills</h3>
        <p>{resume.skills}</p>
        <h3 className="mt-4 font-semibold">Experience</h3>
        <p>{resume.experience}</p>

        <p className="mt-6 text-xs opacity-50">
          FREE VERSION – Upgrade to remove watermark
        </p>
      </div>

      <button
        onClick={downloadPDF}
        className="mt-4 bg-blue-600 text-white px-4 py-2 rounded"
      >
        Download PDF
      </button>
    </div>
  );
}
