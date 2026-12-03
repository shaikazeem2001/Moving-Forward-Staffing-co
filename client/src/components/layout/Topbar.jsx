import { useNavigate } from "react-router-dom";
import { PanelLeft, LogOut, RotateCcw } from "lucide-react";
import { Avatar, Badge, Button, DropdownMenu, DropdownItem, DropdownLabel, DropdownSeparator, Tooltip } from "../ui";
import { useAuth } from "../../context/AuthContext";
import { logoutUser } from "../../services/api";
import { useWorkspace } from "../../features/directory/workspaceCtx";
import GlobalSearch from "./GlobalSearch";
import styles from "./Topbar.module.css";

export default function Topbar({ collapsed, onToggle }) {
  const { user, tokens, logout } = useAuth();
  const { resetDemo } = useWorkspace();
  const navigate = useNavigate();

  const handleLogout = async () => {
    try { await logoutUser(tokens?.refreshToken); } catch { /* clear local session even if the server call fails */ }
    logout();
    navigate("/login");
  };

  return (
    <div className={styles.topbar}>
      <Tooltip content={collapsed ? "Expand sidebar" : "Collapse sidebar"}>
        <Button iconOnly variant="ghost" aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"} aria-expanded={!collapsed} onClick={onToggle}>
          <PanelLeft size={16} aria-hidden="true" />
        </Button>
      </Tooltip>
      <GlobalSearch />
      <div className={styles.right}>
        <DropdownMenu trigger={
          <Button variant="ghost" aria-label="Account menu"><Avatar name={user.username} size="sm" /><span className={styles.name}>{user.username}</span></Button>
        }>
          <DropdownLabel>{user.email}</DropdownLabel>
          <div className={styles.roleRow}><Badge variant="accent">{user.role}</Badge></div>
          <DropdownSeparator />
          {user.role === "owner" && <DropdownItem icon={RotateCcw} onSelect={resetDemo}>Reset demo data</DropdownItem>}
          <DropdownItem icon={LogOut} onSelect={handleLogout}>Log out</DropdownItem>
        </DropdownMenu>
      </div>
    </div>
  );
}
