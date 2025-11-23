import { Create, SimpleForm, TextInput, NumberInput, DateInput, SelectInput, Toolbar, SaveButton } from "react-admin";
import { Box } from "@mui/material";

export default function EmployeeCreate() {
  return (
    <Create title=" ">
      <Box
        sx={{
          background: "#fff",
          borderRadius: "20px",
          p: 4,
          maxWidth: 900,
          mx: "auto",
          mt: 4,
        }}
      >
        <h2 className="text-2xl font-semibold text-gray-800 mb-6">Create employee</h2>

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
          <TextInput source="name" label="Name" fullWidth resettable />
          <TextInput source="work_phone" label="Work phone number" fullWidth resettable />

          <TextInput source="email" label="Email" fullWidth resettable />
          <TextInput source="work_id" label="Work ID" fullWidth resettable />

          <SelectInput
            source="unit"
            label="Unit"
            choices={[
              { id: "IT", name: "IT" },
              { id: "HR", name: "HR" },
              { id: "Admin", name: "Admin" },
            ]}
            fullWidth
          />

          <DateInput source="joining_date" label="Joining date" fullWidth />

          <TextInput source="bank_account" label="Bank account" fullWidth resettable />
          <TextInput source="bank_name" label="Bank name" fullWidth resettable />

          <TextInput source="dapy_account" label="Dapy account" fullWidth resettable />
          <TextInput source="location" label="Location" fullWidth />
        </SimpleForm>
      </Box>
    </Create>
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
      label="Save"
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
