// Turns an audit log row into a readable sentence.
const VERBS = {
  "user.deactivate": "deactivated",
  "user.activate": "reactivated",
  "user.promote": "promoted",
  "user.demote": "demoted",
  "user.assignManager": "changed the manager of",
};
export const actionVerb = (a) => VERBS[a] || a;

export function describeAudit(log) {
  const actor = log.actor?.username || "Someone";
  const target = log.targetName || "a deleted user";
  const suffix = log.action === "user.promote" ? " to manager" : log.action === "user.demote" ? " to employee" : "";
  return `${actor} ${actionVerb(log.action)} ${target}${suffix}`;
}

// Short "before → after" summary of what changed.
export function describeChange(log) {
  const keys = Object.keys(log.after || {});
  return keys.map((k) => `${k}: ${String(log.before?.[k] ?? "none")} → ${String(log.after[k] ?? "none")}`).join(", ");
}
