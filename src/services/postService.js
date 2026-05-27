import { api } from "../api";

import { getToken } from "../auth";

export function getPosts(params = {}) {
  const query = new URLSearchParams();

  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null) {
      query.append(key, value);
    }
  });

  return api(`/posts?${query.toString()}`);
}

export function getPost(id) {
  return api(`/post/${id}`);
}

export function createPost(data) {
  return api("/post", {
    method: "POST",
    body: JSON.stringify({
      token: getToken(),
      ...data,
    }),
  });
}

export function deletePost(id) {
  return api(`/post/${id}`, {
    method: "DELETE",
    body: JSON.stringify({
      token: getToken(),
    }),
  });
}

export function updatePost(id, data) {
  return api(`/post/${id}`, {
    method: "PUT",
    body: JSON.stringify({
      token: getToken(),

      new_title: data.title,
      new_description: data.description,
      new_pickup_start_time: data.pickup_start_time,
      new_pickup_end_time: data.pickup_end_time,
      new_quantity: data.quantity,
      new_weight: data.weight,
      new_original_price: data.original_price,
      new_current_price: data.current_price,
      new_id_category: data.id_category,
    }),
  });
}