import Image from "next/image";
import Link from "next/link";
import { sitiosComer } from "@/data/comer-en";

export default function RestaurantesPage() {
  const restaurantes = sitiosComer.filter(
    (sitio) => sitio.categoria === "restaurantes"
  );

  return (
    <main className="min-h-screen bg-slate-100">
      <div className="max-w-md mx-auto p-6">

        <h1 className="text-4xl font-bold">
          🍽️ Restaurants
        </h1>

        <p className="mt-3 text-gray-600">
         A selection of our favorite restaurants to enjoy Oviedo's gastronomy during your stay.
        </p>

        <div className="space-y-6 mt-8">

          {restaurantes.map((sitio) => (

            <div
              key={sitio.id}
              className="bg-white rounded-3xl shadow-md overflow-hidden"
            >

              <Image
                src={sitio.imagen}
                alt={sitio.nombre}
                width={800}
                height={500}
                className="w-full h-64 object-cover"
              />

              <div className="p-6">

                <div className="flex items-center justify-between gap-3">

                  <h2 className="text-2xl font-bold">
                    {sitio.nombre}
                  </h2>

                  {sitio.destacado && (
                    <span className="bg-amber-100 text-amber-700 text-xs px-3 py-1 rounded-full font-semibold whitespace-nowrap">
                      ⭐ Recommended by La Llariega
                    </span>
                  )}

                </div>

                <p className="mt-4 text-gray-600">
                  {sitio.descripcion}
                </p>

                {sitio.coche && (
                  <div className="mt-3 inline-block bg-blue-100 text-blue-700 text-xs px-3 py-1 rounded-full font-semibold">
                    🚗 Recommended if you have a car
                  </div>
                )}

                <div className="mt-5">

                  <h3 className="font-semibold">
                    🍽️ 📌 Don't miss...
                  </h3>

                  <ul className="list-disc ml-5 mt-2 text-gray-600">

                    {sitio.recomendado.map((plato) => (
                      <li key={plato}>
                        {plato}
                      </li>
                    ))}

                  </ul>

                </div>

                <div className="grid grid-cols-2 gap-4 mt-6">

                  <div className="bg-slate-100 rounded-xl p-3">

                    <p className="text-xs text-gray-500">
                      Price
                    </p>

                    <p className="font-semibold">
                      {sitio.precio}
                    </p>

                  </div>

                  <div className="bg-slate-100 rounded-xl p-3">

                    <p className="text-xs text-gray-500">
                      Ideal for
                    </p>

                    <p className="font-semibold">
                      {sitio.ideal}
                    </p>

                  </div>

                </div>
                                {sitio.maps && (
                  <a
                    href={sitio.maps}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-6 inline-block bg-blue-600 hover:bg-blue-700 text-white font-semibold px-5 py-3 rounded-xl transition"
                  >
                    📍 View on Google Maps
                  </a>
                )}

              </div>

            </div>

          ))}

        </div>

        <Link
          href="/en/comer"
          className="block mt-10 bg-slate-800 text-white text-center py-4 rounded-2xl font-semibold hover:bg-slate-900 transition"
        >
          ← Back to Where to eat
        </Link>

      </div>
    </main>
  );
}