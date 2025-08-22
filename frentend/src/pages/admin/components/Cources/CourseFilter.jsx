import { useState, useEffect, useMemo, useCallback, useRef  } from "react";
import {
  Box,
  Paper,
  TextField,
  Button,
  CircularProgress,
  Tooltip,
} from "@mui/material";

export default function CourseFilter({handleOpenDialog}) {
    const buttonRef = useRef();
  return (
    <>
      <Paper elevation={0}
      sx={{ p: 2, mb: 2, borderRadius: 2, border: "1px solid #e2e8f0" }}>
        <Box>
          <Button ref={buttonRef} onClick={handleOpenDialog} type="submit" variant="contained" size="medium">
            Form
          </Button>
        </Box>
      </Paper>
    </>
  );
}
