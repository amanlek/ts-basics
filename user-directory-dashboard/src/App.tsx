import Home from "@/pages/Home";
import "./App.css";
import {Routes, Route } from "react-router-dom";
import AddUserPage from "./features/users/AddUserPage";
import Navbar from "./components/Navbar";
import PostPage from "@/features/posts/PostPage"

function App() {
  return (
    <>
      <Navbar/>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/add-user" element={<AddUserPage />} />
        <Route path="/posts" element={<PostPage/>}></Route>
      </Routes>
    </>
  );
}

export default App;
