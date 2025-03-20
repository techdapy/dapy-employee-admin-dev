import jsonServerProvider from 'ra-data-json-server';
import { fetchUtils } from 'react-admin';
import { authProvider } from './auth-provider';

const httpClient = async (url: string, options = {} as any) => {
  const token = await authProvider.getJWTToken();
  if (!options.headers) {
    options.headers = new Headers({ Accept: 'application/json' });
  }
  options.headers.set('Authorization', `Bearer ${token}`);

  return fetchUtils.fetchJson(url, options);
};

const apiUrl = import.meta.env.VITE_API_URL;
export const dataProvider = jsonServerProvider(apiUrl, httpClient);

