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
  DateInput,
  number,
  minValue,
  maxValue,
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

const validateOvertime = [number(), minValue(0), maxValue(360)];

const initializeDaySchedules = () => {
  const days = [];
  for (let i = 1; i <= 7; i++) {
    days.push({
      weekDayIndex: i === 7 ? 0 : i,
      startTime: 0,
      endTime: i === 6 || i === 7 ? 0 : 1440,
      maxTime: i === 6 || i === 7 ? 0 : 1440,
      maxBreak: 0,
      maxOvertime: 0,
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
          <NumberInput
            source="startTime"
            label="Shift start time"
            step={1}
            required
            min={0}
            max={1440}
          />
          <NumberInput
            source="endTime"
            label="Shift end time"
            step={1}
            required
            min={0}
            max={1440}
          />
          <NumberInput
            source="maxTime"
            label="Max shift duration"
            step={1}
            required
            min={0}
            max={1440}
          />
          <NumberInput
            source="maxBreak"
            label="Break duration"
            step={1}
            required
            min={0}
            max={1440}
          />
          <NumberInput
            source="maxOvertime"
            label="Allowed overtime"
            step={1}
            required
            min={0}
            max={360}
            validate={validateOvertime}
          />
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
        <SelectInput
          source="billingPeriod"
          label="Billing Period"
          choices={[
            { id: "MONTHLY", name: "Monthly" },
            { id: "BIWEEKLY", name: "Biweekly" },
            { id: "WEEKLY", name: "Weekly" },
            { id: "DAILY", name: "Daily" },
          ]}
          defaultValue="MONTHLY"
          required
          helperText="The billing period determines how often employees are paid."
        />
        <DateInput
          source="currentBillingPeriodStart"
          label="Billing Period Start Date"
          required
          defaultValue={new Date()}
          helperText="The date when the billing period starts. This is used to calculate the billing cycle."
        />
        <div
          style={{
            display: "flex",
            flexDirection: "row",
            alignItems: "center",
          }}
        >
          <NumberInput
            source="salaryAccessPercentage"
            label="Salary Access Percentage"
            defaultValue={0}
            step={10}
            min={0}
            max={100}
            required
            helperText="The percentage of the salary that employees can access before the end of the billing cycle."
          />
          <Typography
            variant="body2"
            style={{ marginLeft: "10px", minWidth: "100px" }}
          >
            % of salary
          </Typography>
        </div>
        <div
          style={{
            display: "flex",
            flexDirection: "row",
            alignItems: "center",
          }}
        >
          <NumberInput
            source="employeeBenefitPercentage"
            label="Employee Benefit Percentage"
            defaultValue={0}
            step={10}
            min={0}
            max={100}
            required
            helperText="The percentage of Salary Advance fees that will be covered by the Company for all Employees in this Unit."
          />
          <Typography
            variant="body2"
            style={{ marginLeft: "10px", minWidth: "100px" }}
          >
            % of fees
          </Typography>
        </div>
        <br />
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
                  min={-90}
                  max={90}
                />
                <NumberInput
                  source="longitude"
                  label="Longitude"
                  step={0.000001}
                  required
                  min={-180}
                  max={180}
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
      {/* <TextField source="id" /> */}
      <TextField source="name" label="Unit Name" />
      <ReferenceField
        source="companyId"
        reference="companies"
        label="Company Name"
      />
      <TextField source="billingPeriod" />
      <DateField
        source="currentBillingPeriodStart"
        label="Billing period start"
        locales="en-NG"
      />
      <DateField
        source="nextBillingPeriodStart"
        label="Billing period end"
        locales="en-NG"
      />
      <FunctionField
        source="salaryAccessPercentage"
        label="Salary Access"
        render={(record) => `${record.salaryAccessPercentage}%`}
      />
      <FunctionField
        source="employeeBenefitPercentage"
        label="Employee Benefit"
        render={(record) => `${record.employeeBenefitPercentage}%`}
      />
      <TextField source="geofenceMode" label="Geolocation Tracking Mode" />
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
      <SelectInput
        source="billingPeriod"
        label="Billing Period"
        choices={[
          { id: "MONTHLY", name: "Monthly" },
          { id: "BIWEEKLY", name: "Biweekly" },
          { id: "WEEKLY", name: "Weekly" },
          { id: "DAILY", name: "Daily" },
        ]}
        required
        helperText="The billing period determines how often employees are paid."
      />
      <DateInput
        source="currentBillingPeriodStart"
        label="Billing Period Start Date"
        required
        helperText="The date when the billing period starts. This is used to calculate the billing cycle."
      />
      <div
        style={{
          display: "flex",
          flexDirection: "row",
          alignItems: "center",
        }}
      >
        <NumberInput
          source="salaryAccessPercentage"
          label="Salary Access Percentage"
          step={10}
          min={0}
          max={100}
          required
          helperText="The percentage of the salary that employees can access before the end of the billing cycle."
        />
        <Typography
          variant="body2"
          style={{ marginLeft: "10px", minWidth: "100px" }}
        >
          % of salary
        </Typography>
      </div>
      <div
        style={{
          display: "flex",
          flexDirection: "row",
          alignItems: "center",
        }}
      >
        <NumberInput
          source="employeeBenefitPercentage"
          label="Employee Benefit Percentage"
          defaultValue={0}
          step={10}
          min={0}
          max={100}
          required
          helperText="The percentage of Salary Advance fees that will be covered by the Company for all Employees in this Unit."
        />
        <Typography
          variant="body2"
          style={{ marginLeft: "10px", minWidth: "100px" }}
        >
          % of fees
        </Typography>
      </div>
      <br />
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
            min={0}
            max={1440}
          />
          <NumberInput
            source="endTime"
            label="Shift end time"
            step={1}
            required
            min={0}
            max={1440}
          />
          <NumberInput
            source="maxTime"
            label="Max shift duration"
            step={1}
            required
            min={0}
            max={1440}
          />
          <NumberInput
            source="maxBreak"
            label="Break duration"
            step={1}
            required
            min={0}
            max={1440}
          />
          <NumberInput
            source="maxOvertime"
            label="Allowed overtime"
            step={1}
            required
            min={0}
            max={360}
            validate={validateOvertime}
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
                min={-90}
                max={90}
              />
              <NumberInput
                source="longitude"
                label="Longitude"
                step={0.000001}
                required
                min={-180}
                max={180}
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
      {/* <TextField source="name" label="Unit Name" />
      <ReferenceField
        source="companyId"
        reference="companies"
        label="Company Name"
      />
      <TextField source="billingPeriod" />
      <DateField
        source="currentBillingPeriodStart"
        label="Current billing period start date"
        locales="en-NG"
      />
      <DateField
        source="nextBillingPeriodStart"
        label="Current billing period end date"
        locales="en-NG"
      />
      <TextField source="geofenceMode" label="Geolocation Tracking Mode" />
      <FunctionField
        source="salaryAccessPercentage"
        label="Salary Access"
        render={(record) => `${record.salaryAccessPercentage}%`}
      />
      <DateField source="createdAt" locales="en-NG" />
      <DateField source="updatedAt" locales="en-NG" />
      <TextField source="id" label="Database ID" /> */}
      <div
        style={{
          display: "flex",
          gap: 32,
          alignItems: "flex-start",
          alignContent: "flex-start",
          flexWrap: "wrap",
          flexShrink: 0,
        }}
      >
        <SimpleShowLayout>
          <TextField source="name" label="Unit Name" />
          <ReferenceField
            source="companyId"
            reference="companies"
            label="Company Name"
          />
          <TextField source="billingPeriod" />
          <DateField
            source="currentBillingPeriodStart"
            label="Current billing period start date"
            locales="en-NG"
          />
          <DateField
            source="nextBillingPeriodStart"
            label="Current billing period end date"
            locales="en-NG"
          />
        </SimpleShowLayout>
        <SimpleShowLayout>
          <TextField source="geofenceMode" label="Geolocation Tracking Mode" />
          <FunctionField
            source="salaryAccessPercentage"
            label="Salary Access"
            render={(record) => `${record.salaryAccessPercentage}%`}
          />
          <FunctionField
            source="employeeBenefitPercentage"
            label="Employee Benefit Percentage"
            render={(record) => `${record.employeeBenefitPercentage}%`}
          />
          <DateField source="createdAt" locales="en-NG" />
          <DateField source="updatedAt" locales="en-NG" />
          <TextField source="id" label="Database ID" />
        </SimpleShowLayout>
        <div style={{ flexGrow: 2 }}></div>
      </div>
      <br />
      <ArrayField source="daySchedules" label="Day Schedules">
        <Datagrid bulkActionButtons={false} rowClick={false}>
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
          <FunctionField
            source="startTime"
            label="Shift start time"
            render={(record) => {
              if (record.startTime === record.endTime || record.maxTime === 0)
                return "---";
              const totalMinutes = record.startTime;
              const hours24 = Math.floor(totalMinutes / 60);
              const minutes = totalMinutes % 60;
              const hours12 = hours24 % 12 === 0 ? 12 : hours24 % 12;
              const ampm = hours24 < 12 ? "AM" : "PM";
              return `${hours12}:${minutes.toString().padStart(2, "0")} ${ampm}`;
            }}
          />
          <FunctionField
            source="endTime"
            label="Shift end time"
            render={(record) => {
              if (record.startTime === record.endTime || record.maxTime === 0)
                return "---";
              if (record.endTime === 1440) return "11:59 PM";
              const totalMinutes = record.endTime;
              const hours24 = Math.floor(totalMinutes / 60);
              const minutes = totalMinutes % 60;
              const hours12 = hours24 % 12 === 0 ? 12 : hours24 % 12;
              const ampm = hours24 < 12 ? "AM" : "PM";
              return `${hours12}:${minutes.toString().padStart(2, "0")} ${ampm}`;
            }}
          />
          <FunctionField
            source="maxTime"
            label="Max shift duration"
            render={(record) => {
              if (record.startTime === record.endTime || record.maxTime === 0)
                return "---";
              const hours = Math.floor(record.maxTime / 60);
              const minutes = record.maxTime % 60;
              return hours > 0
                ? `${hours} hrs` + (minutes > 0 ? ` ${minutes} min` : "")
                : `${minutes} min`;
            }}
          />
          <FunctionField
            source="maxBreak"
            label="Break time"
            render={(record) => {
              if (record.startTime === record.endTime || record.maxTime === 0)
                return "---";
              const hours = Math.floor(record.maxBreak / 60);
              const minutes = record.maxBreak % 60;
              return hours > 0
                ? `${hours} hrs` + (minutes > 0 ? ` ${minutes} min` : "")
                : `${minutes} min`;
            }}
          />
          <FunctionField
            source="maxOvertime"
            label="Allowed overtime"
            render={(record) => {
              if (record.startTime === record.endTime || record.maxTime === 0)
                return "---";
              const hours = Math.floor(record.maxOvertime / 60);
              const minutes = record.maxOvertime % 60;
              return hours > 0
                ? `${hours} hrs` + (minutes > 0 ? ` ${minutes} min` : "")
                : `${minutes} min`;
            }}
          />
          <FunctionField
            source="isNightShift"
            label="Night Shift"
            render={(record) => {
              if (record.startTime === record.endTime || record.maxTime === 0)
                return "---";
              return record.isNightShift ? "Yes" : "No";
            }}
          />
        </Datagrid>
      </ArrayField>
      <br />
      <ArrayField
        source="locations"
        label="Locations"
        emptyText="No locations assigned"
      >
        <Datagrid
          bulkActionButtons={false}
          rowClick=""
          empty={<p style={{ fontSize: 12 }}>No locations found</p>}
        >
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
      <br />
      <ReferenceManyField
        reference="employee-profiles"
        target="unitId"
        label="Employees"
      >
        <Datagrid
          bulkActionButtons={false}
          empty={<p style={{ fontSize: 12 }}>No employees found</p>}
        >
          <TextField source="firstName" label="First name" />
          <TextField source="lastName" label="Last name" />
          <TextField source="positionTitle" label="Position name" />
          <ReferenceField source="unitId" reference="units" />
          <TextField source="status" />
          <TextField source="workId" label="Work ID" />
          <TextField source="workEmail" label="Work e-mail" />
          <TextField source="workPhoneNumber" label="Work phone number" />
          <DateField source="createdAt" locales="en-NG" />
        </Datagrid>
      </ReferenceManyField>
    </SimpleShowLayout>
  </Show>
);
