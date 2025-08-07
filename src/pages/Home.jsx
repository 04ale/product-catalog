import React from "react";
import { Link, Outlet } from "react-router-dom";
import Search from "../components/Search";

function Home(index) {
  return (
    <div className="w-screen h-screen py-4 px-7 bg-stone-50">
      <div
        className="border-1 border-gray-300 rounded-lg flex-col flex items-center 
      shadow-xl shadow-gray-300 pb-7 bg-white"
      >
        <h1 className="font-semibold text-4xl mt-10">Catálogo de produtos</h1>
        <button
          className="text-2xl border-solid border-1 bg-white 
        border-gray-400 p-2 rounded-lg w-70 my-5 cursor-pointer"
        >
          <Link to="/register">Cadastrar produto</Link>
        </button>
        <button
          className="text-2xl border-solid border-1 bg-white 
        border-gray-400 p-2 rounded-lg w-70 cursor-pointer"
        >
          <Link to="/list">Procurar produto</Link>
        </button>
      </div>
    </div>
  );
}

export default Home;
