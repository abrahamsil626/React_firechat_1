import { Navigate, Outlet } from "react-router"
import { useSigninCheck } from "reactfire";

const AuthLayout = () => {

  const { status, data: signInCheckResult, hasEmitted } = useSigninCheck();
  
    // Mostrar loading mientras verificamos el estado de autenticación
    if (status === "loading" || !hasEmitted) {
      return <div className="grid min-h-screen place-items-center bg-background px-4 text-sm text-muted-foreground">Comprobando tu sesión…</div>;
    }

    // Redirigir a login si ya está autenticado
    if (status === "success" && signInCheckResult.signedIn) {
      return (
        <Navigate to="/admin" replace />
      );
    }


  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-background px-4 py-10">
      <div aria-hidden="true" className="pointer-events-none absolute -left-24 -top-24 size-72 rounded-full bg-primary/10 blur-3xl" />
      <div aria-hidden="true" className="pointer-events-none absolute -bottom-32 -right-20 size-96 rounded-full bg-secondary blur-3xl" />
      <div className="relative w-full max-w-md">
        <Outlet />
      </div>
    </div>
  );
}

export default AuthLayout
