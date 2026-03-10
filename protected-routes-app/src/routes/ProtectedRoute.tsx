import { Navigate, Outlet } from "react-router-dom";

type Props = {
  isLoggedIn: boolean;
};

export default function ProtectedRoute({ isLoggedIn }: Props) {

  if (!isLoggedIn) {
    return <Navigate to="/login" replace />;
  }

  return <Outlet />;
}