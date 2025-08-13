import React, { useState } from "react";
import { Container, Box, AppBar, Toolbar, Typography } from "@mui/material";
import TaskProvider from "./context/TaskContext";
import TaskList from "./components/TaskList";
import TaskForm from "./components/TaskForm";
import TaskSearch from "./components/TaskSearch";

const App = () => {
  // State for search
  const [searchQuery, setSearchQuery] = useState("");
  const [searchDate, setSearchDate] = useState("");
  // State for add/edit dialog
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editTask, setEditTask] = useState(null);

  // Open dialog for add
  const handleAddOpen = () => {
    setEditTask(null);
    setDialogOpen(true);
  };
  // Open dialog for edit
  const handleEditOpen = (task) => {
    setEditTask(task);
    setDialogOpen(true);
  };
  // Close dialog
  const handleDialogClose = () => {
    setDialogOpen(false);
    setEditTask(null);
  };

  return (
    <TaskProvider>
      <AppBar position="static" color="primary">
        <Toolbar>
          <Typography variant="h5" component="div" sx={{ flexGrow: 1 }}>
            Task Tracker
          </Typography>
        </Toolbar>
      </AppBar>
      <Container maxWidth="md" sx={{ mt: 4 }}>
        <Box my={4}>
          <TaskSearch
            searchQuery={searchQuery}
            setSearchQuery={setSearchQuery}
            searchDate={searchDate}
            setSearchDate={setSearchDate}
          />
          <TaskForm
            open={dialogOpen}
            onClose={handleDialogClose}
            editTask={editTask}
            onAddOpen={handleAddOpen}
          />
          <TaskList
            searchQuery={searchQuery}
            searchDate={searchDate}
            onEdit={handleEditOpen}
          />
        </Box>
      </Container>
    </TaskProvider>
  );
};

export default App;
