import React from "react";
import { Routes, Route } from "react-router-dom";
import Login from "./pages/Login.jsx";
import Signup from "./pages/Signup.jsx";
import CoursesPage from "./Courses/Courses.jsx";
import Home from "./home/home.jsx";
import Bookmarks from "./pages/Bookmarks.jsx";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/signup" element={<Signup />} />
      <Route path="/courses" element={<CoursesPage />} />
      <Route path="/home" element={<Home />} />
      <Route path="/bookmarks" element={<Bookmarks />} />
    </Routes>
  );
}

export default App;
