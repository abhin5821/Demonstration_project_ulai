import { Navigate } from "react-router-dom";

export default function PublicRoute({ authenticated, children }) {
  return authenticated ? <Navigate to="/products" replace /> : children;
}
