import Image from "next/image";
import Link from "next/link";
import { informacion } from "@/data/informacion";

export default function InformacionPage() {
  return (
    <main className="min-h-screen bg-slate-100">
      <div className="max-w-md mx-auto px-6 pt-12 pb-8">

        <h1 className="text-4xl font-bold text-slate-800">
          ☎️ Información útil
        </h1>

        <p className="mt-4 text-gray-600 leading-relaxed">
          Aquí encontrará información útil por si la necesita durante su estancia.
        </p>

        <div className="mt-8 bg-red-50 border border-red-200 rounded-2xl p-5">
          <h2 className="font-bold text-red-700">
            🚑 En caso de emergencia
          </h2>

          <p className="mt-2 text-gray-700 leading-relaxed">
            Si necesita ayuda urgente, llame al <strong>112</strong>. Es el número
            de emergencias válido para toda España y funciona las 24 horas.
          </p>
        </div>

        <div className="space-y-8 mt-8">

          {informacion.map((item) => (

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

                {item.maps && (
                  <a
                    href={item.maps}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-6 inline-block bg-blue-600 hover:bg-blue-700 text-white font-semibold px-5 py-3 rounded-xl transition"
                  >
                    📍 Abrir ruta en Google Maps
                  </a>
                )}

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