import { Edit, SimpleForm, TextInput, DateInput, SelectInput, Toolbar, SaveButton } from "react-admin";
import { Box } from "@mui/material";

export default function EmployeeEdit() {
  return (
    // <Edit title="Edit employee" mutationMode="pessimistic">
      <Box
        sx={{
          background: "#fff",
          borderRadius: "20px",
          maxWidth: 900,
          mx: "auto",
          mt: 4,
        }}
      >

        <SimpleForm toolbar={<FormToolbar />}
          sx={{
            "> div": {
              display: "grid",
              gridTemplateColumns: { xs: "1fr", md: "1fr 1fr" },
              gap: 3,
            },
            ".RaInput-root": {
              background: "#fff",
              borderRadius: "12px",
              border: "1px solid #D0D5DD",
              px: 2,
              py: 1,
            },
            input: {
              padding: "14px 10px",
              borderRadius: "12px",
            }
          }}
        >
          {/* Dummy loaded data through defaultValue (for preview) */}

          <TextInput source="name" label="Name" fullWidth defaultValue="John Doe" />
          <TextInput source="work_phone" label="Work phone number" fullWidth defaultValue="08012345678" />

          <TextInput source="email" label="Email" fullWidth defaultValue="john@example.com" />
          <TextInput source="work_id" label="Work ID" fullWidth defaultValue="EMP-4472" />

          <SelectInput
            source="unit"
            label="Unit"
            choices={[
              { id: "IT", name: "IT" },
              { id: "HR", name: "HR" },
              { id: "Admin", name: "Admin" },
            ]}
            fullWidth
            defaultValue="IT"
          />

          <DateInput source="joining_date" label="Joining date" fullWidth defaultValue="2024-04-01" />

          <TextInput source="bank_account" label="Bank account" fullWidth defaultValue="1234567890" />
          <TextInput source="bank_name" label="Bank name" fullWidth defaultValue="GTBank" />

          <TextInput source="dapy_account" label="Dapy account" fullWidth defaultValue="Dapy-3321" />
          <TextInput source="location" label="Location" fullWidth defaultValue="31 West Road, Agege, Lagos" />
        </SimpleForm>
      </Box>
    // </Edit>
  );
}

const FormToolbar = () => (
  <Toolbar sx={{ mt: 4, display: "flex", justifyContent: "flex-end", gap: 2 }}>
    <button
      type="button"
      onClick={() => window.history.back()}
      style={{
        padding: "10px 28px",
        borderRadius: "30px",
        background: "#000",
        color: "#fff",
        fontSize: "15px",
      }}
    >
      Cancel
    </button>

    <SaveButton
      label="Save changes"
      sx={{
        padding: "10px 28px",
        borderRadius: "30px",
        background: "#1E64F0",
        color: "#fff",
        fontSize: "15px",
        textTransform: "none",
      }}
    />
  </Toolbar>
);
