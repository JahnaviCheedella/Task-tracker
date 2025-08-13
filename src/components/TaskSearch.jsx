import React from 'react';
import { Box, TextField, Stack, Typography, InputAdornment, IconButton } from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
// import { HexColorPicker } from 'react-colorful';

const TaskSearch = ({ searchQuery, setSearchQuery, searchDate, setSearchDate }) => {
  // Now supports searching by title and date

  return (
    <Box mb={4}>
      <Typography variant="h6" gutterBottom>Search Tasks</Typography>
      <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} alignItems="center">
        <TextField
          label="Search by Title"
          value={searchQuery}
          onChange={e => setSearchQuery(e.target.value)}
          InputProps={{
            endAdornment: (
              <InputAdornment position="end">
                <IconButton>
                  <SearchIcon />
                </IconButton>
              </InputAdornment>
            ),
          }}
          sx={{ minWidth: 220 }}
        />
        <TextField
          label="Search by Date"
          type="date"
          value={searchDate}
          onChange={e => setSearchDate(e.target.value)}
          InputLabelProps={{
            shrink: true,
          }}
          sx={{ minWidth: 180 }}
        />
      </Stack>
    </Box>
  );
};

export default TaskSearch;