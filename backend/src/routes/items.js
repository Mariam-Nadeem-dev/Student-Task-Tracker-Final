
const express = require("express");
const supabase = require("../db");
const { checkItem } = require("../validate");

const router = express.Router();

// Validate task ID
const validateId = (req, res, next) => {
  const id = Number(req.params.id);

  if (!Number.isInteger(id) || id <= 0) {
    return res.status(400).json({
      error: "Invalid task ID"
    });
  }

  next();
};

// GET: Fetch all tasks
router.get("/", async (req, res) => {
  try {
    const { data, error } = await supabase
      .from("tasks")
      .select("*")
      .order("id", { ascending: false });

    if (error) throw error;

    res.status(200).json(data);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// GET: Fetch one task by ID
router.get("/:id", validateId, async (req, res) => {
  try {
    const { data, error } = await supabase
      .from("tasks")
      .select("*")
      .eq("id", Number(req.params.id))
      .maybeSingle();

    if (error) throw error;

    if (!data) {
      return res.status(404).json({ error: "Task not found" });
    }

    res.status(200).json(data);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// POST: Create a new task
router.post("/", async (req, res) => {
  try {
    const validationError = checkItem(req.body);

    if (validationError) {
      return res.status(400).json({ error: validationError });
    }

    const { data, error } = await supabase
      .from("tasks")
      .insert([{
        title: req.body.title.trim(),
        description: req.body.description.trim(),
        priority: req.body.priority,
        due_date: req.body.dueDate,
        status: req.body.status || "Pending"
      }])
      .select()
      .single();

    if (error) throw error;

    res.status(201).json(data);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// PATCH: Update an existing task
router.patch("/:id", validateId, async (req, res) => {
  try {
    const validationError = checkItem(req.body, true);

    if (validationError) {
      return res.status(400).json({ error: validationError });
    }

    const updates = { ...req.body };

    if (updates.dueDate !== undefined) {
      updates.due_date = updates.dueDate;
      delete updates.dueDate;
    }

    if (updates.title !== undefined) {
      updates.title = updates.title.trim();
    }

    if (updates.description !== undefined) {
      updates.description = updates.description.trim();
    }

    const { data, error } = await supabase
      .from("tasks")
      .update(updates)
      .eq("id", Number(req.params.id))
      .select()
      .maybeSingle();

    if (error) throw error;

    if (!data) {
      return res.status(404).json({ error: "Task not found" });
    }

    res.status(200).json(data);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// DELETE: Delete a task
router.delete("/:id", validateId, async (req, res) => {
  try {
    const { data, error } = await supabase
      .from("tasks")
      .delete()
      .eq("id", Number(req.params.id))
      .select()
      .maybeSingle();

    if (error) throw error;

    if (!data) {
      return res.status(404).json({ error: "Task not found" });
    }

    res.status(200).json({
      message: "Task deleted successfully",
      task: data
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
