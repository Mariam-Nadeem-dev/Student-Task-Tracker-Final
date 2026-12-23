function DashboardStats({ totalCount, pendingCount, completedCount }) {
  return (
    <section className="stats">
      <div className="stat-card">
        <h3>{totalCount}</h3>
        <p>📋 Total Tasks</p>
      </div>

      <div className="stat-card">
        <h3>{pendingCount}</h3>
        <p>⏳ Pending Tasks</p>
      </div>

      <div className="stat-card">
        <h3>{completedCount}</h3>
        <p>🎉 Completed Tasks</p>
      </div>
    </section>
  );
}

export default DashboardStats;