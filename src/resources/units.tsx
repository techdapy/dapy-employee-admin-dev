import { Typography } from "@mui/material";
import { useEffect } from "react";
import {
  List,
  Datagrid,
  TextField,
  DateField,
  Create,
  SimpleForm,
  TextInput,
  EditButton,
  ReferenceField,
  ReferenceInput,
  SelectInput,
  Edit,
  Show,
  SimpleShowLayout,
  ReferenceManyField,
  ArrayInput,
  SimpleFormIterator,
  BooleanInput,
  FunctionField,
  ArrayField,
  NumberInput,
} from "react-admin";
import { useFormContext } from "react-hook-form";

const unitFilters = [
  <ReferenceInput
    alwaysOn
    source="companyId"
    reference="companies"
    label="Company"
  >
    <SelectInput optionText="name" optionValue="id" />
  </ReferenceInput>,
];

const initializeDaySchedules = () => {
  const days = [];
  for (let i = 1; i <= 7; i++) {
    days.push({
      weekDayIndex: i === 7 ? 0 : i,
      startTime: 0,
      endTime: i === 6 || i === 7 ? 0 : 1440,
      maxTime: i === 6 || i === 7 ? 0 : 1440,
      maxBreak: 0,
      isNightShift: false,
    });
  }
  return days;
};

export const UnitCreate = () => {
  const DaySchedulesInput = () => {
    const { setValue } = useFormContext();
    useEffect(() => {
      setValue("daySchedules", initializeDaySchedules());
    }, [setValue]);

    return (
      <ArrayInput source="daySchedules">
        <SimpleFormIterator disableAdd disableRemove disableReordering inline>
          <SelectInput
            source="weekDayIndex"
            label="Week Day"
            choices={[
              { id: 1, name: "Monday" },
              { id: 2, name: "Tuesday" },
              { id: 3, name: "Wednesday" },
              { id: 4, name: "Thursday" },
              { id: 5, name: "Friday" },
              { id: 6, name: "Saturday" },
              { id: 0, name: "Sunday" },
            ]}
            disabled
          />
          <TextInput
            source="weekDayIndex"
            style={{ display: "none" }} // Hidden input to carry the numerical value
          />
          <TextInput source="startTime" label="Shift start time" required />
          <TextInput source="endTime" label="Shift end time" required />
          <TextInput source="maxTime" label="Max shift duration" required />
          <TextInput source="maxBreak" label="Break duration" required />
          <BooleanInput source="isNightShift" label="Night Shift" />
        </SimpleFormIterator>
      </ArrayInput>
    );
  };

  return (
    <Create redirect="list">
      <SimpleForm>
        <ReferenceInput source="companyId" reference="companies">
          <SelectInput
            optionText="name"
            optionValue="id"
            required
            emptyText={"---"}
          />
        </ReferenceInput>
        <TextInput source="name" label="Unit name" required />
        {/* Hidden input for "type" */}
        <TextInput
          source="type"
          defaultValue={"company"}
          style={{ display: "none" }}
        />
        <Typography variant="body2">
          The <b>shift start</b> and <b>shift end times</b> are expressed in
          minutes from midnight, e.g. 8:00 AM is 480 minutes, 5:00 PM is 1020
          minutes.
          <br />
          If you mark a shift as a <b>night shift</b>, the <b>shift start</b>{" "}
          must be greater than <b>shift end</b>, e.g. start at 10:00 PM (1320
          minutes) and end at 6:00 AM (360 minutes).
          <br /> The <b>max shift duration</b> and <b>break time</b> are also
          counted in minutes.
          <br />
          <br />
        </Typography>
        <DaySchedulesInput />
        <Typography variant="body2">
          For each unit, you can create multiple <b>Locations</b> where
          Employees can log working hours.
          <br />
          Each location must have at least three <b>Edges</b>, corresponding to
          edges of a polygon on the map, repsresenting the area of the location.
          <br />
          If you set geolocation tracking mode to <b>Off</b>, the locations are
          not required and employees can log working hours from anywhere.
          <br />
          If you set geolocation tracking mode to <b>Manual</b> or{" "}
          <b>Automatic</b> , you must also create at least one <b>Location</b>.
          Without this, Employees will not be able to log working hours.
          <br />
          <br />
        </Typography>
        <SelectInput
          source="geofenceMode"
          label="Geolocation Tracking Mode"
          choices={[
            { id: "OFF", name: "Off" },
            { id: "MANUAL", name: "Manual" },
            { id: "AUTO", name: "Automatic" },
          ]}
          defaultValue="OFF"
          isRequired
        />
        <ArrayInput source="locations">
          <SimpleFormIterator
            disableReordering
            disableClear
            getItemLabel={(index) => `Location #${index + 1}`}
          >
            <TextInput source="name" label="Location Name" required />
            <TextInput source="address" label="Location Address" required />
            <ArrayInput
              source="edges"
              label="Location Edges"
              style={{
                display: "flex",
                flexDirection: "row",
              }}
            >
              <SimpleFormIterator
                disableReordering
                disableClear
                inline
                getItemLabel={(index) => `Edge #${index + 1}`}
              >
                <NumberInput
                  source="latitude"
                  label="Latitude"
                  step={0.000001}
                  required
                />
                <NumberInput
                  source="longitude"
                  label="Longitude"
                  step={0.000001}
                  required
                />
              </SimpleFormIterator>
            </ArrayInput>
          </SimpleFormIterator>
        </ArrayInput>
      </SimpleForm>
    </Create>
  );
};

export const UnitList = () => (
  <List filters={unitFilters} sort={{ field: "createdAt", order: "DESC" }}>
    <Datagrid>
      <TextField source="id" />
      <ReferenceField source="companyId" reference="companies" />
      <TextField source="name" />
      <TextField source="type" />
      <DateField source="createdAt" />
      {/* <Datagrid bulkActionButtons={false}>
          <TextField source="locations.latitude" label="latitude" />
          <TextField source="locations.longitude" label="longitude" />
          <TextField source="locations.radius" />
        </Datagrid> */}
      <EditButton />
    </Datagrid>
  </List>
);

export const UnitEdit = () => (
  <Edit mutationMode="pessimistic" redirect="list">
    <SimpleForm>
      <ReferenceInput source="companyId" reference="companies">
        <SelectInput optionText="name" optionValue="id" disabled />
      </ReferenceInput>
      <TextInput source="name" required />
      <Typography variant="body2">
        The <b>shift start</b> and <b>shift end times</b> are expressed in
        minutes from midnight, e.g. 8:00 AM is 480 minutes, 5:00 PM is 1020
        minutes.
        <br />
        If you mark a shift as a <b>night shift</b>, the <b>shift start</b> must
        be greater than <b>shift end</b>, e.g. start at 10:00 PM (1320 minutes)
        and end at 6:00 AM (360 minutes).
        <br /> The <b>max shift duration</b> and <b>break time</b> are also
        counted in minutes.
        <br />
        <br />
      </Typography>
      {/* <DaySchedulesInput /> */}
      <ArrayInput source="daySchedules">
        <SimpleFormIterator disableAdd disableRemove disableReordering inline>
          <FunctionField
            source="weekDayIndex"
            label="Day"
            render={(record) =>
              [
                "Sunday",
                "Monday",
                "Tuesday",
                "Wednesday",
                "Thursday",
                "Friday",
                "Saturday",
              ][record.weekDayIndex]
            }
            width={"500px"}
            style={{
              display: "flex",
              alignItems: "center",
              padding: "0 0 20px 0",
            }}
          />
          <TextInput
            source="weekDayIndex"
            style={{ display: "none" }} // Hidden input to carry the numerical value
          />
          <NumberInput
            source="startTime"
            label="Shift start time"
            step={1}
            required
          />
          <NumberInput
            source="endTime"
            label="Shift end time"
            step={1}
            required
          />
          <NumberInput
            source="maxTime"
            label="Max shift duration"
            step={1}
            required
          />
          <NumberInput
            source="maxBreak"
            label="Break duration"
            step={1}
            required
          />
          <BooleanInput source="isNightShift" label="Night Shift" />
        </SimpleFormIterator>
      </ArrayInput>
      <Typography variant="body2">
        For each unit, you can create multiple <b>Locations</b> where Employees
        can log working hours.
        <br />
        Each location must have at least three <b>Edges</b>, corresponding to
        edges of a polygon on the map, repsresenting the area of the location.
        <br />
        If you set geolocation tracking mode to <b>Off</b>, the locations are
        not required and employees can log working hours from anywhere.
        <br />
        If you set geolocation tracking mode to <b>Manual</b> or{" "}
        <b>Automatic</b> , you must also create at least one <b>Location</b>.
        Without this, Employees will not be able to log working hours.
        <br />
        <br />
      </Typography>
      <SelectInput
        source="geofenceMode"
        label="Geolocation Tracking Mode"
        choices={[
          { id: "OFF", name: "Off" },
          { id: "MANUAL", name: "Manual" },
          { id: "AUTO", name: "Automatic" },
        ]}
        defaultValue="OFF"
        isRequired
      />
      <ArrayInput source="locations">
        <SimpleFormIterator
          getItemLabel={(index) => `Location #${index + 1}`}
          disableReordering
          disableClear
        >
          <TextInput source="name" label="Location Name" required />
          <TextInput source="address" label="Location Address" required />
          <ArrayInput
            source="edges"
            style={{
              display: "flex",
              flexDirection: "row",
            }}
          >
            <SimpleFormIterator
              getItemLabel={(index) => `Edge #${index + 1}`}
              disableReordering
              disableClear
              inline
            >
              <NumberInput
                source="latitude"
                label="Latitude"
                step={0.000001}
                required
              />
              <NumberInput
                source="longitude"
                label="Longitude"
                step={0.000001}
                required
              />
            </SimpleFormIterator>
          </ArrayInput>
        </SimpleFormIterator>
      </ArrayInput>
    </SimpleForm>
  </Edit>
);

export const UnitShow = () => (
  <Show>
    <SimpleShowLayout>
      <TextField source="id" />
      <ReferenceField source="companyId" reference="companies" />
      <TextField source="name" />
      <TextField source="type" />
      <DateField source="createdAt" />
      <DateField source="updatedAt" />

      <ArrayField source="daySchedules" label="Day Schedules">
        <Datagrid bulkActionButtons={false} rowClick="">
          <FunctionField
            source="weekDayIndex"
            label="Day"
            render={(record) =>
              [
                "Sunday",
                "Monday",
                "Tuesday",
                "Wednesday",
                "Thursday",
                "Friday",
                "Saturday",
              ][record.weekDayIndex]
            }
          />
          <TextField source="startTime" label="Start time" />
          <TextField source="endTime" label="End time" />
          <TextField source="maxTime" label="Max time" />
          <TextField source="maxBreak" label="Break time" />
          <FunctionField
            source="isNightShift"
            label="Night Shift"
            render={(record) => (record.isNightShift ? "Yes" : "No")}
          />
        </Datagrid>
      </ArrayField>

      <ArrayField source="locations" label="Locations">
        <Datagrid bulkActionButtons={false} rowClick="">
          <TextField source="name" label="Location name" />
          <TextField source="address" label="Location address" />
          <ArrayField source="edges" label="Edges">
            <Datagrid bulkActionButtons={false} rowClick="">
              <TextField source="latitude" label="Latitude" />
              <TextField source="longitude" label="Longitude" />
            </Datagrid>
          </ArrayField>
        </Datagrid>
      </ArrayField>

      <ReferenceManyField
        reference="employee-profiles"
        target="unitId"
        label="Employees"
      >
        <Datagrid bulkActionButtons={false}>
          <TextField source="positionTitle" label="Position name" />
          <ReferenceField source="unitId" reference="units" />
          <TextField source="status" />
          <TextField source="workId" label="Work ID" />
          <TextField source="workEmail" label="Work e-mail" />
          <TextField source="workPhoneNumber" label="Work phone number" />
          <DateField source="createdAt" />
        </Datagrid>
      </ReferenceManyField>
    </SimpleShowLayout>
  </Show>
);
