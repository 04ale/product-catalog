import React, { useState, useEffect } from "react";
import ProductList from "./ProductList";
import Back from "./Back";

function ProductForm() {
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [id, setId] = useState(0);
  const [products, setProducts] = useState([]);

  const nameChange = (event) => {
    const value = event.target.value;
    setName(value);
  };

  const priceChange = (event) => {
    const value = event.target.value;
    setPrice(value);
  };
  const addProduct = (event) => {
    event.preventDefault();
    if (name.trim() === "") {
      alert("Digite um nome antes de cadastrar");
      return;
    }
    if (price.trim() === "") {
      alert("Digite um preço antes de cadastrar");
      return;
    }
    const newProduct = {
      name,
      price,
      id,
    };

    setId(id + 1);
    setProducts([...products, newProduct]);
    let produtosJson = JSON.stringify([...products, newProduct]);
    localStorage.setItem("Produtos", produtosJson);
    alert("Produto cadastrado com sucesso");
    setName("");
    setPrice("");
  };

  // useEffect(() => {
  //   function obterProdutos() {
  //     const produtosAtuais = localStorage.getItem('Produtos')
  //   }

  //   obterProdutos()
  // }, [])

  return (
    <div
      className="border-gray-300 border-1 bg-white h-100 w-29/30 p-6 mt-2 
    rounded-lg shadow-xl shadow-gray-300 flex justify-between"
    >
      <form action="" className="p-6 flex flex-col items-left">
        <h1 className="text-[30px] font-bold mt-4">Cadastro de Produtos</h1>
        <p>
          Gerencie seu catálogo de produtos. Adicione um novo item preenchendo
          as informações abaixo.
        </p>
        <div className="flex gap-2 my-5 text-[20px] font-semibold">
          <p>Nome do produto:</p>
          <input
            type="text"
            value={name}
            onChange={nameChange}
            placeholder="Nome:"
            className="bg-white rounded-lg pl-2 hover:ring-2"
          />
        </div>
        <div className="flex gap-2 text-[20px] font-semibold">
          <p>Preço do produto:</p>
          <input
            type="text"
            value={price}
            onChange={priceChange}
            placeholder="Preço:"
            className="bg-white rounded-lg pl-2 hover:ring-2"
          />
        </div>
        <button
          onClick={addProduct}
          className="text-2xl mt-5 cursor-pointer bg-white
            w-60 p-2 rounded-lg border-1 border-gray-400 hover:bg-stone-50"
        >
          Cadastrar
        </button>
      </form>
      <Back className="mt-6" />
    </div>
  );
}

export default ProductForm;
