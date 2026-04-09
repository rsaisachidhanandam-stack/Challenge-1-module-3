export default function ProgressWidget({ tasks }) {
  const totalTasks = tasks.length;
  const completedTasks = tasks.filter((task) => task.completed).length;
  const pendingTasks = totalTasks - completedTasks;
  const progressPercent =
    totalTasks === 0 ? 0 : Math.round((completedTasks / totalTasks) * 100);

  return (
    <div className="progress-widget">
      <h3>Progress Tracker</h3>
      <p className="progress-summary">
        Tasks Completed Today: {completedTasks} / {totalTasks}
      </p>
      <div
        className="progress-bar"
        role="progressbar"
        aria-valuemin="0"
        aria-valuemax="100"
        aria-valuenow={progressPercent}
        aria-label="Task completion progress"
      >
        <div
          className="progress-bar-fill"
          style={{ width: `${progressPercent}%` }}
        />
      </div>
      <p className="progress-percent">{progressPercent}% complete</p>
      <div className="progress-meta">
        <span>Pending: {pendingTasks}</span>
        <span>Total: {totalTasks}</span>
      </div>
    </div>
  );
}
