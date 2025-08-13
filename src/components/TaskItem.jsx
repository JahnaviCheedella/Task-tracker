import React, { useContext } from 'react';
import {
  Card, CardContent, Typography, IconButton, Stack, Chip, Box, Tooltip
} from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';
import EditIcon from '@mui/icons-material/Edit';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import RadioButtonUncheckedIcon from '@mui/icons-material/RadioButtonUnchecked';
import { TaskContext } from '../context/TaskContext';

const TaskItem = ({ task, onEdit }) => {
  const { deleteTask, toggleTaskStatus } = useContext(TaskContext);

  return (
    <Card variant="outlined" sx={{ borderLeft: `8px solid ${task.color}` }}>
      <CardContent>
        <Stack direction="row" alignItems="center" justifyContent="space-between">
          <Stack direction="row" alignItems="center" spacing={2}>
            <Box sx={{ width: 24, height: 24, bgcolor: task.color, borderRadius: '50%' }} />
            <Typography variant="h6" sx={{ textDecoration: task.completed ? 'line-through' : 'none' }}>
              {task.title}
            </Typography>
            {task.completed && <Chip label="Completed" color="success" size="small" />}
          </Stack>
          <Stack direction="row" spacing={1}>
            <Tooltip title={task.completed ? 'Mark as Incomplete' : 'Mark as Complete'}>
              <IconButton onClick={() => toggleTaskStatus(task.id)} color="primary">
                {task.completed ? <CheckCircleIcon /> : <RadioButtonUncheckedIcon />}
              </IconButton>
            </Tooltip>
            <Tooltip title="Edit">
              <span>
                <IconButton color="secondary" onClick={() => onEdit(task)}>
                  <EditIcon />
                </IconButton>
              </span>
            </Tooltip>
            <Tooltip title="Delete">
              <IconButton onClick={() => deleteTask(task.id)} color="error">
                <DeleteIcon />
              </IconButton>
            </Tooltip>
          </Stack>
        </Stack>
        <Typography variant="body2" color="text.secondary" mt={1}>
          {task.description}
        </Typography>
        {task.date && (
          <Typography variant="caption" color="text.secondary">
            Due: {new Date(task.date).toLocaleDateString()}
          </Typography>
        )}
      </CardContent>
    </Card>
  );
};

export default TaskItem; 