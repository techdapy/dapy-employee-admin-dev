import { Admin, Resource } from "react-admin";
import { authProvider } from "./auth-provider";
import { dataProvider } from "./data-provider";
import {
  CompanyCreate,
  CompanyEdit,
  CompanyList,
  CompanyShow,
} from "./resources/companies";
import BusinessIcon from "@mui/icons-material/Business";
import GroupIcon from "@mui/icons-material/Group";
import MoneyIcon from "@mui/icons-material/Money";
import PersonPinCircleOutlined from "@mui/icons-material/PersonPinCircleOutlined";
import { UnitCreate, UnitList, UnitShow, UnitEdit } from "./resources/units";
import {
  EmployeeProfileCreate,
  EmployeeProfileEdit,
  EmployeeProfileList,
  EmployeeProfileShow,
} from "./resources/employee-profiles";
import Dashboard from "./resources/dashboard";
import {SalaryList} from "./resources/salaries";
import { AdminTheme } from './admin-theme'

export const App = () => (
  <Admin 
    dataProvider={dataProvider} 
    authProvider={authProvider} 
    dashboard={Dashboard}
    theme={AdminTheme}>
    <Resource
      icon={BusinessIcon}
      name="companies"
      create={CompanyCreate}
      list={CompanyList}
      edit={CompanyEdit}
      show={CompanyShow}
    />
    <Resource
      icon={GroupIcon}
      name="units"
      create={UnitCreate}
      list={UnitList}
      edit={UnitEdit}
      show={UnitShow}
    />
    <Resource
      name="employee-profiles"
      options={{ label: "Employees" }}
      icon={PersonPinCircleOutlined}
      list={EmployeeProfileList}
      edit={EmployeeProfileEdit}
      show={EmployeeProfileShow}
      create={EmployeeProfileCreate}
    />
    <Resource
      name="salaries"
      list={SalaryList}
      icon={MoneyIcon}
    />
  </Admin>
);
