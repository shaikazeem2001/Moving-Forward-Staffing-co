import { NavLink } from "react-router-dom";
import { Briefcase } from "lucide-react";
import { navFor } from "../../lib/permissions";
import { dotColor } from "../../lib/format";
import { useWorkspace } from "../../features/directory/workspaceCtx";
import { Tooltip } from "../ui";
import Logo from "../brand/Logo";
import { APP_NAME } from "../../lib/brand";
import Folder from "./Folder";
import styles from "./Sidebar.module.css";

const link = ({ isActive }) => `${styles.link} ${isActive ? styles.active : ""}`;

export default function Sidebar({ collapsed }) {
  const { me, clients, userById } = useWorkspace();
  const items = navFor(me.role);

  // Teams -> Clients: group each client under the manager of whoever it is assigned to.
  const teams = {};
  for (const c of clients) {
    const assignee = userById.get(c.assignedTo);
    const team = assignee ? (assignee.role === "manager" ? assignee.username : userById.get(assignee.managerId)?.username) : null;
    (teams[team || "Unassigned"] ||= []).push(c);
  }
  const teamNames = Object.keys(teams).sort((a, b) => (a === "Unassigned") - (b === "Unassigned") || a.localeCompare(b));

  const renderLink = (item) => {
    const Icon = item.icon;
    const node = (
      <NavLink to={item.to} className={link} aria-label={collapsed ? item.label : undefined}>
        <Icon size={16} aria-hidden="true" />{!collapsed && <span>{item.label}</span>}
      </NavLink>
    );
    // Tooltip's asChild would merge a *function* className into garbage, so the link sits inside a plain wrapper span.
    return collapsed ? <Tooltip key={item.id} content={item.label} side="right"><span className={styles.tipWrap}>{node}</span></Tooltip> : <div key={item.id}>{node}</div>;
  };

  const main = items.filter((i) => !i.section);
  const manage = items.filter((i) => i.section);

  return (
    <aside className={`${styles.sidebar} ${collapsed ? styles.collapsed : ""}`} aria-label="Sidebar">
      <div className={styles.brand}><Logo size={58} decorative />{!collapsed && <span>{APP_NAME}</span>}</div>
      <nav aria-label="Main" className={styles.nav}>
        {main.map((item) => (
          item.folder && !collapsed ? (
            <Folder key={item.id} id="clients" defaultOpen to={
              <NavLink to={item.to} end className={link}><Briefcase size={16} aria-hidden="true" /><span>{item.label}</span></NavLink>
            }>
              {clients.length === 0 && <p className={styles.hint}>No clients yet</p>}
              {teamNames.map((t) => (
                <Folder key={t} id={`team-${t}`} label={t} level={0}>
                  {teams[t].map((c) => (
                    <NavLink key={c._id} to={`/clients/${c._id}`} className={link}>
                      <span className={styles.dot} style={{ background: dotColor(c.color) }} aria-hidden="true" />
                      <span className={styles.clientName}>{c.name}</span>
                    </NavLink>
                  ))}
                </Folder>
              ))}
            </Folder>
          ) : renderLink(item)
        ))}
        {manage.length > 0 && (
          <>
            {!collapsed && <p className={styles.section}>Manage</p>}
            {manage.map(renderLink)}
          </>
        )}
      </nav>
    </aside>
  );
}
