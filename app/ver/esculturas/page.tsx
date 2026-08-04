import Image from "next/image";
import Link from "next/link";
import { esculturas } from "@/data/esculturas";

export default function EsculturasPage() {
  return (
    <main className="min-h-screen bg-slate-100">
      <div className="max-w-md mx-auto px-6 pt-12 pb-8">

        <h1 className="text-4xl font-bold text-slate-800">
          🎨 Esculturas de Oviedo
        </h1>

        <p className="mt-4 text-gray-600 leading-relaxed">
          Oviedo es un museo al aire libre. Recorra sus calles y descubra
          algunas de las esculturas más famosas de la ciudad.
        </p>

        <div className="mt-8 bg-purple-50 border border-purple-200 rounded-2xl p-5">
          <h2 className="font-bold text-purple-700">
            🎯 Reto de La Llariega
          </h2>

          <p className="mt-2 text-gray-700 leading-relaxed">
            ¿Será capaz de encontrar las seis esculturas durante su estancia?
            No hace falta seguir un orden, simplemente disfrute paseando por
            Oviedo y ve descubriéndolas poco a poco.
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
                    💚 Consejo de La Llariega
                  </h3>

                  <p className="mt-2 text-gray-700 leading-relaxed">
                    {lugar.consejo}
                  </p>

                </div>

                {lugar.curiosidad && (

                  <div className="mt-5 bg-amber-50 border border-amber-200 rounded-2xl p-4">

                    <h3 className="font-bold text-amber-700">
                      💬 ¿Sabía que...?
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
                  📍 Abrir ruta en Google Maps
                </a>

              </div>

            </article>

          ))}

        </div>

        <section className="mt-10 bg-white rounded-3xl shadow-lg p-6">

          <h2 className="text-2xl font-bold">
            ❤️ Ruta recomendada por La Llariega
          </h2>

          <p className="mt-4 text-gray-600 leading-relaxed">
            Comience en el Campo de San Francisco para visitar a Mafalda,
            continúe hacia Woody Allen y el Teatro Campoamor, entre en el casco
            antiguo para descubrir La Regenta y termine en la Plaza de
            Trascorrales con Culis Monumentalibus.
          </p>

          <p className="mt-5 font-semibold text-emerald-700">
            🚶 Duración aproximada: 2 horas.
          </p>

        </section>

        <Link
          href="/ver"
          className="block mt-10 bg-slate-800 text-white text-center py-4 rounded-2xl font-semibold hover:bg-slate-900 transition"
        >
          ← Volver a "Qué ver"
        </Link>

      </div>
    </main>
  );
}