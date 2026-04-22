import express from "express";
import cors from "cors";
import { PrismaClient } from "@prisma/client";

const app = express();
const prisma = new PrismaClient();
const port = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

// Get all tasks
app.get("/api/tasks", async (req, res) => {
  const tasks = await prisma.task.findMany();
  res.json(tasks);
});

// Create a task
app.post("/api/tasks", async (req, res) => {
  const { title } = req.body;
  const task = await prisma.task.create({
    data: { title },
  });
  res.json(task);
});

// Update a task (toggle completion)
app.patch("/api/tasks/:id", async (req, res) => {
  const { id } = req.params;
  const { completed } = req.body;
  const task = await prisma.task.update({
    where: { id: parseInt(id) },
    data: { completed },
  });
  res.json(task);
});

// Delete a task
app.delete("/api/tasks/:id", async (req, res) => {
  const { id } = req.params;
  await prisma.task.delete({
    where: { id: parseInt(id) },
  });
  res.json({ message: "Task deleted" });
});

app.listen(port, () => {
  console.log(`Backend server running on port ${port}`);
});
