import { lazy, Suspense } from "react";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { AuthProvider, useAuth } from "./context/AuthContext";
import { ROUTE_ROLES } from "./lib/permissions";
import AppShell from "./components/layout/AppShell";
import EmptyState from "./components/data/EmptyState";
import LoginPage from "./pages/LoginPage";
import DashboardPage from "./pages/DashboardPage";
import TasksPage from "./pages/TasksPage";
import ClientsPage from "./pages/ClientsPage";
import ClientPage from "./pages/ClientPage";
import PeoplePage from "./pages/PeoplePage";
import PersonPage from "./pages/PersonPage";
import AuditPage from "./pages/AuditPage";

// Dev-only component preview; not included in production builds.
const ComponentsPreview = import.meta.env.DEV ? lazy(() => import("./pages/dev/ComponentsPreview")) : null;

function PublicRoute({ children }) {
  const { isLoggedIn } = useAuth();
  return isLoggedIn ? <Navigate to="/dashboard" replace /> : children;
}
function PrivateRoute({ children }) {
  const { isLoggedIn } = useAuth();
  return isLoggedIn ? children : <Navigate to="/login" replace />;
}
// UI-level guard only: the backend rejects forbidden requests regardless.
function RoleRoute({ prefix, children }) {
  const { user } = useAuth();
  return ROUTE_ROLES[prefix].includes(user.role) ? children : <Navigate to="/dashboard" replace />;
}

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Navigate to="/dashboard" replace />} />
          <Route path="/login" element={<PublicRoute><LoginPage /></PublicRoute>} />
          {import.meta.env.DEV && <Route path="/dev/components" element={<Suspense fallback={null}><ComponentsPreview /></Suspense>} />}
          <Route element={<PrivateRoute><AppShell /></PrivateRoute>}>
            <Route path="/dashboard" element={<DashboardPage />} />
            <Route path="/tasks" element={<TasksPage />} />
            <Route path="/clients" element={<ClientsPage />} />
            <Route path="/clients/:id" element={<ClientPage />} />
            <Route path="/people" element={<RoleRoute prefix="/people"><PeoplePage /></RoleRoute>} />
            <Route path="/people/:id" element={<RoleRoute prefix="/people"><PersonPage /></RoleRoute>} />
            <Route path="/audit" element={<RoleRoute prefix="/audit"><AuditPage /></RoleRoute>} />
            <Route path="*" element={<EmptyState title="Page not found" description="That page doesn't exist." />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}
