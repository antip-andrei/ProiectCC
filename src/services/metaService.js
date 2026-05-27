import { api } from "../api";

export function getCategories() {
  return api("/categories");
}

export function getTags() {
  return api("/tags");
}