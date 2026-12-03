import http from "./http";

const API_BASE = "/api/users";

export async function loginUser(email, password) {
  let res;
  try {
    res = await fetch(`${API_BASE}/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });
  } catch {
    throw new Error("Cannot reach the server. Check your connection and try again.");
  }
  let data = null;
  try { data = await res.json(); } catch { /* server returned a non-JSON error page */ }
  if (!res.ok) {
    if (data?.code === "ACCOUNT_INACTIVE") throw new Error("Your account has been deactivated. Contact an administrator.");
    if (res.status === 401) throw new Error("Invalid email or password.");
    if (res.status === 400) throw new Error(data?.errors?.[0]?.message || "Check your email and password.");
    throw new Error(res.status >= 500 ? "The server had a problem. Please try again in a moment." : data?.message || "Login failed");
  }
  return data;
}

// Goes through the axios instance: if the access token expired it is refreshed first, so the server-side session is really revoked.
export async function logoutUser(refreshToken) {
  await http.post("/users/logout", { refreshToken });
}
