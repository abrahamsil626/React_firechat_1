import { GoogleAuthProvider, signInWithPopup } from "firebase/auth";
import { useAuth } from "reactfire"

const Register = () => {

  const auth = useAuth();

  const handleGoogleSignIn = async () => {
    const provider = new GoogleAuthProvider();
    try {
      await signInWithPopup(auth, provider);
    } catch (error) {
      console.log("Error signing in with Google:", error);
    }
  };


  return (
    <div>
      <h1>Register</h1>
      <button onClick={handleGoogleSignIn}>Sign in with Google</button>
    </div>
  )
}

export default Register
