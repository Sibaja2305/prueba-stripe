"use client";

import Link from "next/link";
import { AiOutlineCloseCircle } from "react-icons/ai";

export default function Cancel() {
  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center text-center px-4">
      <div className="bg-red-100 text-red-600 p-4 rounded-full mb-4">
       <AiOutlineCloseCircle className="text-red-500" size={80} />
      </div>
      <h1 className="text-3xl font-bold mb-2 text-gray-800">Pago cancelado</h1>
      <p className="text-gray-600 max-w-md mb-6">
        Parece que has cancelado el proceso de pago
      </p>
      <Link
        href="/"
        className="px-6 py-3 bg-red-500 hover:bg-red-600 transition text-white rounded-lg shadow-md"
      >
        Volver al inicio
      </Link>
    </div>
  );
}
