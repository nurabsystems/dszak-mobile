import axios from 'axios';
import * as SecureStore from 'expo-secure-store';

const API = 'https://dszaak-demo.onrender.com'; // your live backend

export const api = axios.create({ baseURL: API });

export async function getToken() {
  return SecureStore.getItemAsync('auth_token');
}

export async function setToken(t: string) {
  return SecureStore.setItemAsync('auth_token', t);
}