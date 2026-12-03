// Loads everything the shell needs once: people (REAL API), clients and tasks (MOCK), scoped to the viewer's role.
// Scoping here is for display only. A real backend must enforce it.
import { useCallback, useEffect, useMemo, useState } from "react";
import { useAuth } from "../../context/AuthContext";
import { getSelf, listAllUsers, listTeam } from "../users/api/usersApi";
import { errorMessage } from "../../services/http";
import { mockDb } from "../../mocks/db";
import * as clientsApi from "../clients/api/clientsApi";
import * as tasksApi from "../tasks/api/tasksApi";

import { WorkspaceCtx } from "./workspaceCtx";

export function WorkspaceProvider({ children }) {
  const { user: me, refreshUser } = useAuth();
  const [state, setState] = useState({ users: [], clients: [], tasks: [], loading: true, error: null, version: 0 });

  const load = useCallback(async () => {
    setState((s) => ({ ...s, loading: true, error: null }));
    try {
      // One authenticated call for every role: proves the session is still valid (a deactivated
      // account is logged out by the axios layer) and picks up role changes made since login.
      const self = await getSelf(me.id);
      if (self.role !== me.role || self.username !== me.username) {
        refreshUser({ id: self._id, username: self.username, email: self.email, role: self.role });
        return;
      }
      let users;
      if (me.role === "owner") users = await listAllUsers();
      else if (me.role === "manager") users = [{ _id: me.id, username: me.username, email: me.email, role: me.role, status: "active", managerId: null }, ...(await listTeam())];
      else users = [{ _id: me.id, username: me.username, email: me.email, role: me.role, status: "active", managerId: null }];

      if (me.role === "owner") mockDb.seed(users, me.id); // demo data for the owner only
      const [clients, tasks] = await Promise.all([clientsApi.listClients(), tasksApi.listTasks()]);
      setState((s) => ({ users, clients, tasks, loading: false, error: null, version: s.version + 1 }));
    } catch (e) {
      setState((s) => ({ ...s, loading: false, error: errorMessage(e, "Could not load workspace") }));
    }
  }, [me, refreshUser]);

  useEffect(() => { load(); }, [load]);

  const value = useMemo(() => {
    const userById = new Map(state.users.map((u) => [u._id, u]));
    const teamIds = new Set(state.users.filter((u) => u.managerId === me.id).map((u) => u._id));
    const tasks = state.tasks.filter((t) =>
      me.role === "owner" ? true
        : me.role === "manager" ? teamIds.has(t.assignedTo) || t.assignedBy === me.id
          : t.assignedTo === me.id);
    const clientIdsFromTasks = new Set(tasks.map((t) => t.clientId));
    const clients = state.clients.filter((c) =>
      me.role === "owner" ? true
        : me.role === "manager" ? teamIds.has(c.assignedTo) || c.createdBy === me.id || clientIdsFromTasks.has(c._id)
          : c.assignedTo === me.id || clientIdsFromTasks.has(c._id));

    const patchTaskLocal = (id, patch) => setState((s) => ({ ...s, tasks: s.tasks.map((t) => (t._id === id ? { ...t, ...patch } : t)) }));
    return {
      me, loading: state.loading, error: state.error, reload: load, version: state.version,
      users: state.users, userById, tasks, clients,
      employees: state.users.filter((u) => u.role === "employee"),
      managers: state.users.filter((u) => u.role === "manager"),
      async addTask(data) { const t = await tasksApi.createTask(data, me.id); setState((s) => ({ ...s, tasks: [t, ...s.tasks] })); return t; },
      // Optimistic: update the UI first, roll back if the (mock) call fails.
      async editTask(id, patch, note) {
        const prev = state.tasks.find((t) => t._id === id);
        patchTaskLocal(id, patch);
        try { await tasksApi.updateTask(id, patch, me.id, note); }
        catch (e) { patchTaskLocal(id, prev); throw e; }
      },
      async addClient(data) { const c = await clientsApi.createClient(data, me.id); setState((s) => ({ ...s, clients: [c, ...s.clients] })); return c; },
      async editClient(id, patch, note) {
        const c = await clientsApi.updateClient(id, patch, me.id, note);
        setState((s) => ({ ...s, clients: s.clients.map((x) => (x._id === id ? c : x)) }));
      },
      resetDemo() { mockDb.reset(); load(); },
    };
  }, [state, me, load]);

  return <WorkspaceCtx.Provider value={value}>{children}</WorkspaceCtx.Provider>;
}
