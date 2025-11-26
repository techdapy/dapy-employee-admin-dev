import {
    Edit,
    SimpleForm,
    TextInput,
    SelectInput,
    Toolbar,
    SaveButton,
    ArrayInput,
    SimpleFormIterator,
  } from "react-admin";
  import { Box } from "@mui/material";
  
  const dummyUnitData = {
    unit_name: "Unit A",
    salary_access: "20%",
    billing_period: "Month",
    time_tracking: "Geofencing",
    working_hours: "Fixed duration + Fixed working hours",
    duration: "8h",
    break: "30 min",
    from: "8:00 AM",
    to: "4:00 PM",
    locations: [
      "Green HC, 31, West Road, 100002, Agege, Lagos",
      "Blue HC, 31, West Road, 100002, Agege, Lagos",
    ],
  };
  
  export default function UnitEdit() {
    return (
      // <Edit title="" id={1} record={dummyUnitData}>
        <Box
          sx={{
            background: "#fff",
            borderRadius: "20px",
            maxWidth: 900,
            mx: "auto",
            mt: 4,
          }}
        >
          {/* <h2 className="text-2xl font-semibold text-gray-800 mb-6">Edit Unit</h2> */}
  
          <SimpleForm
            toolbar={<FormToolbar />}
            record={dummyUnitData}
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
              },
              ".locations-grid": {
                display: "grid",
                gridTemplateColumns: { xs: "1fr", md: "1fr 1fr" },
                gap: 3,
                marginTop: "10px",
              },
            }}
          >
            <TextInput
              source="unit_name"
              label="Unit name"
              fullWidth
              resettable
              defaultValue={dummyUnitData.unit_name}
            />
  
            <SelectInput
              source="salary_access"
              label="Salary access"
              choices={[{ id: "20%", name: "20%" }, { id: "30%", name: "30%" }]}
              fullWidth
              defaultValue={dummyUnitData.salary_access}
            />
  
            <SelectInput
              source="billing_period"
              label="Billing period"
              choices={[{ id: "Month", name: "Month" }]}
              fullWidth
              defaultValue={dummyUnitData.billing_period}
            />
  
            <SelectInput
              source="time_tracking"
              label="Time tracking"
              choices={[{ id: "Geofencing", name: "Geofencing" }]}
              fullWidth
              defaultValue={dummyUnitData.time_tracking}
            />
  
            <SelectInput
              source="working_hours"
              label="Working hours"
              choices={[{
                id: "Fixed duration + Fixed working hours",
                name: "Fixed duration + Fixed working hours",
              }]}
              fullWidth
              defaultValue={dummyUnitData.working_hours}
            />
  
            <SelectInput
              source="duration"
              label="Duration"
              choices={[{ id: "8h", name: "8h" }]}
              fullWidth
              defaultValue={dummyUnitData.duration}
            />
  
            <SelectInput
              source="break"
              label="Break"
              choices={[{ id: "30 min", name: "30 min" }]}
              fullWidth
              defaultValue={dummyUnitData.break}
            />
  
            <SelectInput
              source="from"
              label="From"
              choices={[{ id: "8:00 AM", name: "8:00 AM" }]}
              fullWidth
              defaultValue={dummyUnitData.from}
            />
  
            <TextInput
              source="to"
              label="To"
              fullWidth
              defaultValue={dummyUnitData.to}
            />
  
            {/* Responsive Dynamic Locations */}
            <ArrayInput source="locations" label="Locations" defaultValue={dummyUnitData.locations}>
              <SimpleFormIterator
                addButton={<CustomAddButton />}
                removeButton={<CustomRemoveButton />}
                sx={{ "& > div": { display: "grid", gridTemplateColumns: { xs: "1fr", md: "1fr 1fr" }, gap: 3 } }}
              >
                <TextInput source="" label="Location" fullWidth />
              </SimpleFormIterator>
            </ArrayInput>
          </SimpleForm>
  
          <p className="text-sm text-gray-500 mt-4">
            If you have any issues please <span className="text-blue-600">contact Dapy</span>
          </p>
        </Box>
      // </Edit>
    );
  }
  
  // Custom Add Button
  const CustomAddButton = (props: any) => {
    return <button
      type="button"
      onClick={props.onClick}
      style={{
        display: "flex",
        alignItems: "center",
        gap: "6px",
        marginTop: "10px",
        padding: "6px 12px",
        borderRadius: "20px",
        backgroundColor: "#1E64F0",
        color: "#fff",
        fontSize: "14px",
        border: "none",
        cursor: "pointer",
      }}
    >
      <span style={{ fontSize: "18px" }}>+</span> Add another location
    </button>;
  }
  
  // Custom Remove Button
  const CustomRemoveButton = (props: any) => {
    return <button
      type="button"
      onClick={props.onClick}
      style={{
        marginLeft: "10px",
        padding: "4px 10px",
        borderRadius: "15px",
        backgroundColor: "#F44336",
        color: "#fff",
        fontSize: "12px",
        border: "none",
        cursor: "pointer",
      }}
    >
      Remove
    </button>;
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
  