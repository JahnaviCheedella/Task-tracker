import React, { useState, useContext, useEffect } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
  Fab,
  Stack,
  Typography,
  Box,
} from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import { TaskContext } from "../context/TaskContext";
import { HexColorPicker } from "react-colorful";

const initialForm = {
  title: "",
  description: "",
  date: null,
  color: "#1976d2",
};

const TaskForm = ({ open, onClose, editTask, onAddOpen }) => {
  const { addTask, editTask: editTaskContext } = useContext(TaskContext);
  const [form, setForm] = useState(initialForm);

 useEffect(() => {
  if (editTask) {
    setForm({
      title: editTask.title,
      description: editTask.description,
      date: editTask.date ? new Date(editTask.date) : null,
      color: editTask.color,
    });
  } else {
    setForm(initialForm);
  }
}, [editTask, open]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleDateChange = (date) => {
    setForm({ ...form, date });
  };

  const handleColorChange = (color) => {
    setForm({ ...form, color });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.title.trim()) return;
    const formattedForm = {
      ...form,
      date: form.date ? new Date(form.date).toISOString().slice(0, 10) : "",
    };
    if (editTask) {
      editTaskContext(editTask.id, formattedForm);
    } else {
      addTask(formattedForm);
    }
    setForm(initialForm);
    onClose();
  };

  return (
    <>
      <Fab
        color="primary"
        aria-label="add"
        onClick={onAddOpen}
        sx={{ position: "fixed", bottom: 32, right: 32, zIndex: 1000 }}
      >
        <AddIcon />
      </Fab>
      <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
        <DialogTitle>{editTask ? "Edit Task" : "Add Task"}</DialogTitle>
        <form onSubmit={handleSubmit}>
          <DialogContent>
            <Stack spacing={2}>
              <TextField
                label="Title"
                name="title"
                value={form.title}
                onChange={handleChange}
                required
                fullWidth
              />
              <TextField
                label="Description"
                name="description"
                value={form.description}
                onChange={handleChange}
                multiline
                minRows={2}
                fullWidth
              />
              <DatePicker
                label="Due Date"
                value={form.date}
                onChange={handleDateChange}
                renderInput={(params) => <TextField {...params} fullWidth />}
              />
              <Stack direction="row" alignItems="center" spacing={2}>
                <Typography>Color:</Typography>
                <HexColorPicker
                  color={form.color}
                  onChange={handleColorChange}
                  style={{ width: 120, height: 40 }}
                />
                <Box
                  sx={{
                    width: 32,
                    height: 32,
                    bgcolor: form.color,
                    borderRadius: "50%",
                    border: "1px solid #ccc",
                  }}
                />
              </Stack>
            </Stack>
          </DialogContent>
          <DialogActions>
            <Button onClick={onClose}>Cancel</Button>
            <Button type="submit" variant="contained">
              {editTask ? "Update" : "Add"}
            </Button>
          </DialogActions>
        </form>
      </Dialog>
    </>
  );
};

export default TaskForm;
