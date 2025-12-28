import { Tasks } from '../Models/Tasks.Model.js';

export const getAllTasks = async (req, res) => {
    try {
        const tasks = await Tasks.find({ user: req.user.id })
        if (tasks.length === 0) {
            return res.status(200).json([])
        }
        return res.status(200).json(tasks)
    } catch (error) {
        res.status(500).json({ error: error.message })
    }
}

export const getTaskById = async (req, res) => {
    try {
        const tasks = await Tasks.findById(req.params.id);
        if (!tasks) {
            return res.status(404).json({ msg: "No task found" })
        }
        return res.status(200).json(todo)
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
}

export const createTask = async (req, res) => {
  try {
       if (!req.body.title) {
      return res.status(400).json({ msg: "Title is required" });
    }

    const task = await Tasks.create({
      title: req.body.title,
      isCompleted: req.body.isCompleted || false,
      user: req.user.id
    });

    res.status(201).json(task);
  } catch (error) {
    console.error("CREATE TASK ERROR:", error);
    res.status(500).json({ error: error.message });
  }
};


export const updateTask = async (req, res) => {
    try {
        const task = await Tasks.findById(req.params.id);
        if (!task) {
            return res.status(404).json({ msg: "Task not found" });
        }
        if (task.user.toString() !== req.user.id) {
            return res.status(401).json({ msg: "Not authorized to update this task" });
        }
        await Tasks.findByIdAndUpdate(req.params.id, req.body);
        return res.status(200).json({ msg: "Task updated successfully " });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
}

export const deleteTask = async (req, res) => {
    try {
        const task = await Tasks.findById(req.params.id);

        if (!task) {
            return res.status(404).json({ msg: "Task not found" });
        }
        if (task.user.toString() !== req.user.id) {
            return res.status(401).json({ msg: "Not authorized to delete this task" });
        }
        await task.deleteOne(); 
        return res.status(200).json({ msg: "Task deleted successfully", taskId: task._id });
    } catch (error) {
        console.error("DELETE TASK ERROR:", error);
        return res.status(500).json({ error: error.message });
    }
};
