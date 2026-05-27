import { api } from "../api";

import { getToken } from "../auth";

export function isReserved(postId) {
  return api(`/post/${postId}/reserved`, {
    method: "POST",
    body: JSON.stringify({
      token: getToken(),
    }),
  });
}

export function reservePost(postId) {
  return api(`/post/${postId}/reserve`, {
    method: "POST",
    body: JSON.stringify({
      token: getToken(),
    }),
  });
}

export function unreservePost(postId) {
  return api(`/post/${postId}/unreserve`, {
    method: "DELETE",
    body: JSON.stringify({
      token: getToken(),
    }),
  });
}