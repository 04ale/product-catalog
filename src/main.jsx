import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router";
import Home from "./pages/Home";
import ListAll from "./pages/ListAll";
import Register from "./pages/Register";
import Results from "./pages/Results";
import "./index.css"

const root = document.getElementById("root");

ReactDOM.createRoot(root).render(
  <BrowserRouter>
    <Routes>
      <Route path='/' element={<Home />}/>
      <Route path='/list' element={<ListAll />}/>
      <Route path='/results' element={<Results />}/>
      <Route path='/register' element={<Register />} />
    </Routes>
  </BrowserRouter>,
);
