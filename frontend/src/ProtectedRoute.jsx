import { Navigate } from "react-router-dom";
import { authClient } from "./lib/authClient";

// wraps a page so it only shows when the user is logged in
export default function ProtectedRoute({ children }) {
  // useSession checks session cookie with the server and re-renders when it changes
  const { data: session, isPending } = authClient.useSession();
  // waiting on the server
  if (isPending) {
    return <p>Loading...</p>;
  }
  // no session means not logged in, so send them to the login page
  if (!session) {
    return <Navigate to="/login" replace />;
  }
  // logged in - rendering page
  return children;
}