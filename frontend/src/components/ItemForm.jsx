
import { useEffect, useState } from "react";

function ItemForm({ onSubmit, editingItem, onCancel, saving }) {
  const emptyForm = {
    title: "",
    description: "",
    priority: "Medium",
    dueDate: "",
    status: "Pending"
  };

  const [form, setForm] = useState(emptyForm);

  useEffect(() => {
    if (editingItem) {
      setForm({
        title: editingItem.title || "",
        description: editingItem.description || "",
        priority: editingItem.priority || "Medium",
        dueDate: editingItem.dueDate || editingItem.due_date || "",
        status: editingItem.status || "Pending"
      });
    } else {
      setForm(emptyForm);
    }
  }, [editingItem]);

  function handleChange(e) {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  }

  function handleSubmit(e) {
    e.preventDefault();
    onSubmit(form);
  }

  return (
    <form className="item-form" onSubmit={handleSubmit}>
      <div className="form-heading">
        <div className="form-icon">
          {editingItem ? "✏️" : "✨"}
        </div>

        <div>
          <h2>{editingItem ? "Update Your Task" : "Create a New Task"}</h2>
          <p>
            {editingItem
              ? "Make changes to your task below."
              : "Plan your day and turn your goals into achievements."}
          </p>
        </div>
      </div>

      <div className="form-grid">
        <div className="form-group full-width">
          <label>📝 Task Title</label>
          <input
            name="title"
            value={form.title}
            onChange={handleChange}
            placeholder="What do you need to accomplish?"
            required
          />
        </div>

        <div className="form-group full-width">
          <label>💬 Description</label>
          <textarea
            name="description"
            value={form.description}
            onChange={handleChange}
            placeholder="Add some details about your task..."
            required
            rows="3"
          />
        </div>

        <div className="form-group">
          <label>🎯 Priority</label>
          <select
            name="priority"
            value={form.priority}
            onChange={handleChange}
          >
            <option value="Low">🌱 Low Priority</option>
            <option value="Medium">⚡ Medium Priority</option>
            <option value="High">🔥 High Priority</option>
          </select>
        </div>

        <div className="form-group">
          <label>📅 Due Date</label>
          <input
            type="date"
            name="dueDate"
            value={form.dueDate}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group full-width">
          <label>📌 Task Status</label>
          <select
            name="status"
            value={form.status}
            onChange={handleChange}
          >
            <option value="Pending">⏳ Pending</option>
            <option value="Done">✅ Completed</option>
          </select>
        </div>
      </div>

      <div className="form-buttons">
        <button
          type="submit"
          className="submit-task-btn"
          disabled={saving}
        >
          {saving
            ? "⏳ Saving..."
            : editingItem
              ? "💜 Update Task"
              : "✨ Add New Task"}
        </button>

        {editingItem && (
          <button
            type="button"
            className="cancel-task-btn"
            onClick={onCancel}
          >
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}

export default ItemForm;
