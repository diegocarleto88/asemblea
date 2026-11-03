import { Navigate, Outlet } from "react-router-dom";
import { useAdmin } from "../../admin/auth";

export function AdminGuard() {
  const { authed } = useAdmin();
  if (!authed) return <Navigate to="/admin/entrar" replace />;
  return <Outlet />;
}
