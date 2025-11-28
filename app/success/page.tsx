"use client";

import Link from "next/link";
import { AiOutlineCheckCircle } from "react-icons/ai";

export default function Sucess() {
  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center text-center px-4">
      <div className="bg-gray-100 text-white-600 p-4 rounded-full mb-4">
       <AiOutlineCheckCircle className="text-green-500" size={80} />
      </div>
      <h1 className="text-3xl font-bold mb-2 text-gray-800"> Pago hecho correctamente </h1>
      <p className="text-gray-600 max-w-md mb-6">
        Gracias por tu compra. Tu pago ha sido procesado con éxito.
      </p>
      <Link
        href="/"
        className="px-6 py-3 bg-green-500 text-white hover:bg-green-600 transition rounded-lg shadow-md"
      >
        Volver al inicio
      </Link>
    </div>
  );
}
