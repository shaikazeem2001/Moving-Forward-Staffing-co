// REAL backend calls (all through the axios instance, so tokens refresh automatically).
import http from "../../../services/http";

export const listAllUsers = () => http.get("/users").then((r) => r.data.users);
export const getSelf = (id) => http.get(`/users/${id}`).then((r) => r.data.user);
export const listTeam = () => http.get("/users/team").then((r) => r.data.users);
export const createUser = (body) => http.post("/users", body).then((r) => r.data);
export const setStatus = (id, status) => http.patch(`/users/${id}/status`, { status }).then((r) => r.data);
export const setRole = (id, role) => http.patch(`/users/${id}/role`, { role }).then((r) => r.data);
export const setManager = (id, managerId) => http.patch(`/users/${id}/manager`, { managerId }).then((r) => r.data);
export const listAuditLogs = () => http.get("/audit-logs", { params: { limit: 200 } }).then((r) => r.data.logs);
