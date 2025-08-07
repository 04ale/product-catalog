import { ChevronLeft } from "lucide-react";
import React from "react";
import { useNavigate } from "react-router-dom";

function Back() {
  const nav = useNavigate();

  const handleBack = () => {
    nav(-1);
  };
  return (
    <button
      onClick={handleBack}
      className="bg-stone-50 w-25 h-10  
    rounded-lg cursor-pointer border-1 border-gray-300 mt-6 mr-4"
    >
      Voltar
    </button>
  );
}

export default Back;
