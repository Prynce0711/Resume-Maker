export default function ResumeForm({ setResume }) {
  return (
    <div>
      <h2 className="text-xl font-bold mb-4">Your Details</h2>

      <input
        placeholder="Full Name"
        className="input"
        onChange={(e) =>
          setResume((r) => ({ ...r, name: e.target.value }))
        }
      />

      <input
        placeholder="Email"
        className="input"
        onChange={(e) =>
          setResume((r) => ({ ...r, email: e.target.value }))
        }
      />

      <textarea
        placeholder="Skills"
        className="input"
        onChange={(e) =>
          setResume((r) => ({ ...r, skills: e.target.value }))
        }
      />

      <textarea
        placeholder="Experience"
        className="input"
        onChange={(e) =>
          setResume((r) => ({ ...r, experience: e.target.value }))
        }
      />
    </div>
  );
}
