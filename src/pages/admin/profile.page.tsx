import FormProfile from "@/components/profile/form-profile";
import { useUser } from "reactfire";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { UserRound } from "lucide-react";

const ProfilePage = () => {
  const { data: user } = useUser();

  if (!user) {
    return <div className="text-sm text-muted-foreground">Cargando tu perfil…</div>;
  }

  return (
    <div className="mx-auto max-w-3xl space-y-7">
      <header className="space-y-2"><p className="text-sm font-medium text-primary">Tu cuenta</p><h1 className="text-3xl font-semibold tracking-tight">Perfil</h1><p className="text-muted-foreground">Administra la información que ven tus contactos.</p></header>
      <Card><CardHeader><div className="flex items-center gap-4"><span className="flex size-14 shrink-0 items-center justify-center rounded-full bg-secondary text-secondary-foreground"><UserRound aria-hidden="true" className="size-7" /></span><div className="min-w-0"><CardTitle className="truncate">{user.displayName || "Tu perfil"}</CardTitle><CardDescription className="truncate">{user.email}</CardDescription></div></div></CardHeader><CardContent><FormProfile user={user} /></CardContent></Card>
    </div>
  );
};
export default ProfilePage;
