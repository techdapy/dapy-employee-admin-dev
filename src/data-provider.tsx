import jsonServerProvider from "ra-data-json-server";
import { fetchUtils } from "react-admin";
import { authProvider } from "./auth-provider";

const httpClient = async (url: string, options = {} as any) => {
  const token = await authProvider.getJWTToken();
  if (!options.headers) {
    options.headers = new Headers({ Accept: "application/json" });
  }
  options.headers.set("Authorization", `Bearer ${token}`);

  return fetchUtils.fetchJson(url, options);
};

const apiUrl = import.meta.env.VITE_API_URL;
const baseDataProvider = jsonServerProvider(apiUrl, httpClient);

// Extended data provider with custom methods
export const dataProvider = {
  ...baseDataProvider,

  // Custom method for downloading files
  downloadFile: async (
    resource: string,
    params: { id: string; filename?: string },
  ) => {
    const token = await authProvider.getJWTToken();
    const url = `${apiUrl}/${resource}/${params.id}/pdf`;

    const response = await fetch(url, {
      method: "GET",
      headers: {
        Accept: "application/pdf",
        Authorization: `Bearer ${token}`,
      },
    });

    if (!response.ok) {
      throw new Error(`Failed to download file: ${response.statusText}`);
    }

    const blob = await response.blob();
    return { data: blob, filename: params.filename };
  },
};
