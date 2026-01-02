import { request } from "./apiClient";

export const fetchAllTasks = async () => {
  const result = await request("/tasks");
  return result.data; 
};

export const createNewTask = async (title) => {
  return await request("/tasks", {
    method: "POST",
    body: JSON.stringify({ title: title }),
  });
};

export const updateTaskStatus = async (taskId, newStatus) => {
  return await request("/tasks/" + taskId, {
    method: "PUT",
    body: JSON.stringify({ isCompleted: newStatus }),
  });
};

export const deleteSelectedTask = async (taskId) => {
  return await request("/tasks/" + taskId, {
    method: "DELETE",
  });
};