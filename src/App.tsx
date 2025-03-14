import { Admin, Resource } from "react-admin";
import { authProvider } from "./firebase-auth";

export const App = () =>
  <Admin
    authProvider={authProvider}>
    <Resource name="posts" />
  </Admin>;
