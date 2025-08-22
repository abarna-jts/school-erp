import React from 'react';
import { Dialog, DialogTitle, DialogContent, DialogActions, Button, TextField } from '@mui/material';

const DialogFormComponent = ({ open, onClose }) => {
  return (
    <Dialog open={open} onClose={onClose}>
      <DialogTitle>Dialog Form</DialogTitle>
      <DialogContent>
        <TextField fullWidth margin="normal" label="Name" />
        <TextField fullWidth margin="normal" label="Email" />
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose} color="secondary">Cancel</Button>
        <Button onClick={onClose} variant="contained" color="primary">Submit</Button>
      </DialogActions>
    </Dialog>
  );
};

export default React.memo(DialogFormComponent);
