
// validate.js: validates task data before it reaches the database.

function checkItem(body, forUpdate = false) {
  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return "Send a valid JSON body";
  }

  const allowedFields = [
    "title",
    "description",
    "priority",
    "dueDate",
    "status"
  ];

  // Reject fields that are not part of the task.
  for (const field of Object.keys(body)) {
    if (!allowedFields.includes(field)) {
      return `Invalid field: ${field}`;
    }
  }

  // PATCH must contain at least one field.
  if (forUpdate && Object.keys(body).length === 0) {
    return "Provide at least one field to update";
  }

  // Required text fields.
  for (const field of ["title", "description"]) {
    if (!forUpdate || body[field] !== undefined) {
      if (
        typeof body[field] !== "string" ||
        body[field].trim() === ""
      ) {
        return `${field} is required and cannot be empty`;
      }
    }
  }

  // Priority validation.
  if (!forUpdate || body.priority !== undefined) {
    if (!["Low", "Medium", "High"].includes(body.priority)) {
      return "Priority must be Low, Medium, or High";
    }
  }

  // Date validation: YYYY-MM-DD and a real calendar date.
  if (!forUpdate || body.dueDate !== undefined) {
    const date = body.dueDate;

    if (
      typeof date !== "string" ||
      !/^\d{4}-\d{2}-\d{2}$/.test(date) ||
      Number.isNaN(Date.parse(date)) ||
      new Date(date).toISOString().slice(0, 10) !== date
    ) {
      return "Due date must be a valid date in YYYY-MM-DD format";
    }
  }

  // Status validation.
  if (!forUpdate || body.status !== undefined) {
    if (!["Pending", "Done"].includes(body.status)) {
      return "Status must be Pending or Done";
    }
  }

  return null;
}

module.exports = { checkItem };
