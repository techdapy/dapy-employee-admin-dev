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
      <TextField source="name" />
      <TextField source="address" />
      <TextField source="identificationNumber" />
      <DateField source="createdAt" />
      <EditButton />
    </Datagrid>
  </List>
);

export const CompanyShow = () => (
  <Show>
    <SimpleShowLayout>
      <TextField source="name" />
      <TextField source="address" />
      <TextField source="identificationNumber" />
      <TextField source="id" label="Database ID" />
      <DateField source="createdAt" />
      <DateField source="updatedAt" />
      <ReferenceManyField reference="units" target="companyId" label="Units">
        <Datagrid bulkActionButtons={false}>
          <TextField source="name" />
          <TextField source="id" label="Database ID" />
        </Datagrid>
      </ReferenceManyField>
    </SimpleShowLayout>
  </Show>
);

export const CompanyEdit = () => (
  <Edit mutationMode="pessimistic" redirect="list">
    <SimpleForm>
      <TextInput source="name" required />
      <TextInput
        source="address"
        validate={validateAddress}
        multiline
        maxRows={3}
        parse={checkForLinesLimit}
        required
      />
      <TextInput source="identificationNumber" required />
      <TextInput disabled source="id" label="Database ID" />
      <DateInput disabled source="createdAt" />
    </SimpleForm>
  </Edit>
);

export const CompanyCreate = () => (
  <Create redirect="list">
    <SimpleForm>
      <TextInput source="name" required />
      <TextInput
        source="address"
        validate={validateAddress}
        multiline
        maxRows={3}
        parse={checkForLinesLimit}
        required
      />
      <TextInput source="identificationNumber" required />
    </SimpleForm>
  </Create>
);
