import React from "react";
import {
  Dialog, DialogTitle, DialogContent, DialogActions, Avatar,
  Grid, Typography, Button, IconButton, Chip, Box
} from "@mui/material";
import { Close } from "@mui/icons-material";

const ProfileDialog = ({ open, onClose, student, theme }) => (
  <Dialog open={open} onClose={onClose} maxWidth="xs" fullWidth>
    <DialogTitle sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
      Student Profile
      <IconButton onClick={onClose}>
        <Close />
      </IconButton>
    </DialogTitle>
    <DialogContent>
      <Box sx={{ textAlign: 'center', mb: 2 }}>
        <Avatar sx={{ width: 70, height: 70, bgcolor: theme.palette.primary.main, mx: 'auto' }}>
          {student?.first_name?.charAt(0)}
        </Avatar>
        <Typography variant="h6" sx={{ mt: 1 }}>{student?.first_name}</Typography>
        <Chip label={`${student?.class} - ${student?.section}`} size="small" />
      </Box>
      <Grid container spacing={2}>
        {[
          ['ADMISSION NUMBER', student?.admission_number],
          ['ROLL NUMBER', student?.roll_number || '-'],
          ['EMAIL', student?.email || '-'],
          ['PHONE NUMBER', student?.phone_number || '-']
        ].map(([label, value]) => (
          <Grid item xs={6} key={label}>
            <Typography variant="caption" color="textSecondary">{label}</Typography>
            <Typography variant="body2" sx={{ fontWeight: 500 }}>{value}</Typography>
          </Grid>
        ))}
      </Grid>
    </DialogContent>
    <DialogActions>
      <Button onClick={onClose} variant="contained" fullWidth>
        Close
      </Button>
    </DialogActions>
  </Dialog>
);

export default React.memo(ProfileDialog);