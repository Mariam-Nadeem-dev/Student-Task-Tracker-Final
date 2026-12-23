function Progress({ progress, completedCount, pendingCount }) {
  return (
    <section className="progress-section">
      <div className="progress-heading">
        <div>
          <h3>🌟 Your Progress</h3>
          <p>Every small step brings you closer to your goals!</p>
        </div>

        <div className="progress-circle">
          <span>{progress}%</span>
        </div>
      </div>

      <div className="progress-track">
        <div
          className="progress-fill"
          style={{ width: `${progress}%` }}
        ></div>
      </div>

      <div className="progress-footer">
        <span>🎯 {completedCount} Completed</span>
        <span>{pendingCount} Remaining</span>
      </div>

      <p className="progress-caption">
        {progress === 100
          ? "Amazing! All tasks completed! 🏆"
          : progress === 0
            ? "Let's get started. You've got this! ✨"
            : "Great work! Keep moving forward! 💜"}
      </p>
    </section>
  );
}

export default Progress;