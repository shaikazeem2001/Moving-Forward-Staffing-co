import axios from "axios";

/**
 * Axios instance for authenticated API calls.
 *
 * - Adds the access token to every request.
 * - On a 401, refreshes the access token ONCE (the backend rotates the refresh
 *   token on every use, so concurrent refreshes would invalidate each other),
 *   then replays the queued requests. If refresh fails, the user is logged out.
 */
const http = axios.create({ baseURL: "/api" });

// AuthContext registers these so React state stays in sync with localStorage.
let handlers = { onTokens: () => {}, onLogout: () => {} };
export function registerAuthHandlers(h) {
  handlers = h;
}

http.interceptors.request.use((config) => {
  const token = localStorage.getItem("accessToken");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

let refreshPromise = null;

function refreshTokens() {
  if (!refreshPromise) {
    const refreshToken = localStorage.getItem("refreshToken");
    // Plain axios: must not go through this instance's interceptors.
    refreshPromise = axios
      .post("/api/users/refresh", { refreshToken })
      .then(({ data }) => {
        localStorage.setItem("accessToken", data.accessToken);
        localStorage.setItem("refreshToken", data.refreshToken);
        handlers.onTokens(data.accessToken, data.refreshToken);
        return data.accessToken;
      })
      .finally(() => {
        refreshPromise = null;
      });
  }
  return refreshPromise;
}

http.interceptors.response.use(
  (res) => res,
  async (error) => {
    const original = error.config;
    // Deactivated while logged in: end the session and tell the user why.
    if (error.response?.status === 403 && error.response?.data?.code === "ACCOUNT_INACTIVE") {
      try { sessionStorage.setItem("auth-notice", "Your account has been deactivated. Contact an administrator."); } catch { /* ignore */ }
      handlers.onLogout();
      return Promise.reject(error);
    }
    if (error.response?.status !== 401 || !original || original._retried) {
      return Promise.reject(error);
    }
    if (!localStorage.getItem("refreshToken")) {
      handlers.onLogout();
      return Promise.reject(error);
    }
    original._retried = true;
    try {
      const accessToken = await refreshTokens();
      original.headers.Authorization = `Bearer ${accessToken}`;
      // Logout carries a refresh token in its body, and refreshing just rotated it: send the new one so the session is really revoked.
      if (original.url?.endsWith("/users/logout")) original.data = JSON.stringify({ refreshToken: localStorage.getItem("refreshToken") });
      return http(original);
    } catch {
      handlers.onLogout();
      return Promise.reject(error);
    }
  }
);

/** Human-readable message from an axios error (our API always sends {message}). */
export function errorMessage(error, fallback = "Something went wrong") {
  if (error?.response?.data?.message) return error.response.data.message;
  if (error?.code === "ERR_NETWORK") return "Cannot reach the server";
  return fallback;
}

export default http;
