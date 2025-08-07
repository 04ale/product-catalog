import React from "react";
import { Trash } from "lucide-react";

function FilteredProducts({ filteredProd }) {
  console.log(filteredProd);
  return (
    <ul>
      {filteredProd.map((filtProd, index) => (
        <li
          key={filtProd.id}
          className="border-solid flex justify-between border-white rounded-lg
            p-2 bg-white mt-3"
        >
          <div>
            <p className="p-1 font-semibold">Nome: {filtProd.name}</p>
            <p className="p-1 font-semibold">Preço: {filtProd.price}</p>
          </div>
          <button
            onClick={() => delProd(index)}
            className="text-red-700 items-center cursor-pointer mr-2"
          >
            <Trash />
          </button>
        </li>
      ))}
    </ul>
  );
}

export default FilteredProducts;
