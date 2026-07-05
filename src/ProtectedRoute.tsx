import { Navigate } from "react-router-dom";
import type { ReactNode } from "react";

interface Props {
  children: ReactNode;
}

const ProtectedRoute = ({ children }: Props) => {
  const isLoggedIn = true;

  return isLoggedIn ? children : <Navigate to="/" replace />;
};

export default ProtectedRoute;