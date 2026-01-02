export default function createTaskService({ taskRepo }) {
  return {
    async getAllTasks(userId) {
      return await taskRepo.findByUserId(userId);
    },

    async createTask(data) {
      return await taskRepo.create({
        title: data.title,
        description: data.description,
        userId: data.userId
      });
    },

    async updateTask(taskId, userId, updateData) {
      const task = await taskRepo.findById(taskId);
      if (!task) {
        throw new Error("Task not found.");
      }
      if (task.userId !== userId) {
        throw new Error("You do not have permission to modify this task.");
      }
      return await taskRepo.update(taskId, updateData);
    },

    async deleteTask(taskId, userId) {
      const task = await taskRepo.findById(taskId);
      if (!task) {
        throw new Error("The task you are trying to delete does not exist.");
      }
      if (task.userId !== userId) {
        throw new Error("You are not authorized to delete this task.");
      }
      return await taskRepo.remove(taskId);
    }
  };
}