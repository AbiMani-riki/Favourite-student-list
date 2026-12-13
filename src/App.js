import React from "react";
import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import StudentList from "./pages/StudentList";
import FavouriteStudents from "./pages/FavouriteStudents";

import "./App.css";

function App() {

  return (
    <div>

      <Navbar />

      <Routes>

        <Route path="/" element={<StudentList />} />

        <Route
          path="/favourites"
          element={<FavouriteStudents />}
        />

      </Routes>

    </div>
  );
}

export default App;