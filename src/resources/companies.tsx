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

export const CompanyList = () => (
  <List>
    <Datagrid sort={{ field: "createdAt", order: "DESC" }}>
      <TextField source="name" />
      <TextField source="identificationNumber" />
      <TextField source="id" label="Database ID" />
      <DateField source="createdAt" />
      <EditButton />
    </Datagrid>
  </List>
);

export const CompanyShow = () => (
  <Show>
    <SimpleShowLayout>
      <TextField source="name" />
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
      <TextInput source="name" />
      <TextInput source="identificationNumber" />
      <TextInput disabled source="id" label="Database ID" />
      <DateInput disabled source="createdAt" />
    </SimpleForm>
  </Edit>
);

export const CompanyCreate = () => (
  <Create redirect="list">
    <SimpleForm>
      <TextInput source="name" />
      <TextInput source="identificationNumber" />
    </SimpleForm>
  </Create>
);
