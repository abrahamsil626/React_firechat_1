import { Navigate, Outlet } from "react-router"
import { useSigninCheck } from "reactfire";

const AdminLayout = () => {

  const { status, data: signInCheckResult, hasEmitted } = useSigninCheck();

  // Mostrar loading mientras verificamos el estado de autenticación
  if (status === "loading" || !hasEmitted) {
    return <div>Loading...</div>;
  }

  // Redirigir a login si no está autenticado
  if (status === "success" && !signInCheckResult.signedIn) {
    return (
      <Navigate to="/auth/login" replace />
    );
  }

  return (
    <div>
      <Outlet />
    </div>
  )
}

export default AdminLayout
