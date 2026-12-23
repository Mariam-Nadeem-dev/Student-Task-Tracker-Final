
function Filter({
  search,
  setSearch,
  status,
  setStatus
}) {
  return (
    <div className="filter-section">
      <input
        type="text"
        placeholder="Search tasks..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <select
        value={status}
        onChange={(e) => setStatus(e.target.value)}
      >
        <option value="All">All Tasks</option>
        <option value="Pending">Pending</option>
        <option value="Done">Completed</option>
      </select>
    </div>
  );
}

export default Filter;
