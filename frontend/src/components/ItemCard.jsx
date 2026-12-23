
function ItemCard({ item, onEdit, onDelete, onToggle }) {
  const isDone = item.status === "Done";

  const priorityIcons = {
    High: "🔥",
    Medium: "⚡",
    Low: "🌱"
  };

  const dueDate = item.dueDate || item.due_date;

  return (
    <article className={`item-card ${isDone ? "completed" : ""}`}>
      <div className="item-info">
        <div className="task-heading">
          <span className="task-emoji">
            {isDone ? "🎉" : "📝"}
          </span>

          <div>
            <h3>{item.title}</h3>
            <p>{item.description || "No description added yet."}</p>
          </div>
        </div>

        <div className="item-details">
          <span className={`priority ${item.priority.toLowerCase()}`}>
            {priorityIcons[item.priority] || "⭐"} {item.priority} Priority
          </span>

          <span className={`status ${item.status.toLowerCase()}`}>
            {isDone ? "✓ Completed" : "⏳ Pending"}
          </span>

          <span className="due-date">
            📅 {dueDate || "No due date"}
          </span>
        </div>
      </div>

      <div className="item-actions">
        <button
          className="toggle-btn"
          onClick={() => onToggle(item)}
        >
          {isDone ? "↩ Mark Pending" : "✓ Mark Done"}
        </button>

        <button
          className="edit-btn"
          onClick={() => onEdit(item)}
        >
          ✏️ Edit
        </button>

        <button
          className="delete-btn"
          onClick={() => onDelete(item.id)}
        >
          🗑️ Delete
        </button>
      </div>
    </article>
  );
}

export default ItemCard;
