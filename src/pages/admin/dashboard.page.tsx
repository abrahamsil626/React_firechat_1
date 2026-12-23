import { useAuth, useUser } from "reactfire";

const Dashboard = () => {

  const auth = useAuth();
  const { data: user } = useUser();

  const handleSignOut = async () => {
    try {
      await auth.signOut();
    } catch (error) {
      console.log("Error signing out:", error);
    }
  };

  return (
    <div>
      <h1>Dashboard Page</h1>
      <button onClick={handleSignOut}>Sign out</button>

      {user ? (
        <div>
          <h2>Welcome, {user.displayName || "User"}!</h2>
          <p>Email: {user.email}</p>
        </div>
      ) : (
        <p>No user is signed in.</p>
      )}
    </div>
  );
}

export default Dashboard
