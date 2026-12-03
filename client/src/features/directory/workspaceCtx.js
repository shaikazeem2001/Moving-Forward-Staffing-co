import { createContext, useContext } from "react";

export const WorkspaceCtx = createContext(null);
export const useWorkspace = () => {
  const v = useContext(WorkspaceCtx);
  if (!v) throw new Error("useWorkspace must be used inside WorkspaceProvider");
  return v;
};
