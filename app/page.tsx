export default function Home() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center">
      <h1 className="text-5xl font-bold">Resume Maker</h1>
      <p className="mt-4 text-gray-600">
        Build professional resumes in minutes
      </p>
      <a
        href="/dashboard"
        className="mt-6 bg-black text-white px-6 py-3 rounded"
      >
        Get Started
      </a>
    </main>
  );
}
