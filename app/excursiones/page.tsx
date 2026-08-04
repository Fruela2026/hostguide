import Image from "next/image";
import Link from "next/link";
import { excursiones } from "@/data/excursiones";

export default function ExcursionesPage() {
  return (
    <main className="min-h-screen bg-slate-100">
      <div className="max-w-md mx-auto px-6 pt-12 pb-8">

        <h1 className="text-4xl font-bold text-slate-800">
          🌊 Excursiones desde Oviedo
        </h1>

        <p className="mt-4 text-gray-600 leading-relaxed">
          Si dispone de uno o varios días, estas excursiones le permitirán
          descubrir algunos de los lugares más bonitos de Asturias.
        </p>

        <div className="mt-8 bg-sky-50 border border-sky-200 rounded-2xl p-5">
          <h2 className="font-bold text-sky-700">
            🚗 Consejo de La Llariega
          </h2>

          <p className="mt-2 text-gray-700 leading-relaxed">
            Todas estas excursiones pueden hacerse en un solo día saliendo desde
            Oviedo. Si dispone de coche, tendrá total libertad para disfrutar
            de cada destino.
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
                    💚 Consejo de La Llariega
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
                  📍 Abrir ruta en Google Maps
                </a>

              </div>

            </article>

          ))}

        </div>

        <Link
          href="/"
          className="block mt-10 bg-slate-800 text-white text-center py-4 rounded-2xl font-semibold hover:bg-slate-900 transition"
        >
          ← Volver al inicio
        </Link>

      </div>
    </main>
  );
}