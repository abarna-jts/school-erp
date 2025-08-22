import { TextField, Box } from "@mui/material";
export default function CourseForm({formData, standards, handleStandardChange}) {
  return (
    <>
      <Box component="form" sx={{ mt: 1 }}>
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "1fr", sm: "1fr " },
            gap: 1,
          }}
        >
          <TextField label="Course Name" fullWidth />
          <TextField select label="Standard" name="standardId" value={formData.standardId} onChange={handleStandardChange} required fullWidth size="small" margin="normal">
                    <MenuItem value="">Select a standard</MenuItem>
                    {/* {standards.map((std) => (
                      <MenuItem key={std.id} value={std.id}>
                        {std.standard_name}
                      </MenuItem>
                    ))} */}
                  </TextField>
        </Box>
      </Box>
    </>
  );
}
