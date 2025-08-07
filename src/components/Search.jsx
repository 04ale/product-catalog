import React, { useState, useEffect } from "react";

import { SearchCheck } from "lucide-react";
import { Link } from "react-router-dom";

function Search({ productList = [], setProductList }) {
  const [searched, setSearched] = useState("");
  const [listaAntiga, setListaAntiga] = useState([]);

  const handleSearch = (event) => {
    listaAntiga <= 0 ? setListaAntiga(productList) : null;

    const results =
      listaAntiga.length <= 0
        ? productList.filter((productList) =>
            productList.name.toLowerCase().includes(searched.toLowerCase())
          )
        : listaAntiga.filter((ls) =>
            ls.name.toLowerCase().includes(searched.toLowerCase())
          );

    setProductList(results);
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && searched !== "") {
      handleSearch();
    }
  };

  return (
    <div className="flex flex-col gap-3">
      <h1 className="text-[40px] font-bold mt-2">Pesquisa</h1>
      <p>Digite abaixo o nome do produto que deseja procurar</p>
      <div className="flex gap-5">
        <input
          type="text"
          value={searched}
          onChange={(e) => setSearched(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Pesquise aqui"
          className="
      bg-white p-2 rounded-lg w-100 h-10 border-1 border-gray-300"
        />
        <button onClick={handleSearch} className="flex items-center">
          <SearchCheck
            className=" cursor-pointer rounded-lg 
          text-gray-300"
          />
        </button>
      </div>
    </div>
  );
}

export default Search;
