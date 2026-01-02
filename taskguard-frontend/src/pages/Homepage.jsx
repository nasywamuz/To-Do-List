import { useState, useEffect, useMemo } from "react";
import { useAuth } from "../context/AuthContext";
import { fetchAllTasks, createNewTask, deleteSelectedTask, updateTaskStatus } from "../api/taskService";
import TaskItem from "../components/TaskItem";
import "../styles/home.css";

function HomePage() {
  const [taskList, setTaskList] = useState([]);
  const [inputValue, setInputValue] = useState("");
  const [filter, setFilter] = useState("all");
  const { logoutUser } = useAuth();

  useEffect(() => {
    const loadData = async () => {
      try {
        const data = await fetchAllTasks();
        setTaskList(data);
      } catch (err) {
        console.error("Error loading tasks:", err);
      }
    };
    loadData();
  }, []);

  const filteredTasks = useMemo(() => {
    return taskList.filter((task) => {
      if (filter === "completed") return task.isCompleted;
      if (filter === "pending") return !task.isCompleted;
      return true;
    });
  }, [taskList, filter]);

  const handleAdd = async (e) => {
    e.preventDefault();
    if (inputValue.trim().length < 3) {
    alert("Task title must be at least 3 characters");
    return;
  }
    try {
      const response = await createNewTask(inputValue);
      setTaskList((prev) => [response.data, ...prev]);
      setInputValue("");
    } catch (err) {
      alert("Failed to add task");
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Do you want to delete this task?")) {
      try {
        await deleteSelectedTask(id);
        setTaskList((prev) => prev.filter((task) => task.id !== id));
      } catch (err) {
        alert("Failed to delete task");
      }
    }
  };

  const handleToggle = async (id, currentStatus) => {
    try {
      const newStatus = !currentStatus;
      await updateTaskStatus(id, newStatus);
      setTaskList((prev) =>
        prev.map((task) =>
          task.id === id ? { ...task, isCompleted: newStatus } : task
        )
      );
    } catch (err) {
      console.error("Failed to update status");
      alert("Failed to update task status");
    }
  };

  return (
    <div className="home-container">
      <header className="home-header">
        <h2>Crimson Log</h2>
      </header>

      <section>
        <form onSubmit={handleAdd} className="task-form">
          <input
            className="input-task"
            type="text"
            placeholder="Write a new task..."
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
          />
          <select
            className="filter-select"
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
          >
            <option value="all">All</option>
            <option value="completed">Done</option>
            <option value="pending">On Going</option>
          </select>

          <button type="submit" className="btn-add">Add</button>

          <button type="button" onClick={logoutUser} className="btn-logout">
            Logout
          </button>
        </form>
      </section>

      <main className="task-list">
        {filteredTasks.length === 0 ? (
          <p className="empty-msg">No tasks found</p>
        ) : (
          filteredTasks.map((task) => (
            <TaskItem 
              key={task.id} 
              task={task} 
              onToggle={handleToggle} 
              onDelete={handleDelete} 
            />
          ))
        )}
      </main>
    </div>
  );
}

export default HomePage;