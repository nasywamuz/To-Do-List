export default function createTaskRepository({ prisma }) {
  return {
    // Mengambil semua task milik user yang sedang login
    async findByUserId(userId) {
      return await prisma.task.findMany({
        where: { userId: userId },
        orderBy: { createdAt: 'desc' } // Task terbaru di atas
      });
    },

    // Mencari satu task spesifik (penting untuk validasi kepemilikan)
    async findById(taskId) {
      return await prisma.task.findUnique({
        where: { id: taskId }
      });
    },

    async create(data) {
      return await prisma.task.create({
        data: {
          title: data.title,
          description: data.description,
          userId: data.userId
        }
      });
    },

    async update(taskId, data) {
      return await prisma.task.update({
        where: { id: taskId },
        data: data
      });
    },

    async remove(taskId) {
      return await prisma.task.delete({
        where: { id: taskId }
      });
    }
  };
}