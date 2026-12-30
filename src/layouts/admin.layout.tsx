import Navbar from "@/components/navbar";
import { Suspense } from "react";
import { Navigate, Outlet } from "react-router"
import { useSigninCheck, useUser } from "reactfire";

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
    <Suspense fallback={<div>Loading User...</div>}>
      <AuthenticatedLayout />
    </Suspense>
  );
}

export default AdminLayout



const AuthenticatedLayout = () => {
  useUser({
    suspense: true, // Habilita el modo suspense para obtener el usuario
  });

  return (
    <div>
      <Navbar />
      <div className="container mx-auto p-4">
        <Outlet />
      </div>
    </div>
  );
};