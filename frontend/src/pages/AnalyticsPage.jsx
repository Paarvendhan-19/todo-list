import { useState, useEffect } from 'react';
import api from '../api/axios';

export default function AnalyticsPage() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/analytics').then((res) => {
      setData(res.data);
      setLoading(false);
    }).catch(() => setLoading(false));
  }, []);

  if (loading) return <div className="page-container"><div className="spinner" /></div>;
  if (!data) return <div className="page-container"><p>Failed to load analytics.</p></div>;

  const formatHour = (h) => {
    if (h === null) return 'N/A';
    const ampm = h >= 12 ? 'PM' : 'AM';
    const hr = h % 12 || 12;
    return `${hr}:00 ${ampm}`;
  };

  const priorityData = [
    { label: 'High', value: data.priorityDist.high, color: 'var(--priority-high)' },
    { label: 'Medium', value: data.priorityDist.medium, color: 'var(--priority-medium)' },
    { label: 'Low', value: data.priorityDist.low, color: 'var(--priority-low)' },
  ];
  const maxPriority = Math.max(...priorityData.map(p => p.value), 1);

  return (
    <div className="page-container">
      <div className="page-header">
        <h1>Analytics</h1>
        <p>Your productivity insights</p>
      </div>

      <div className="stat-grid">
        <div className="stat-card">
          <span className="stat-label">Completion Rate</span>
          <span className="stat-value">{data.completionRate}%</span>
          <span className="stat-sub">{data.completed} of {data.total} tasks</span>
        </div>
        <div className="stat-card">
          <span className="stat-label">Most Productive</span>
          <span className="stat-value">{formatHour(data.productiveHour)}</span>
          <span className="stat-sub">Based on completed tasks</span>
        </div>
        <div className="stat-card">
          <span className="stat-label">Missed Deadlines</span>
          <span className="stat-value" style={{ color: data.missedDeadlines > 0 ? 'var(--danger)' : undefined }}>{data.missedDeadlines}</span>
          <span className="stat-sub">Tasks past due</span>
        </div>
        <div className="stat-card">
          <span className="stat-label">This Week</span>
          <span className="stat-value">{data.recentCompleted}</span>
          <span className="stat-sub">Tasks completed</span>
        </div>
      </div>

      <div className="analytics-section">
        <h2>Status Breakdown</h2>
        <div className="stat-grid">
          <div className="stat-card">
            <span className="stat-label">Pending</span>
            <span className="stat-value">{data.pending}</span>
          </div>
          <div className="stat-card">
            <span className="stat-label">In Progress</span>
            <span className="stat-value">{data.inProgress}</span>
          </div>
          <div className="stat-card">
            <span className="stat-label">Completed</span>
            <span className="stat-value">{data.completed}</span>
          </div>
        </div>
      </div>

      <div className="analytics-section">
        <h2>Priority Distribution</h2>
        <div className="card">
          <div className="bar-chart">
            {priorityData.map((item) => (
              <div className="bar-chart-item" key={item.label}>
                <div
                  className="bar-chart-bar"
                  style={{
                    height: `${(item.value / maxPriority) * 100}%`,
                    background: item.color,
                  }}
                />
                <span className="bar-chart-label">{item.label} ({item.value})</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
