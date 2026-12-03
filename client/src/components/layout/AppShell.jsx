import { useEffect, useState } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { AlertCircle } from "lucide-react";
import { WorkspaceProvider } from "../../features/directory/WorkspaceContext";
import { useWorkspace } from "../../features/directory/workspaceCtx";
import { Button } from "../ui";
import Sidebar from "./Sidebar";
import Topbar from "./Topbar";
import styles from "./AppShell.module.css";

function Shell() {
  const [collapsed, setCollapsed] = useState(() => {
    try { const v = localStorage.getItem("sidebar-collapsed"); return v === null ? window.innerWidth < 900 : v === "1"; } catch { return false; }
  });
  const { error, reload } = useWorkspace();
  const { pathname } = useLocation();
  useEffect(() => { document.getElementById("main")?.scrollTo?.(0, 0); }, [pathname]);
  const toggle = () => setCollapsed((c) => { try { localStorage.setItem("sidebar-collapsed", c ? "0" : "1"); } catch { /* ignore */ } return !c; });

  return (
    <div className={styles.shell}>
      <a href="#main" className="skip-link">Skip to content</a>
      <Sidebar collapsed={collapsed} />
      <div className={styles.column}>
        <Topbar collapsed={collapsed} onToggle={toggle} />
        <main id="main" className={styles.main} tabIndex={-1}>
          {error && (
            <div role="alert" className={styles.alert}><AlertCircle size={16} aria-hidden="true" /> {error} <Button size="sm" onClick={reload}>Retry</Button></div>
          )}
          <div key={pathname} className="page-enter"><Outlet /></div>
        </main>
      </div>
    </div>
  );
}

export default function AppShell() {
  return <WorkspaceProvider><Shell /></WorkspaceProvider>;
}
