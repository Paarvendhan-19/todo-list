export default function TaskFilters({ filters, setFilters }) {
  const handleChange = (e) => {
    setFilters({ ...filters, [e.target.name]: e.target.value });
  };

  return (
    <div className="filters-bar">
      <select className="form-select" name="status" value={filters.status} onChange={handleChange}>
        <option value="">All Status</option>
        <option value="pending">Pending</option>
        <option value="in-progress">In Progress</option>
        <option value="completed">Completed</option>
      </select>
      <select className="form-select" name="priority" value={filters.priority} onChange={handleChange}>
        <option value="">All Priority</option>
        <option value="low">Low</option>
        <option value="medium">Medium</option>
        <option value="high">High</option>
      </select>
      <select className="form-select" name="sort" value={filters.sort} onChange={handleChange}>
        <option value="">Newest First</option>
        <option value="deadline">By Deadline</option>
        <option value="priority">By Priority</option>
        <option value="status">By Status</option>
      </select>
    </div>
  );
}
