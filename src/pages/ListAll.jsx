import React, { useState, useEffect } from "react";
import Back from "../components/Back";
import ProductList from "../components/ProductList";
import Search from "../components/Search";

function ListAll() {
  const [productList, setProductList] = useState([]);

  useEffect(() => {
    const jsonItem = localStorage.getItem("Produtos");
    const item = jsonItem ? JSON.parse(jsonItem) : [];
    setProductList(item);
  }, []);

  const deleteProduct = (index) => {
    const newProducts = [...productList];
    newProducts.splice(index, 1);
    localStorage.setItem("Produtos", JSON.stringify(newProducts));
    setProductList(newProducts);
  };

  return (
    <div className=" mt-2 flex justify-center">
      <div
        className="border-1 border-gray-300 bg-white p-6 h-full rounded-lg 
      shadow-xl shadow-gray-300 w-29/30 "
      >
        <div className="flex justify-between">
          <div className="flex-col ml-4">
            <Search productList={productList} setProductList={setProductList} />
            <ProductList products={productList} setProducts={setProductList} delProd={deleteProduct} />
          </div>
          <Back />
        </div>
      </div>
    </div>
  );
}
export default ListAll;
