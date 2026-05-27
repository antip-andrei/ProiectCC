import { jwtDecode } from "jwt-decode";

export function setToken(token) {
  localStorage.setItem("token", token);

  const decoded = jwtDecode(token);

  const userId = decoded.user_id || decoded.id_user || decoded.sub;

  localStorage.setItem("user_id", userId);
}

export function getToken() {
  return localStorage.getItem("token");
}

export function getUserId() {
  return Number(localStorage.getItem("user_id"));
}

export function isLoggedIn() {
  return !!localStorage.getItem("token");
}

export function logout() {
  localStorage.removeItem("token");
  localStorage.removeItem("user_id");
}