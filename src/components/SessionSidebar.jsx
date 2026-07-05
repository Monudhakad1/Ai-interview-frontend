function formatElapsed(seconds) {
  const m = Math.floor(seconds / 60).toString().padStart(2, "0");
  const s = (seconds % 60).toString().padStart(2, "0");
  return `${m}:${s}`;
}

export default function SessionSidebar({ config, questionCount, elapsedSeconds, onEnd, ended }) {
  const rail = Array.from({ length: Math.max(questionCount, 1) });

  return (
    <aside className="sidebar">
      <div>
        <span className="eyebrow">SESSION</span>
        <div className="session-meta">
          <div className="meta-row">
            <span className="meta-key">role</span>
            <span className="meta-val">{config.role}</span>
          </div>
          <div className="meta-row">
            <span className="meta-key">level</span>
            <span className="meta-val">{config.level}</span>
          </div>
          <div className="meta-row">
            <span className="meta-key">type</span>
            <span className="meta-val">{config.type}</span>
          </div>
        </div>
      </div>

      <div className="progress-rail">
        <span className="eyebrow">PROGRESS</span>
        <div className="rail-list">
          {rail.map((_, i) => {
            const num = i + 1;
            const isCurrent = num === questionCount && !ended;
            return (
              <div key={num} className={`rail-item ${isCurrent ? "current" : "done"}`}>
                <span className="rail-dot" />
                <span className="rail-label">Q{String(num).padStart(2, "0")}</span>
              </div>
            );
          })}
        </div>
      </div>

      <div className="sidebar-footer">
        <div className="timer">
          <span className="eyebrow">ELAPSED</span>
          <span className="timer-val">{formatElapsed(elapsedSeconds)}</span>
        </div>
        {!ended && (
          <button className="end-btn" onClick={onEnd}>
            End Interview
          </button>
        )}
      </div>
    </aside>
  );
}
