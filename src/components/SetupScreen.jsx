import { useState } from "react";

const ROLES = ["Backend (Java/Spring)", "Full Stack", "SDE — General", "Frontend (React)"];
const LEVELS = ["Internship", "Fresher", "1–2 YOE"];
const TYPES = ["Technical", "Behavioral", "System Design"];

function OptionGroup({ label, options, value, onChange }) {
  return (
    <div className="option-group">
      <span className="option-label">{label}</span>
      <div className="option-pills">
        {options.map((opt) => (
          <button
            type="button"
            key={opt}
            className={`pill ${value === opt ? "active" : ""}`}
            onClick={() => onChange(opt)}
          >
            {opt}
          </button>
        ))}
      </div>
    </div>
  );
}

export default function SetupScreen({ onStart, starting }) {
  const [role, setRole] = useState(ROLES[0]);
  const [level, setLevel] = useState(LEVELS[1]);
  const [type, setType] = useState(TYPES[0]);

  function handleSubmit(e) {
    e.preventDefault();
    onStart({ role, level, type });
  }

  return (
    <form className="setup-card" onSubmit={handleSubmit}>
      <span className="eyebrow">AI_INTERVIEW.CONFIG</span>
      <h1>Set up your mock round</h1>
      <p className="subtitle">
        Pick a role and format — the interviewer adapts its questions accordingly.
      </p>

      <OptionGroup label="ROLE" options={ROLES} value={role} onChange={setRole} />
      <OptionGroup label="LEVEL" options={LEVELS} value={level} onChange={setLevel} />
      <OptionGroup label="TYPE" options={TYPES} value={type} onChange={setType} />

      <button className="start-btn" type="submit" disabled={starting}>
        {starting ? "Starting…" : "Start Interview →"}
      </button>
    </form>
  );
}
