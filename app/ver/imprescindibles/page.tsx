import Image from "next/image";
import Link from "next/link";
import { imprescindibles } from "@/data/imprescindibles";

export default function ImprescindiblesPage() {
  return (
    <main className="min-h-screen bg-slate-100">
      <div className="max-w-md mx-auto px-6 pt-12 pb-8">

        <h1 className="text-4xl font-bold text-slate-800">
          ⭐ Imprescindibles
        </h1>

        <p className="mt-4 text-gray-600 leading-relaxed">
          Si es su primera vez en Oviedo, estos son los lugares que no 
          recomendamos se pierda.
        </p>

        <div className="space-y-8 mt-10">

          {imprescindibles.map((lugar) => (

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
                  <span className="text-xl">🚶</span>
                  <span className="font-semibold">
                    {lugar.tiempo}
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
                      💬 ¿Sabías que...?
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
                  📍 Abrir en Google Maps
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
            Si dispone de una mañana o una tarde, este recorrido es perfecto
            para descubrir el centro de Oviedo caminando:
          </p>

          <ol className="mt-5 space-y-2 text-gray-700 list-decimal list-inside">
            <li>🌳 Campo de San Francisco</li>
            <li>🎭 Teatro Campoamor</li>
            <li>🏛️ Plaza de la Escandalera</li>
            <li>🎓 Universidad de Oviedo</li>
            <li>⛪ Catedral de Oviedo</li>
            <li>🛒 Mercado del Fontán</li>
            <li>🍺 Calle Gascona</li>
          </ol>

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