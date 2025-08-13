import React, { createContext, useState } from 'react';

export const TaskContext = createContext();

const TaskProvider = ({ children }) => {
  const [tasks, setTasks] = useState([]);

  // Add a new task
  const addTask = (task) => {
    setTasks((prev) => [
      ...prev,
      { ...task, id: Date.now(), completed: false },
    ]);
  };

  // Edit an existing task
  const editTask = (id, updatedTask) => {
    setTasks((prev) =>
      prev.map((task) => (task.id === id ? { ...task, ...updatedTask } : task))
    );
  };

  // Delete a task
  const deleteTask = (id) => {
    setTasks((prev) => prev.filter((task) => task.id !== id));
  };

  // Toggle task completion status
  const toggleTaskStatus = (id) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  };

  // Search tasks by title or color
  const searchTasks = (query, color) => {
    return tasks.filter((task) => {
      const matchesTitle = task.title.toLowerCase().includes(query.toLowerCase());
      const matchesColor = color ? task.color === color : true;
      return matchesTitle && matchesColor;
    });
  };

  return (
    <TaskContext.Provider
      value={{
        tasks,
        addTask,
        editTask,
        deleteTask,
        toggleTaskStatus,
        searchTasks,
      }}
    >
      {children}
    </TaskContext.Provider>
  );
};

export default TaskProvider; 