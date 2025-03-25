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
} from "react-admin";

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

export const UnitCreate = () => (
  <Create redirect="list">
    <SimpleForm>
      <ReferenceInput source="companyId" reference="companies">
        <SelectInput optionText="name" optionValue="id" />
      </ReferenceInput>
      <TextInput source="name" />
      <SelectInput
        source="type"
        choices={[
          { id: "personal", name: "Personal" },
          { id: "company", name: "Company" },
        ]}
      />
    </SimpleForm>
  </Create>
);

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

// export const UnitEdit = () => (
//   <Edit>
//     <SimpleForm>
//       <TextInput disabled source="id" />
//       <ReferenceInput source="companyId" reference="companies">
//         <SelectInput disabled optionText="name" optionValue="id" />
//       </ReferenceInput>
//       <TextInput source="name" />
//       <SelectInput
//         disabled
//         source="type"
//         choices={[
//           { id: "personal", name: "Personal" },
//           { id: "company", name: "Company" },
//         ]}
//       />
//     </SimpleForm>
//   </Edit>
// );

export const UnitShow = () => (
  <Show>
    <SimpleShowLayout>
      <TextField source="id" />
      <ReferenceField source="companyId" reference="companies" />
      <TextField source="name" />
      <TextField source="type" />
      <DateField source="createdAt" />
      <DateField source="updatedAt" />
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
