"use client";

import Link from "next/link";
import { apartamento } from "../../data/apartamento";

export default function WifiPage() {
  const copiarPassword = async () => {
    try {
      await navigator.clipboard.writeText(apartamento.wifi.password);
      alert("¡Contraseña copiada!");
    } catch {
      alert("No se ha podido copiar la contraseña.");
    }
  };

  return (
    <main className="min-h-screen bg-slate-100">
      <div className="max-w-md mx-auto p-6">

        <h1 className="text-3xl font-bold">
          📶 WiFi
        </h1>

        <p className="text-gray-500 mt-2">
          Conéctese fácilmente durante su estancia.
        </p>

        <div className="mt-8 bg-white rounded-2xl shadow-md p-6">

          <p className="text-sm text-gray-500">
            Nombre de la red
          </p>

          <p className="text-xl font-semibold mt-1">
            {apartamento.wifi.red}
          </p>

          <hr className="my-6" />

          <p className="text-sm text-gray-500">
            Contraseña
          </p>

          <p className="text-xl font-semibold mt-1 break-all">
            {apartamento.wifi.password}
          </p>

          <button
            onClick={copiarPassword}
            className="mt-8 w-full rounded-2xl bg-blue-600 py-4 text-white font-semibold hover:bg-blue-700"
          >
            📋 Copiar contraseña
          </button>

        </div>

        <Link
          href="/"
          className="block mt-8 rounded-2xl bg-gray-800 py-4 text-center text-white font-semibold hover:bg-black"
        >
          ← Volver al inicio
        </Link>

      </div>
    </main>
  );
}