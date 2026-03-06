const prisma = require("../prisma/prismaClient");

exports.createTask = async (req, res) => {
  const { title, description } = req.body;

  const task = await prisma.task.create({
    data: {
      title,
      description,
      userId: req.user.id
    }
  });

  res.status(201).json(task);
};

exports.getTasks = async (req, res) => {

  let tasks;

  if (req.user.role === "ADMIN") {

    tasks = await prisma.task.findMany();

  } else {

    tasks = await prisma.task.findMany({
      where: {
        userId: req.user.id
      }
    });

  }

  res.json(tasks);
};

exports.updateTask = async (req, res) => {

  const taskId = parseInt(req.params.id);

  const task = await prisma.task.update({
    where: { id: taskId },
    data: req.body
  });

  res.json(task);
};

exports.deleteTask = async (req, res) => {

  const taskId = parseInt(req.params.id);

  await prisma.task.delete({
    where: { id: taskId }
  });

  res.json({ message: "Task deleted" });
};