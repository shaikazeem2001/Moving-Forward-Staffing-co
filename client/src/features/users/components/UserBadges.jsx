import { Badge } from "../../../components/ui";

const roleVariant = { owner: "accent", manager: "info", employee: "neutral" };
export const RoleBadge = ({ role }) => <Badge variant={roleVariant[role]}>{role}</Badge>;
export const StatusBadge = ({ status }) => <Badge variant={status === "active" ? "success" : "danger"} dot>{status}</Badge>;
