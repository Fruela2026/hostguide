import Image from "next/image";
import Link from "next/link";
import { esculturas } from "@/data/esculturas-en";

export default function EsculturasPage() {
  return (
    <main className="min-h-screen bg-slate-100">
      <div className="max-w-md mx-auto px-6 pt-12 pb-8">

        <h1 className="text-4xl font-bold text-slate-800">
  🗿 Sculptures of Oviedo
</h1>

<p className="mt-4 text-gray-600 leading-relaxed">
  Oviedo is an open-air museum. Walk through its streets and discover
  some of the city's most famous sculptures.
</p>

<div className="mt-8 bg-purple-50 border border-purple-200 rounded-2xl p-5">
  <h2 className="font-bold text-purple-700">
    🎯 La Llariega Challenge
  </h2>

  <p className="mt-2 text-gray-700 leading-relaxed">
    Will you be able to find all six sculptures during your stay?
    There is no need to follow an order, simply enjoy walking around
    Oviedo and discover them little by little.
  </p>
</div>

        <div className="space-y-8 mt-8">

          {esculturas.map((lugar) => (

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

                <div className="mt-5 flex items-center gap-2">
                  <span className="text-xl">📍</span>
                  <span className="font-semibold">
                    {lugar.zona}
                  </span>
                </div>

                <div className="mt-6 bg-emerald-50 border border-emerald-200 rounded-2xl p-4">

                  <h3 className="font-bold text-emerald-700">
                    💚 La Llariega Tip
                  </h3>

                  <p className="mt-2 text-gray-700 leading-relaxed">
                    {lugar.consejo}
                  </p>

                </div>

                {lugar.curiosidad && (

                  <div className="mt-5 bg-amber-50 border border-amber-200 rounded-2xl p-4">

                    <h3 className="font-bold text-amber-700">
                      💬 Did you know...?
                    </h3>

                    <p className="mt-2 text-gray-700 leading-relaxed">
                      {lugar.curiosidad}
                    </p>

                  </div>

                )}

                <a
                  href={lugar.maps}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 inline-block bg-blue-600 hover:bg-blue-700 text-white font-semibold px-5 py-3 rounded-xl transition"
                >
                  📍 View on Google Maps
                </a>

              </div>

            </article>

          ))}

        </div>

        <section className="mt-10 bg-white rounded-3xl shadow-lg p-6">

         <h2 className="text-2xl font-bold">
  ❤️ Recommended Route by La Llariega
</h2>

<p className="mt-4 text-gray-600 leading-relaxed">
  Start at Campo de San Francisco to visit Mafalda, continue to Woody Allen
  and Teatro Campoamor, enter the old town to discover La Regenta, and finish
  at Plaza de Trascorrales with Culis Monumentalibus.
</p>

<p className="mt-5 font-semibold text-emerald-700">
  ⏱️ Approximate duration: 2 hours.
</p>

        </section>

        <Link
          href="/en/ver"
          className="block mt-10 bg-slate-800 text-white text-center py-4 rounded-2xl font-semibold hover:bg-slate-900 transition"
        >
          ← Back to "What to see"
        </Link>

      </div>
    </main>
  );
}