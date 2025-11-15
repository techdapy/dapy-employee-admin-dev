import { Admin, Resource, CustomRoutes } from "react-admin";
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
import { SalaryList } from "./resources/employer/salaries";
import { EmployerUnitList } from "./resources/employer/units";
import { EmployeeList } from "./resources/employer/employees";
import { AdminTheme } from './admin-theme';
import { UnitEmployeeList } from "./resources/employer/unit-details";
import { EmployeeTimeTracking } from "./resources/employer/employee-time-tracking.tsx";
import { EmployeeBasicDetails } from "./resources/employer/employee-basic-details.tsx";
import { EmployeeSalary } from "./resources/employer/employee-salary.tsx";
import { EmployeeEmploymentInfo } from "./resources/employer/employee-employment-info.tsx";
import { DirectDeposit } from "./resources/employer/employee-direct-deposit.tsx";
import { Message } from "./resources/employer/employee-message.tsx";
import { Route } from "react-router-dom";

export const App = () => (
  <Admin 
    dataProvider={dataProvider} 
    authProvider={authProvider} 
    dashboard={Dashboard}
    theme={AdminTheme}
  >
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
      options={{ label: "Salary (Employer)" }}
      list={SalaryList}
      icon={MoneyIcon}
    />
    <Resource
      name="employer-units"
      options={{ label: "Units (Employer)" }}
      list={EmployerUnitList}
      icon={GroupIcon}
    />
    <Resource
      name="employees"
      options={{ label: "Employees (Employer)" }}
      list={EmployeeList}
      icon={GroupIcon}
    />
    <CustomRoutes>
      <Route
        path="/employer/unit-details/:slug"
        element={<UnitEmployeeList />}
      />
      <Route
        path="/employer/employee/:id"
        element={<EmployeeTimeTracking />}
      />
      <Route
        path="/employer/employee/basic-details/:id"
        element={<EmployeeBasicDetails />}
      />
      <Route
        path="/employer/employee/salary/:id"
        element={<EmployeeSalary />}
      />
      <Route
        path="/employer/employee/employment-info/:id"
        element={<EmployeeEmploymentInfo />}
      />
      <Route
        path="/employer/employee/direct-deposit/:id"
        element={<DirectDeposit />}
      />
      <Route
        path="/employer/employee/message/:id"
        element={<Message />}
      />
    </CustomRoutes>
  </Admin>
);
