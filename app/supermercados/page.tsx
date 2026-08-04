import Image from "next/image";
import Link from "next/link";
import { supermercados } from "@/data/supermercados";

export default function SupermercadosPage() {
  return (
    <main className="min-h-screen bg-slate-100">
      <div className="max-w-md mx-auto p-6">

        <h1 className="text-4xl font-bold">
          🛒 Supermercados
        </h1>

        <p className="mt-3 text-gray-600">
          Estos son los supermercados más cercanos al apartamento para realizar
          la compra durante tu estancia.
        </p>

        <div className="space-y-6 mt-8">

          {supermercados.map((supermercado) => (

            <div
              key={supermercado.id}
              className="bg-white rounded-3xl shadow-md overflow-hidden"
            >

              <Image
                src={supermercado.imagen}
                alt={supermercado.nombre}
                width={800}
                height={500}
                className="w-full h-64 object-cover"
              />

              <div className="p-6">

                <div className="flex items-center justify-between">

                  <h2 className="text-2xl font-bold">
                    {supermercado.nombre}
                  </h2>

                  {supermercado.destacado && (
  <span className="inline-block bg-green-100 text-green-700 px-4 py-2 rounded-full font-semibold">
    ⭐ Recomendado
  </span>
)}
                  
                      
                    
                  

                </div>

                <p className="mt-4 text-gray-600">
                  {supermercado.descripcion}
                </p>

                <div className="grid grid-cols-2 gap-4 mt-6">

                  <div className="bg-slate-100 rounded-xl p-3">
                    <p className="text-xs text-gray-500">
                      Distancia
                    </p>

                    <p className="font-semibold">
                      {supermercado.distancia}
                    </p>
                  </div>

                  <div className="bg-slate-100 rounded-xl p-3">
                    <p className="text-xs text-gray-500">
                      Horario
                    </p>

                    <p className="font-semibold">
                      {supermercado.horario}
                    </p>
                  </div>

                </div>

                <a
  href={supermercado.maps}
  target="_blank"
  rel="noopener noreferrer"
  className="inline-flex items-center mt-6 bg-blue-600 hover:bg-blue-700 text-white font-semibold px-5 py-3 rounded-2xl transition"
>
  📍 Abrir en Google Maps
</a>

              </div>

            </div>

          ))}

        </div>

        <Link
          href="/"
          className="block mt-10 bg-slate-800 text-white text-center py-4 rounded-2xl font-semibold hover:bg-slate-900 transition"
        >
          ← Volver a la guía
        </Link>

      </div>
    </main>
  );
}