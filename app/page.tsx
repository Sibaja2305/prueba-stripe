"use client";

import { useState } from "react";

export default function Home() {
  const [loading, setLoading] = useState(false);

  const handlePay = async () => {
    try {
      setLoading(true);

      const response = await fetch("/api/checkout", {
        method: "POST",
      });

      const data = await response.json();
      window.location.href = data.url;
    } catch (error) {
      console.error("Error:", error);
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
      <div className="text-center">
        <h1 className="text-3xl font-semibold text-gray-800 mb-6">
          Realizar Pago
        </h1>

        <button
          onClick={handlePay}
          disabled={loading}
          className={`px-6 py-3 rounded-lg text-white font-medium shadow-md transition 
            ${loading ? "bg-blue-400 cursor-not-allowed" : "bg-blue-600 hover:bg-blue-700"}
          `}
        >
          {loading ? "Redirigiendo..." : "Pagar $20"}
        </button>
      </div>
    </div>
  );
}
