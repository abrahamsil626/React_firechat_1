import Navbar from "@/components/navbar";
import { Suspense } from "react";
import { Navigate, Outlet } from "react-router"
import { useSigninCheck, useUser } from "reactfire";

const AdminLayout = () => {

  const { status, data: signInCheckResult, hasEmitted } = useSigninCheck();

  // Mostrar loading mientras verificamos el estado de autenticación
  if (status === "loading" || !hasEmitted) {
    return <div className="grid min-h-screen place-items-center bg-background px-4 text-sm text-muted-foreground">Comprobando tu sesión…</div>;
  }

  // Redirigir a login si no está autenticado
  if (status === "success" && !signInCheckResult.signedIn) {
    return (
      <Navigate to="/auth/login" replace />
    );
  }

  return (
    <Suspense fallback={<div className="grid min-h-screen place-items-center bg-background px-4 text-sm text-muted-foreground">Cargando tu espacio…</div>}>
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
      <main className="mx-auto w-full max-w-7xl px-4 py-5 sm:px-6 sm:py-8 lg:px-8">
        <Outlet />
      </main>
    </div>
  );
};
