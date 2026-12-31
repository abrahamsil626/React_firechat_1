import { useAuthActions } from "@/hooks/use-auth-actions";
import { Button } from "./ui/button"
import { CardFooter } from "./ui/card"
import { toast } from "@/components/ui/toast"
import { Link } from "react-router";
import { Mail } from "lucide-react";

interface Props {
    type: "login" | "register";
    loading: boolean;
}


const CardFooterAuth = ({type, loading}: Props) => {

    const isLogin = type === "login";

    const {loginWithGoogle} = useAuthActions();

    const handleLoginWithGoogle = async () => {
        const result = await loginWithGoogle();
        if (result.success) {
        console.log("Login successful");
        toast.add({ title: `Login success` })
        } else {
        console.error("Login failed:", result.error);
        toast.add({ title: `Login failed: ${result.error}` })
        }
    };


  return (
    <CardFooter className="flex flex-col items-center gap-4">
        <Button
          variant="outline"
          className="w-full"
          onClick={handleLoginWithGoogle}
          disabled={loading}
        >
          <Mail aria-hidden="true" />
          {isLogin ? "Continuar con Google" : "Registrarme con Google"}
        </Button>

        <p className="text-center text-sm text-muted-foreground">
          {isLogin ? "¿No tienes cuenta? " : "¿Ya tienes cuenta? "}
          <Link to={isLogin ? "/auth/register" : "/auth/login"}>
            <Button
              variant="link"
              className="p-0 h-auto font-normal"
            >
              {isLogin ? "Crear cuenta" : "Iniciar sesión"}
            </Button>
          </Link>
        </p>

      </CardFooter>
  )
}

export default CardFooterAuth
