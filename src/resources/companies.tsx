import { Typography } from "@mui/material";
import {
  List,
  Datagrid,
  TextField,
  DateField,
  EditButton,
  Edit,
  Create,
  SimpleForm,
  TextInput,
  DateInput,
  Show,
  SimpleShowLayout,
  ReferenceManyField,
  FunctionField,
  BooleanField,
  BooleanInput,
  NumberField,
  NumberInput,
} from "react-admin";

function validateAddress(value: string) {
  if (!value || value.trim() === "") {
    return "Address cannot be empty";
  }
  const split = value.split("\n");
  if (split.length > 3) {
    return "Address must not exceed 3 lines";
  }
  if (split.some((line) => line.length > 60)) {
    return "Each line of the address must not exceed 60 characters. Please split it into up to 3 lines.";
  }
  return undefined;
}

function checkForLinesLimit(value: string) {
  const lastChar = value.slice(-1);
  const split = value.split("\n");
  if (lastChar === "\n" && split.length > 3) {
    value = value.slice(0, -1);
  }
  return value;
}

export const CompanyList = () => (
  <List>
    <Datagrid sort={{ field: "createdAt", order: "DESC" }}>
      <TextField source="name" label="Company Name" />
      <TextField source="addressFirstLine" label="Address First Line" />
      <TextField source="addressSecondLine" label="Address Second Line" />
      <TextField source="taxIdentificationNumber" label="Tax ID" />
      <BooleanField
        source="isGlobalEmployeeBenefitActive"
        label="Global Employee Benefit"
      />
      <NumberField
        source="globalEmployeeBenefitRate"
        label="Global Employee Benefit Rate (₦)"
      />
      <DateField source="createdAt" locales="en-NG" />
      <EditButton />
    </Datagrid>
  </List>
);

export const CompanyShow = () => (
  <Show>
    <SimpleShowLayout>
      <div style={{ display: "flex", gap: 32 }}>
        <SimpleShowLayout>
          <TextField source="name" label="Company Name" />
          <TextField source="addressFirstLine" label="Address First Line" />
          <TextField source="addressSecondLine" label="Address Second Line" />
          <TextField source="taxIdentificationNumber" label="Tax ID" />
          <FunctionField
            source="billingDepartmentName"
            label="Billing Department Name"
            render={(record) => record.billingDepartmentName || "-"}
          />
        </SimpleShowLayout>
        <SimpleShowLayout>
          <BooleanField
            source="isGlobalEmployeeBenefitActive"
            label="Global Employee Benefit"
          />
          <NumberField
            source="globalEmployeeBenefitRate"
            label="Global Employee Benefit Rate (₦)"
          />
        </SimpleShowLayout>
        <SimpleShowLayout>
          <TextField source="id" label="Database ID" />
          <DateField source="createdAt" locales="en-NG" />
          <DateField source="updatedAt" locales="en-NG" />
        </SimpleShowLayout>
        <div style={{ flexGrow: 2 }}></div>
      </div>
      <Typography variant="h6" sx={{ fontWeight: "bold", pt: 2, pl: 1 }}>
        Units
      </Typography>
      <ReferenceManyField reference="units" target="companyId" label={false}>
        <Datagrid bulkActionButtons={false}>
          <TextField source="name" label="Unit name" />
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
          <FunctionField
            source="salaryAccessPercentage"
            label="Salary Access"
            render={(record) => `${record.salaryAccessPercentage}%`}
          />
          <TextField source="geofenceMode" label="Geolocation Tracking Mode" />
        </Datagrid>
      </ReferenceManyField>
    </SimpleShowLayout>
  </Show>
);

export const CompanyEdit = () => (
  <Edit mutationMode="pessimistic" redirect="list">
    <SimpleForm>
      <TextInput source="name" required label="Company name" />
      <TextInput
        source="addressFirstLine"
        validate={validateAddress}
        required
      />
      <TextInput
        source="addressSecondLine"
        validate={validateAddress}
        required
      />
      <TextInput source="taxIdentificationNumber" label="Tax ID" required />
      <TextInput
        source="billingDepartmentName"
        label="Billing Department Name"
      />
      <BooleanInput
        source="isGlobalEmployeeBenefitActive"
        label="Global Employee Benefit"
      />
      <NumberInput
        source="globalEmployeeBenefitRate"
        label="Global Employee Benefit Rate (₦)"
        required
      />
      <TextInput disabled source="id" label="Database ID" />
      <DateInput disabled source="createdAt" />
    </SimpleForm>
  </Edit>
);

export const CompanyCreate = () => (
  <Create redirect="list">
    <SimpleForm>
      <TextInput source="name" required label="Company Name" />
      <TextInput
        source="addressFirstLine"
        validate={validateAddress}
        required
      />
      <TextInput
        source="addressSecondLine"
        validate={validateAddress}
        required
      />
      <TextInput source="taxIdentificationNumber" label="Tax ID" required />
      <TextInput
        source="billingDepartmentName"
        label="Billing Department Name"
      />
      <BooleanInput
        source="isGlobalEmployeeBenefitActive"
        label="Global Employee Benefit"
      />
      <NumberInput
        source="globalEmployeeBenefitRate"
        label="Global Employee Benefit Rate (₦)"
        defaultValue={0}
        required
      />
    </SimpleForm>
  </Create>
);
