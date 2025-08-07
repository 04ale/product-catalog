import React from "react";
import FilteredProducts from "../components/FilteredProducts";
import Back from "../components/Back";
import Search from "../components/Search";
import { useLocation } from "react-router-dom";

function Results() {
  const loc = useLocation();

  const prod = loc.state?.results || [];
  return (
    <div>
      <div className="h-screen w-screen bg-slate-300 flex justify-center">
        <Back />
        <div className="flex-col">
          <Search />
          <FilteredProducts filteredProd={prod} />
        </div>
      </div>
    </div>
  );
}

export default Results;
