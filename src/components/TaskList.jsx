import React, { useContext } from "react";
import { Box, Typography, Stack } from "@mui/material";
import { TaskContext } from "../context/TaskContext";
import TaskItem from "./TaskItem";

const TaskList = ({ searchQuery, searchDate, onEdit }) => {
  const { tasks } = useContext(TaskContext);

  // Filter tasks by searchQuery (title)
  const filteredTasks = tasks.filter((task) => {
    const matchesTitle = task.title
      .toLowerCase()
      .includes(searchQuery.toLowerCase());
    let matchesDate = true;
    if (searchDate) {
      // Normalize both dates to yyyy-mm-dd for comparison
      const taskDate = task.date
        ? new Date(task.date).toISOString().slice(0, 10)
        : "";
      matchesDate = taskDate === searchDate;
    }
    return matchesTitle && matchesDate;
  });

  return (
    <Box mt={4}>
      <Typography variant="h5" gutterBottom>
        Task List
      </Typography>
      {filteredTasks.length === 0 ? (
        <Typography color="text.secondary">
          No tasks found. Add a new task!
        </Typography>
      ) : (
        <Stack spacing={2}>
          {filteredTasks.map((task) => (
            <TaskItem key={task.id} task={task} onEdit={onEdit} />
          ))}
        </Stack>
      )}
    </Box>
  );
};

export default TaskList;
