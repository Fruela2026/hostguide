import Image from "next/image";
import Link from "next/link";
import { excursiones } from "@/data/excursiones-en";

export default function ExcursionesPage() {
  return (
    <main className="min-h-screen bg-slate-100">
      <div className="max-w-md mx-auto px-6 pt-12 pb-8">

        <h1 className="text-4xl font-bold text-slate-800">
          🌊 Day trips from Oviedo
        </h1>

        <p className="mt-4 text-gray-600 leading-relaxed">
          If you have one or more days available, these day trips will allow you to discover some of the most beautiful places in Asturias.
        </p>

        <div className="mt-8 bg-sky-50 border border-sky-200 rounded-2xl p-5">
          <h2 className="font-bold text-sky-700">
            🚗 La Llariega´s Tip
          </h2>

          <p className="mt-2 text-gray-700 leading-relaxed">
            All of these trips can easily be done in a single day from Oviedo. If you have a car, you'll have complete freedom to enjoy each destination at your own pace.
          </p>
        </div>

        <div className="space-y-8 mt-8">

          {excursiones.map((lugar) => (

            <article
              key={lugar.id}
              className="bg-white rounded-3xl overflow-hidden shadow-lg"
            >

              <Image
                src={lugar.imagen}
                alt={lugar.nombre}
                width={900}
                height={600}
                className="w-full h-56 object-cover"
              />

              <div className="p-6">

                <h2 className="text-2xl font-bold text-slate-800">
                  {lugar.nombre}
                </h2>

                <p className="mt-4 text-gray-600 leading-relaxed">
                  {lugar.descripcion}
                </p>

                <div className="mt-5 flex items-center justify-between">

                  <span className="font-semibold">
                    🚗 {lugar.tiempo}
                  </span>

                  <span className="bg-slate-100 px-3 py-1 rounded-full text-sm">
                    {lugar.tipo}
                  </span>

                </div>

                <div className="mt-6 bg-emerald-50 border border-emerald-200 rounded-2xl p-4">

                  <h3 className="font-bold text-emerald-700">
                    💚 La Llariega´s Tip
                  </h3>

                  <p className="mt-2 text-gray-700 leading-relaxed">
                    {lugar.consejo}
                  </p>

                </div>

                <a
                  href={lugar.maps}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 inline-block bg-blue-600 hover:bg-blue-700 text-white font-semibold px-5 py-3 rounded-xl transition"
                >
                  📍 Open route in Google Maps
                </a>

              </div>

            </article>

          ))}

        </div>

        <Link
          href="/en"
          className="block mt-10 bg-slate-800 text-white text-center py-4 rounded-2xl font-semibold hover:bg-slate-900 transition"
        >
          ← Back to home
        </Link>

      </div>
    </main>
  );
}