import { api } from "../api";

export function getUser(id) {
  return api(`/user/${id}`);
}

export function getUserPosts(id) {
  return api(`/posts?owner=${id}&page=1&page_size=50`);
}

export function getReservedPosts(id) {
  return api(`/posts?reserved_by=${id}&page=1&page_size=50`);
}