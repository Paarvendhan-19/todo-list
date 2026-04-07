import { HiOutlinePencil, HiOutlineTrash } from 'react-icons/hi';

function formatDate(d) {
  if (!d) return null;
  return new Date(d).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}

function isOverdue(deadline, status) {
  if (!deadline || status === 'completed') return false;
  return new Date(deadline) < new Date();
}

export default function TaskCard({ task, onEdit, onDelete, onStatusChange }) {
  return (
    <div className={`task-card${task.status === 'completed' ? ' completed' : ''}`}>
      <div className="task-card-header">
        <div style={{ flex: 1 }}>
          <div className="task-card-title">{task.title}</div>
          {task.description && <div className="task-card-desc">{task.description}</div>}
        </div>
        <div className="task-card-actions">
          <button className="btn-icon" onClick={() => onEdit(task)} title="Edit"><HiOutlinePencil /></button>
          <button className="btn-icon" onClick={() => onDelete(task._id)} title="Delete"><HiOutlineTrash /></button>
        </div>
      </div>
      <div className="task-card-meta">
        <span className={`badge badge-${task.priority}`}>{task.priority}</span>
        <span className={`badge badge-${task.status}`}>{task.status.replace('-', ' ')}</span>
        {task.deadline && (
          <span style={{ fontSize: '0.82rem', color: isOverdue(task.deadline, task.status) ? 'var(--danger)' : 'var(--text-muted)' }}>
            📅 {formatDate(task.deadline)}
            {isOverdue(task.deadline, task.status) && ' (overdue)'}
          </span>
        )}
        <select
          value={task.status}
          onChange={(e) => onStatusChange(task._id, e.target.value)}
          className="form-select"
          style={{ padding: '4px 8px', fontSize: '0.8rem', marginLeft: 'auto', minWidth: 'auto' }}
        >
          <option value="pending">Pending</option>
          <option value="in-progress">In Progress</option>
          <option value="completed">Completed</option>
        </select>
      </div>
    </div>
  );
}
