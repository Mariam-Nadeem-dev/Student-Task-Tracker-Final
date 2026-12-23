
import { useEffect, useMemo, useState } from "react";

import {
  getItems,
  createItem,
  updateItem,
  deleteItem
} from "./api";

import Header from "./components/Header";
import ItemForm from "./components/ItemForm";
import ItemList from "./components/ItemList";
import Filter from "./components/Filters";
import Progress from "./components/Progress";
import DashboardStats from "./components/DashboardStats";

function App() {
  const [items, setItems] = useState([]);
  const [editingItem, setEditingItem] = useState(null);
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("All");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  async function loadItems() {
    try {
      setLoading(true);
      setError("");

      const data = await getItems();
      setItems(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadItems();
  }, []);

  async function handleSubmit(formData) {
    try {
      setSaving(true);
      setError("");
      setMessage("");

      if (editingItem) {
        await updateItem(editingItem.id, formData);
        setMessage("Task updated successfully! ✨");
        setEditingItem(null);
      } else {
        await createItem(formData);
        setMessage("New task added successfully! 🎉");
      }

      await loadItems();
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(id) {
    const confirmed = window.confirm(
      "Are you sure you want to delete this task?"
    );

    if (!confirmed) return;

    try {
      setError("");
      setMessage("");

      await deleteItem(id);
      setMessage("Task deleted successfully! 🗑️");
      await loadItems();
    } catch (err) {
      setError(err.message);
    }
  }

  function handleEdit(item) {
    setEditingItem(item);
    setMessage("");
    setError("");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  async function handleToggle(item) {
    try {
      setError("");
      setMessage("");

      const newStatus =
        item.status === "Done" ? "Pending" : "Done";

      await updateItem(item.id, { status: newStatus });

      setMessage(`Task marked as ${newStatus}! 🌟`);
      await loadItems();
    } catch (err) {
      setError(err.message);
    }
  }

  const filteredItems = useMemo(() => {
    return items.filter((item) => {
      const matchesSearch =
        item.title.toLowerCase().includes(search.toLowerCase()) ||
        (item.description || "")
          .toLowerCase()
          .includes(search.toLowerCase());

      const matchesStatus =
        status === "All" || item.status === status;

      return matchesSearch && matchesStatus;
    });
  }, [items, search, status]);

  const pendingCount = items.filter(
    (item) => item.status === "Pending"
  ).length;

  const completedCount = items.filter(
    (item) => item.status === "Done"
  ).length;

  const progress = items.length
    ? Math.round((completedCount / items.length) * 100)
    : 0;

  return (
    <div className="app-container">
      <Header pendingCount={pendingCount} />

      <main className="main-content">

        <DashboardStats
          totalCount={items.length}
          pendingCount={pendingCount}
          completedCount={completedCount}
        />

        <Progress
          progress={progress}
          completedCount={completedCount}
          pendingCount={pendingCount}
        />

        <ItemForm
          onSubmit={handleSubmit}
          editingItem={editingItem}
          onCancel={() => setEditingItem(null)}
          saving={saving}
        />

        {message && (
          <div className="success-message">{message}</div>
        )}

        {error && (
          <div className="error-message">{error}</div>
        )}

        <Filter
          search={search}
          setSearch={setSearch}
          status={status}
          setStatus={setStatus}
        />

        <section className="tasks-section">
          <h2>📝 Your Tasks</h2>

          {loading ? (
            <p>Loading tasks...</p>
          ) : error && items.length === 0 ? (
            <p>Unable to load tasks. Please try again.</p>
          ) : (
            <ItemList
              items={filteredItems}
              onEdit={handleEdit}
              onDelete={handleDelete}
              onToggle={handleToggle}
            />
          )}
        </section>

      </main>
    </div>
  );
}

export default App;
