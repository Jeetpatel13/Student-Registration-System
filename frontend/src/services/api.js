const API_URL = import.meta.env.VITE_API_URL || "http://localhost:3000/api";

// Adds the token to every request and turns error responses into exceptions
export async function apiFetch(path, { method = "GET", body } = {}) {
  const token = localStorage.getItem("token");
  const response = await fetch(`${API_URL}${path}`, {
    method,
    headers: {
      ...(body && { "Content-Type": "application/json" }),
      ...(token && { Authorization: `Bearer ${token}` }),
    },
    body: body && JSON.stringify(body),
  });
  const data = await response.json();

  if (response.status === 401 && token) {
    // Token expired or invalid: sign out
    localStorage.removeItem("token");
    window.location.assign("/signin");
  }
  if (!response.ok) throw new Error(data.message || "Request failed");
  return data;
}
