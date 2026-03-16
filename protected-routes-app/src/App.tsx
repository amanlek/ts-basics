import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Home from "./modules/home/Home";
import About from "./modules/about/About";
import Login from "./modules/auth/components/Login";
import Profile from "./modules/user/components/Profile";
import Settings from "./modules/user/components/Settings";
import Dashboard from "./modules/user/components/Dashboard";
import ProtectedRoute from "./modules/auth/routes/ProtectedRoute";
import AuthLayout from "./modules/auth/routes/AuthLayout";

import { useAuth } from "./modules/auth/hooks/useAuth";
import UserLayout from "./modules/user/layout/UserLayout";

export default function App() {
  const auth = useAuth();

  return (
    <BrowserRouter>
      <Navbar isLoggedIn={auth.isLoggedIn} logout={auth.logout} />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route element={<AuthLayout isLoggedIn={auth.isLoggedIn} />}>
          <Route path="/login" element={<Login login={auth.login} />} />
        </Route>
        <Route element={<ProtectedRoute isLoggedIn={auth.isLoggedIn} />}>
          <Route path="/user" element={<UserLayout />}>
            <Route path="dashboard" element={<Dashboard />} />
            <Route path="profile" element={<Profile />} />
            <Route path="settings" element={<Settings />} />
          </Route>
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
