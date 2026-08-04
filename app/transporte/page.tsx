import Image from "next/image";
import Link from "next/link";
import { transporte } from "@/data/transporte";

export default function TransportePage() {
  return (
    <main className="min-h-screen bg-slate-100">
      <div className="max-w-md mx-auto px-6 pt-12 pb-8">

        <h1 className="text-4xl font-bold text-slate-800">
          🚕 Cómo moverse
        </h1>

        <p className="mt-4 text-gray-600 leading-relaxed">
          Toda la información que necesita para desplazarse cómodamente por
          Oviedo y Asturias.
        </p>

        <div className="mt-8 bg-emerald-50 border border-emerald-200 rounded-2xl p-5">
          <h2 className="font-bold text-emerald-700">
            🚗 Garaje privado incluido
          </h2>

          <p className="mt-2 text-gray-700 leading-relaxed">
            Durante su estancia en La Llariega, previa reserva, dispone de una plaza de garaje
            privada sin coste adicional, para que no tenga que preocuparse en
            buscar aparcamiento.
          </p>
        </div>

        <div className="space-y-8 mt-8">

          {transporte.map((item) => (
            <article
              key={item.id}
              className="bg-white rounded-3xl overflow-hidden shadow-lg"
            >

              <Image
                src={item.imagen}
                alt={item.nombre}
                width={900}
                height={600}
                className="w-full h-56 object-cover"
              />

              <div className="p-6">

                <h2 className="text-2xl font-bold text-slate-800">
                  {item.nombre}
                </h2>

                <p className="mt-4 text-gray-600 leading-relaxed">
                  {item.descripcion}
                </p>

                {item.telefono && (
                  <div className="mt-5 bg-blue-50 border border-blue-200 rounded-2xl p-4">
                    <h3 className="font-bold text-blue-700">
                      📞 Radio Taxi Oviedo
                    </h3>

                    <p className="mt-2 text-3xl font-bold text-slate-800">
                      {item.telefono}
                    </p>
                  </div>
                )}

                <a
                  href={item.maps}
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