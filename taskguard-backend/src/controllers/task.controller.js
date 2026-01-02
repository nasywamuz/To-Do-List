export default function createTaskController({ taskService }) {
  return {
    async getAll(req, res) {
      try {
        const tasks = await taskService.getAllTasks(req.user.id);
        res.status(200).json({ 
          status: "success", 
          message: "Tasks fetched successfully.",
          data: tasks 
        });
      } catch (error) {
        res.status(500).json({ message: "An unexpected error occurred on the server." });
      }
    },

    async create(req, res) {
      try {
        const taskData = { ...req.body, userId: req.user.id };
        const newTask = await taskService.createTask(taskData);
        res.status(201).json({ 
          status: "success", 
          message: "Task created successfully.", 
          data: newTask 
        });
      } catch (error) {
        res.status(400).json({ message: error.message });
      }
    },

    async update(req, res) {
      try {
        const updated = await taskService.updateTask(req.params.id, req.user.id, req.body);
        res.status(200).json({ 
          status: "success", 
          message: "Task has been updated.", 
          data: updated 
        });
      } catch (error) {
        res.status(403).json({ status: "failed", message: error.message });
      }
    },

    async delete(req, res) {
      try {
        await taskService.deleteTask(req.params.id, req.user.id);
        res.status(200).json({ 
          status: "success", 
          message: "Task deleted successfully." 
        });
      } catch (error) {
        res.status(403).json({ status: "failed", message: error.message });
      }
    }
  };
}