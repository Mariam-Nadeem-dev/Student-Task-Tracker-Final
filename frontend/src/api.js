
const API_URL = import.meta.env.VITE_API_URL || "http://localhost:3000";

// Common function to communicate with backend
async function request(endpoint, options = {}) {
  const response = await fetch(`${API_URL}${endpoint}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...options.headers
    }
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.error || "Something went wrong");
  }

  return data;
}

// Convert database date field into frontend date field
function formatTask(task) {
  return {
    ...task,
    dueDate: task.dueDate || task.due_date
  };
}

// GET: Fetch all tasks
export async function getItems() {
  const data = await request("/api/items");
  return data.map(formatTask);
}

// GET: Fetch one task
export async function getItem(id) {
  const data = await request(`/api/items/${id}`);
  return formatTask(data);
}

// POST: Create task
export async function createItem(task) {
  const data = await request("/api/items", {
    method: "POST",
    body: JSON.stringify(task)
  });

  return formatTask(data);
}

// PATCH: Update task
export async function updateItem(id, updates) {
  const data = await request(`/api/items/${id}`, {
    method: "PATCH",
    body: JSON.stringify(updates)
  });

  return formatTask(data);
}

// DELETE: Delete task
export async function deleteItem(id) {
  return await request(`/api/items/${id}`, {
    method: "DELETE"
  });
}
