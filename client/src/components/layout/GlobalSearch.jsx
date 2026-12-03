import { useEffect, useId, useMemo, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Search, Briefcase, CheckSquare, User } from "lucide-react";
import { Input } from "../ui";
import { useWorkspace } from "../../features/directory/workspaceCtx";
import styles from "./GlobalSearch.module.css";

// Combobox: type to search clients, tasks and people; arrows move, Enter opens, Esc closes. "/" focuses it.
export default function GlobalSearch() {
  const { me, clients, tasks, users } = useWorkspace();
  const navigate = useNavigate();
  const [q, setQ] = useState("");
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const inputRef = useRef(null);
  const listId = useId();

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "/" && !/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)) { e.preventDefault(); inputRef.current?.focus(); }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  const results = useMemo(() => {
    const t = q.trim().toLowerCase();
    if (!t) return [];
    const has = (s) => s?.toLowerCase().includes(t);
    return [
      ...clients.filter((c) => has(c.name)).slice(0, 5).map((c) => ({ id: c._id, kind: "Client", icon: Briefcase, label: c.name, to: `/clients/${c._id}` })),
      ...tasks.filter((x) => has(x.title)).slice(0, 5).map((x) => ({ id: x._id, kind: "Task", icon: CheckSquare, label: x.title, to: `/clients/${x.clientId}?tab=tasks` })),
      ...(me.role === "employee" ? [] : users.filter((u) => has(u.username) || has(u.email)).slice(0, 5)
        .map((u) => ({ id: u._id, kind: "Person", icon: User, label: `${u.username} (${u.email})`, to: me.role === "owner" ? `/people/${u._id}` : "/people" }))),
    ];
  }, [q, clients, tasks, users, me.role]);

  const go = (r) => { setOpen(false); setQ(""); navigate(r.to); };
  const onKeyDown = (e) => {
    if (e.key === "ArrowDown") { e.preventDefault(); setOpen(true); setActive((a) => Math.min(a + 1, results.length - 1)); }
    else if (e.key === "ArrowUp") { e.preventDefault(); setActive((a) => Math.max(a - 1, 0)); }
    else if (e.key === "Enter" && open && results[active]) { e.preventDefault(); go(results[active]); }
    else if (e.key === "Escape") { setOpen(false); }
  };

  const showList = open && q.trim().length > 0;
  return (
    <div className={styles.wrap} onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false); }}>
      <Input
        ref={inputRef} className={styles.pill} icon={Search} aria-label="Search clients, tasks and people" placeholder="Search…  ( / )"
        role="combobox" aria-expanded={showList} aria-controls={listId} aria-autocomplete="list" autoComplete="off"
        aria-activedescendant={showList && results[active] ? `${listId}-${active}` : undefined}
        value={q} onChange={(e) => { setQ(e.target.value); setOpen(true); setActive(0); }} onFocus={() => setOpen(true)} onKeyDown={onKeyDown}
      />
      {showList && (
        <ul id={listId} role="listbox" aria-label="Search results" className={styles.list}>
          {results.length === 0 && <li className={styles.none} role="option" aria-selected="false" aria-disabled="true">No results for “{q}”</li>}
          {results.map((r, i) => {
            const Icon = r.icon;
            return (
              <li key={r.kind + r.id} id={`${listId}-${i}`} role="option" aria-selected={i === active} className={`${styles.item} ${i === active ? styles.activeItem : ""}`}
                onMouseDown={(e) => e.preventDefault()} onClick={() => go(r)} onMouseEnter={() => setActive(i)}>
                <Icon size={14} aria-hidden="true" /><span className={styles.label}>{r.label}</span><span className={styles.kind}>{r.kind}</span>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
