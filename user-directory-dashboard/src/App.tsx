import {Routes, Route } from "react-router-dom";
import "./App.css";
// import Home from "@/pages/Home";
import AddUserPage from "./features/users/AddUserPage";
import Navbar from "./components/Navbar";
import PostPage from "@/features/posts/PostPage";
import { UsersPage } from "./features/users";

function App() {
  return (
    <>
      <Navbar/>
      <Routes>
        <Route path="/" element={<UsersPage />} />
        <Route path="/add-user" element={<AddUserPage />} />
        <Route path="/posts" element={<PostPage/>}/>
      </Routes>
    </>
  );
}

export default App;
