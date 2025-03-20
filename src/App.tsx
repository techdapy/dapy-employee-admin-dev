import { Admin, Resource } from "react-admin";
import { authProvider } from "./auth-provider";
import { dataProvider } from "./data-provider";
import { CompanyCreate, CompanyEdit, CompanyList } from "./resources/companies";
import BusinessIcon from '@mui/icons-material/Business';

export const App = () =>
  <Admin
    dataProvider={dataProvider}
    authProvider={authProvider}
  // layout={Layout}
  >
    <Resource icon={BusinessIcon} name="companies" create={CompanyCreate} list={CompanyList} edit={CompanyEdit} />
  </Admin>;
