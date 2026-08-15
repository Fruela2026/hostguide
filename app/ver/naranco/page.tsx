import Image from "next/image";
import Link from "next/link";
import { naranco } from "@/data/naranco";

export default function NarancoPage() {
  return (
    <main className="min-h-screen bg-slate-100">
      <div className="max-w-md mx-auto px-6 pt-12 pb-8">

        <h1 className="text-4xl font-bold text-slate-800">
          🏰 Monte Naranco
        </h1>

        <p className="mt-4 text-gray-600 leading-relaxed">
          El Monte Naranco alberga algunos de los monumentos más importantes del
          prerrománico asturiano y ofrece unas vistas espectaculares de Oviedo.
        
        </p>

        <div className="mt-8 bg-blue-50 border border-blue-200 rounded-2xl p-5">
          <h2 className="font-bold text-blue-700">
            🚗 Recomendación La Llariega
          </h2>

          <p className="mt-2 text-gray-700 leading-relaxed">
           Recomendamos subir en coche o taxi. También puedes llegar en autobús
            urbano, aunque el vehículo es la opción más cómoda para disfrutar de
            toda la zona.
            
            
          </p>
        </div>

        <div className="space-y-8 mt-8">

          {naranco.map((lugar) => (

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
                  <span className="text-xl">🚗</span>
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
                      💬 Sabías que...?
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
            Dedica una mañana a descubrir el Monte Naranco. Visita primero Santa
            María del Naranco y San Miguel de Lillo, continúa hasta el Monumento
            al Sagrado Corazón y termina disfrutando de las vistas desde el
            mirador.
          </p>

          <p className="mt-5 font-semibold text-emerald-700">
            🕒 Duración aproximada: 2-3 horas.
          </p>

        </section>

        <Link
          href="/ver"
          className="block mt-10 bg-slate-800 text-white text-center py-4 rounded-2xl font-semibold hover:bg-slate-900 transition"
        >
          ← Volver a "qué ver"
        </Link>

      </div>
    </main>
  );
}