import {
    Create,
    SimpleForm,
    TextInput,
    SelectInput,
    Toolbar,
    SaveButton,
  } from "react-admin";
  import { Box } from "@mui/material";
  
  export default function UnitCreate() {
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
          <h2 className="text-2xl font-semibold text-gray-800 mb-6">Create unit</h2>
  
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
            <TextInput source="unit_name" label="Unit name" fullWidth resettable />
  
            <SelectInput
              source="salary_access"
              label="Salary access"
              choices={[{ id: "20%", name: "20%" }, { id: "30%", name: "30%" }]}
              fullWidth
            />
  
            <SelectInput
              source="billing_period"
              label="Billing period"
              choices={[{ id: "Month", name: "Month" }]}
              fullWidth
            />
  
            <SelectInput
              source="time_tracking"
              label="Time tracking"
              choices={[{ id: "Geofencing", name: "Geofencing" }]}
              fullWidth
            />
  
            <SelectInput
              source="working_hours"
              label="Working hours"
              choices={[{
                id: "Fixed duration + Fixed working hours",
                name: "Fixed duration + Fixed working hours",
              }]}
              fullWidth
            />
  
            <SelectInput
              source="duration"
              label="Duration"
              choices={[{ id: "8h", name: "8h" }]}
              fullWidth
            />
  
            <SelectInput
              source="break"
              label="Break"
              choices={[{ id: "30 min", name: "30 min" }]}
              fullWidth
            />
  
            <SelectInput
              source="from"
              label="From"
              choices={[{ id: "8:00 AM", name: "8:00 AM" }]}
              fullWidth
            />
  
            <TextInput source="to" label="To" fullWidth defaultValue="16:00 PM" />
  
            <SelectInput
              source="location"
              label="Location"
              choices={[{
                id: "Green HC, 31, West Road, 100002, Agege, Lagos",
                name: "Green HC, 31, West Road, 100002, Agege, Lagos",
              }]}
              fullWidth
            />
  
            <TextInput
              source="location2"
              label="Location 2"
              fullWidth
              defaultValue="Blue HC, 31, West Road, 100002, Agege, Lagos"
            />
          </SimpleForm>
  
          <button
            type="button"
            className="text-blue-600 mt-4 text-sm"
            style={{ display: "flex", alignItems: "center", gap: "6px" }}
          >
            <span style={{ fontSize: "20px" }}>+</span> Add another location
          </button>
  
          <p className="text-sm text-gray-500 mt-4">
            If you have any issues please <span className="text-blue-600">contact Dapy</span>
          </p>
        </Box>
      </Create>
    );
  }
  
  const FormToolbar = () => (
    <Toolbar sx={{ mt: 6, display: "flex", justifyContent: "flex-end", gap: 2 }}>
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