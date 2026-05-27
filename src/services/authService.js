import { api } from "../api";

import { setToken } from "../auth";

export async function login(username, password) {
  const data = await api("/login", {
    method: "POST",
    body: JSON.stringify({ username, password }),
  });

  setToken(data.access_token);
  return data;
}

export function register(payload) {
  return api("/register", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}