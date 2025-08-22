import React from 'react';
import { TextField, MenuItem, Box } from '@mui/material';

const StudentForm = React.memo(({ formData, standards, handleInputChange, handleStandardChange }) => {
  return (
    <Box component="form" sx={{ mt: 1 }}>
      <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' }, gap: 2 }}>
        {/* Personal Info */}
        <TextField label="First Name" name="firstName" value={formData.firstName} onChange={handleInputChange} required fullWidth size="small" margin="normal" />
        <TextField label="Last Name" name="lastName" value={formData.lastName} onChange={handleInputChange} required fullWidth size="small" margin="normal" />
        <TextField select label="Gender" name="gender" value={formData.gender} onChange={handleInputChange} required fullWidth size="small" margin="normal">
          <MenuItem value="">Select</MenuItem>
          <MenuItem value="Male">Male</MenuItem>
          <MenuItem value="Female">Female</MenuItem>
          <MenuItem value="Other">Other</MenuItem>
        </TextField>
        <TextField label="Date of Birth" type="date" name="dob" value={formData.dob} onChange={handleInputChange} required fullWidth size="small" margin="normal" InputLabelProps={{ shrink: true }} />
        <TextField label="Blood Group" name="bloodGroup" value={formData.bloodGroup} onChange={handleInputChange} fullWidth size="small" margin="normal" />
        <TextField label="Nationality" name="nationality" value={formData.nationality} onChange={handleInputChange} fullWidth size="small" margin="normal" />

        {/* Contact Info */}
        <TextField label="Phone Number" name="phoneNumber" value={formData.phoneNumber} onChange={handleInputChange} required fullWidth size="small" margin="normal" />
        <TextField label="Email" type="email" name="email" value={formData.email} onChange={handleInputChange} fullWidth size="small" margin="normal" />
        <TextField label="Address" name="address" value={formData.address} onChange={handleInputChange} fullWidth size="small" margin="normal" sx={{ gridColumn: { sm: 'span 2' } }} />
        <TextField label="City" name="city" value={formData.city} onChange={handleInputChange} fullWidth size="small" margin="normal" />
        <TextField label="State" name="state" value={formData.state} onChange={handleInputChange} fullWidth size="small" margin="normal" />
        <TextField label="Postal Code" name="postalCode" value={formData.postalCode} onChange={handleInputChange} fullWidth size="small" margin="normal" />

        {/* Academic Info */}
        <TextField label="Admission Number" name="admissionNumber" value={formData.admissionNumber} onChange={handleInputChange} required fullWidth size="small" margin="normal" />
        <TextField label="Admission Date" type="date" name="admissionDate" value={formData.admissionDate} onChange={handleInputChange} fullWidth size="small" margin="normal" InputLabelProps={{ shrink: true }} />
        <TextField select label="Standard" name="standardId" value={formData.standardId} onChange={handleStandardChange} required fullWidth size="small" margin="normal">
          <MenuItem value="">Select a standard</MenuItem>
          {standards.map((std) => (
            <MenuItem key={std.id} value={std.id}>
              {std.standard_name}
            </MenuItem>
          ))}
        </TextField>
        <TextField label="Section" name="section" value={formData.section} onChange={handleInputChange} fullWidth size="small" margin="normal" />
        <TextField label="Roll Number" name="rollNumber" value={formData.rollNumber} onChange={handleInputChange} fullWidth size="small" margin="normal" />
        <TextField label="Academic Year" name="academicYear" value={formData.academicYear} onChange={handleInputChange} fullWidth size="small" margin="normal" />

        {/* Parent Info */}
        <TextField label="Father's Name" name="fatherName" value={formData.fatherName} onChange={handleInputChange} fullWidth size="small" margin="normal" />
        <TextField label="Mother's Name" name="motherName" value={formData.motherName} onChange={handleInputChange} fullWidth size="small" margin="normal" />
        <TextField label="Parent's Occupation" name="parentOccupation" value={formData.parentOccupation} onChange={handleInputChange} fullWidth size="small" margin="normal" sx={{ gridColumn: { sm: 'span 2' } }} />
      </Box>
    </Box>
  );
});

export default StudentForm;
