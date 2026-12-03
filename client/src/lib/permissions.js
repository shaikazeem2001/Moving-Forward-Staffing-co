// UI-only permissions map: decides which links/buttons to SHOW.
// The backend enforces the real rules; never rely on this for security.
import { LayoutDashboard, CheckSquare, Briefcase, Users, ScrollText } from "lucide-react";

const ALL = ["owner", "manager", "employee"];

export const NAV_ITEMS = [
  { id: "dashboard", label: "Dashboard", to: "/dashboard", icon: LayoutDashboard, roles: ALL },
  { id: "tasks", label: "Tasks", to: "/tasks", icon: CheckSquare, roles: ALL },
  { id: "clients", label: "Clients", to: "/clients", icon: Briefcase, roles: ALL, folder: true },
  { id: "people", label: "People", to: "/people", icon: Users, roles: ["owner", "manager"], section: "Manage" },
  { id: "audit", label: "Audit log", to: "/audit", icon: ScrollText, roles: ["owner"], section: "Manage" },
];

export const navFor = (role) => NAV_ITEMS.filter((i) => i.roles.includes(role));

// Route guard table (path prefix -> roles)
export const ROUTE_ROLES = { "/people": ["owner", "manager"], "/audit": ["owner"] };

export const can = {
  manageAccounts: (role) => role === "owner",              // activate/deactivate, role, manager
  createEmployee: (role) => role === "owner" || role === "manager",
  createManager: (role) => role === "owner",
  manageClients: (role) => role === "owner" || role === "manager",
  assignTasks: (role) => role === "owner" || role === "manager",
  viewAudit: (role) => role === "owner",
};
