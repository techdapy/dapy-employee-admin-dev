import { useEffect, useState } from "react";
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
  useDataProvider,
  NumberInput,
  DateInput,
} from "react-admin";

const getEmployeeProfileFilters = () => {
  const [units, setUnits] = useState<any[]>([]);
  const [selectedCompany, setSelectedCompany] = useState<string | null>(null);
  const [selectedUnit, setSelectedUnit] = useState<string | null>(null);
  const dataProvider = useDataProvider();

  useEffect(() => {
    const fetchUnits = async () => {
      if (selectedCompany) {
        const { data } = await dataProvider.getList("units", {
          filter: { companyId: selectedCompany },
          sort: { field: "name", order: "ASC" },
          pagination: { page: 1, perPage: 100 },
        });
        setUnits(data);
        setSelectedUnit(null); // Reset selected unit
      } else {
        setUnits([]);
        setSelectedUnit(null); // Reset selected unit
      }
    };

    fetchUnits();
  }, [selectedCompany, dataProvider]);

  const handleCompanyChange = (event: any) => {
    setSelectedCompany(event.target?.value);
  };

  const handleUnitChange = (event: any) => {
    setSelectedUnit(event.target?.value);
  };

  return [
    <ReferenceInput
      alwaysOn
      source="companyId"
      reference="companies"
      label="Company"
    >
      <SelectInput
        onChange={handleCompanyChange}
        optionText="name"
        optionValue="id"
        emptyText="All companies"
      />
    </ReferenceInput>,
    <SelectInput
      source="unitId"
      choices={units}
      optionText="name"
      optionValue="id"
      label="Unit"
      emptyText="All units"
      alwaysOn
      value={selectedUnit}
      onChange={handleUnitChange}
    />,
  ];
};

export const EmployeeProfileList = () => (
  <List
    filters={getEmployeeProfileFilters()}
    sort={{ field: "createdAt", order: "DESC" }}
  >
    <Datagrid>
      <TextField source="firstName" label="First name" />
      <TextField source="lastName" label="Last name" />
      <TextField source="positionTitle" label="Position" />
      <ReferenceField source="unitId" reference="units" label="Unit Name" />
      <ReferenceField
        source="unitId"
        reference="units"
        label="Geofence Mode"
        link={false}
      >
        <TextField source="geofenceMode" />
      </ReferenceField>
      <TextField source="status" label="Dapy app status" />
      <TextField source="workId" label="Work ID" />
      <TextField source="workEmail" label="Work e-mail" />
      <TextField source="workPhoneNumber" label="Work phone number" />
      <DateField source="createdAt" locales="en-NG" />
      <EditButton />
    </Datagrid>
  </List>
);

export const EmployeeProfileCreate = () => {
  const [units, setUnits] = useState<any[]>([{ id: "OK", name: "OK" }]);
  const dataProvider = useDataProvider();

  const handleCompanyChange = async (event: any) => {
    const companyId = event.target.value;
    if (companyId) {
      const { data } = await dataProvider.getList("units", {
        filter: { companyId },
        sort: { field: "name", order: "ASC" },
        pagination: { page: 1, perPage: 100 },
      });
      setUnits(data);
    } else {
      setUnits([]);
    }
  };

  const removeCompanyId = (data: any) => {
    const { companyId, ...rest } = data;
    return rest;
  };

  return (
    <Create redirect="list" transform={removeCompanyId}>
      <SimpleForm>
        <ReferenceInput source="companyId" reference="companies">
          <SelectInput
            required
            optionText="name"
            optionValue="id"
            onChange={handleCompanyChange}
          />
        </ReferenceInput>
        <SelectInput
          required
          source="unitId"
          choices={units}
          optionText="name"
          optionValue="id"
        />
        <TextInput required source="firstName" label="First name" />
        <TextInput required source="lastName" label="Last name" />
        <TextInput required source="positionTitle" label="Position name" />
        <TextInput
          required
          source="status"
          defaultValue={"PENDING"}
          style={{ display: "none" }}
        />
        <TextInput source="workId" label="Work ID" />
        <TextInput source="workEmail" label="Work e-mail" />
        <TextInput source="workPhoneNumber" label="Work phone number" />
        <NumberInput
          required
          source="hourlySalary"
          label="Salary hourly rate"
        />
      </SimpleForm>
    </Create>
  );
};

export const EmployeeProfileEdit = () => (
  <Edit mutationMode="pessimistic" redirect="list">
    <SimpleForm>
      <TextInput disabled source="id" />
      <TextInput required source="firstName" label="First name" />
      <TextInput required source="lastName" label="Last name" />
      <TextInput source="positionTitle" label="Position name" />
      <TextInput source="workId" label="Work ID" />
      <TextInput source="workEmail" label="Work e-mail" />
      <TextInput source="workPhoneNumber" label="Work phone number" />
      <NumberInput source="hourlySalary" label="Salary hourly rate" />
      <DateInput disabled source="createdAt" />
      <DateInput disabled source="updatedAt" />
    </SimpleForm>
  </Edit>
);

export const EmployeeProfileShow = () => (
  <Show>
    <SimpleShowLayout>
      <div style={{ display: "flex", gap: 32 }}>
        <SimpleShowLayout>
          <TextField source="firstName" label="First name" />
          <TextField source="lastName" label="Last name" />
          <TextField source="positionTitle" label="Position name" />
          <ReferenceField source="unitId" reference="units" />
        </SimpleShowLayout>
        <SimpleShowLayout>
          <TextField source="status" />
          <TextField source="workId" label="Work ID" />
          <TextField source="workEmail" label="Work e-mail" />
          <TextField source="workPhoneNumber" label="Work phone number" />
          <TextField source="hourlySalary" label="Salary hourly rate" />
        </SimpleShowLayout>
        <SimpleShowLayout>
          <TextField source="dapyEmployeeId" label="Dapy Employee ID" />
          <TextField source="id" label="Database ID" />
          <DateField source="createdAt" showTime />
          <DateField source="updatedAt" showTime label="Last updated at" />
        </SimpleShowLayout>
        <div style={{ flexGrow: 2 }}></div>
      </div>
    </SimpleShowLayout>
  </Show>
);
