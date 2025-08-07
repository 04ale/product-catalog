import React, { useState } from "react";
import { Trash, Pencil } from "lucide-react";

function ProductList({ products, delProd, setProducts }) {
  const [editName, setEditName] = useState("");
  const [newName, setNewName] = useState("");
  const [newPrice, setNewPrice] = useState("");
  

  const handleClick = (editedName) => {
    setEditName(editedName);
  };

  const saveEditedProduct = (index) => {
    const oldList = products;
    if (newName.trim() !== "" & newPrice.trim() !== "") {

      const newProduct = {name:newName, price:newPrice}
      oldList[index] = newProduct;
      setProducts(oldList);

    }
    if (newName.trim() !== "" & newPrice.trim() == "") {

      const newProduct = {name:newName, price:oldList[index].price}
      oldList[index] = newProduct;
      setProducts(oldList);

    }
    if (newPrice.trim() !== "" & newName.trim() == "") {

      const newProduct = {name:oldList[index].name, price:newPrice}
      oldList[index] = newProduct;
      setProducts(oldList);

    }
    if (newPrice.trim() == "" & newName.trim() == "") {
      alert("Digite algo para editar o produto")
      setProducts(oldList);
    }
    
    setEditName();
  };

  return (
    <ul className="items-center">
      {products.map((product, index) => (
        <li key={product.id} className="">
          {editName === index ? (
            <>
            <div className="flex flex-col justify-center items-center">
              <div className="flex gap-2 mt-2">
                <input
                  type="text"
                  value={newName}
                  onChange={(event) => setNewName(event.target.value)}
                  placeholder="Digite o novo nome:"
                  className="rounded border-solid border-2 pl-2"
                />
                <input
                  type="text"
                  value={newPrice}
                  onChange={(event) => setNewPrice(event.target.value)}
                  placeholder="Digite o novo preço:"
                  className="rounded border-solid border-2 pl-2"
                />
              </div>
              <button
                className="cursor-pointer bg-blue-500 p-1 mt-3 w-5/10 flex rounded-2xl justify-center items-center text-white"
                onClick={()=>saveEditedProduct(index)}
              >
            
                Salvar
              </button>
            </div>
            </>
          ) : (
            <>
              <div
                className="border-solid flex justify-between border-white rounded-lg
            p-2 bg-white mt-3"
              >
                <div>
                  <p className="font-semibold">Nome: {product.name}</p>
                  <p className=" font-semibold">Preço: {product.price}</p>
                </div>
                <div className="items-center flex gap-4 mr-2">
                  <button
                    onClick={() => handleClick(index)}
                    className="text-blue-700 cursor-pointer"
                  >
                    <Pencil />
                  </button>
                  <button
                    onClick={() => delProd(index)}
                    className="text-red-700 items-center cursor-pointer mr-2"
                  >
                    <Trash />
                  </button>
                </div>
              </div>
            </>
          )}
        </li>
      ))}
    </ul>
  );
}

export default ProductList;
