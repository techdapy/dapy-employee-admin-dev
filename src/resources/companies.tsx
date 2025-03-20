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
  DateInput
} from 'react-admin';

export const CompanyList = () => (
  <List>
    <Datagrid>
      <TextField source="id" />
      <TextField source="name" />
      <TextField source="identificationNumber" />
      <DateField source="createdAt" />
      <EditButton />
    </Datagrid>
  </List>
);

export const CompanyEdit = () => (
  <Edit>
    <SimpleForm>
      <TextInput disabled source="id" />
      <TextInput source="name" />
      <TextInput source="identificationNumber" />
      <DateInput disabled source="createdAt" />
    </SimpleForm>
  </Edit>
);

export const CompanyCreate = () => (
  <Create>
    <SimpleForm>
      <TextInput source="name" />
      <TextInput source="identificationNumber" />
    </SimpleForm>
  </Create>
);