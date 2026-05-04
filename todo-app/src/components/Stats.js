import React from 'react';
import './Stats.css';

function Stats({ stats }) {
  const progress = stats.total > 0 ? Math.round((stats.completed / stats.total) * 100) : 0;

  return (
    <div className="stats">
      <div className="stats-cards">
        <StatCard label="Total" value={stats.total} color="default" icon="◈" />
        <StatCard label="Active" value={stats.active} color="purple" icon="◎" />
        <StatCard label="Done" value={stats.completed} color="green" icon="◉" />
        <StatCard label="Urgent" value={stats.high} color="red" icon="⚑" />
      </div>
      <div className="stats-progress">
        <div className="progress-header">
          <span className="progress-label">Overall Progress</span>
          <span className="progress-value">{progress}%</span>
        </div>
        <div className="progress-bar">
          <div
            className="progress-fill"
            style={{ width: `${progress}%` }}
          />
          {progress > 0 && <div className="progress-glow" style={{ left: `${progress}%` }} />}
        </div>
        <div className="progress-sub">
          {stats.completed} of {stats.total} tasks completed
        </div>
      </div>
    </div>
  );
}

function StatCard({ label, value, color, icon }) {
  return (
    <div className={`stat-card stat-card--${color}`}>
      <div className="stat-icon">{icon}</div>
      <div className="stat-value">{value}</div>
      <div className="stat-label">{label}</div>
    </div>
  );
}

export default Stats;
