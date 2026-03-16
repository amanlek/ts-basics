import { Navigate, Outlet } from "react-router-dom";

type Props = {
  isLoggedIn: boolean;
};

export default function AuthLayout({ isLoggedIn }: Props) {

  if (isLoggedIn) {
    return <Navigate to="/user/profile" replace />;
  }

  return <Outlet />;
}