import Image from "next/image";
import Link from "next/link";
import { favoritos } from "@/data/favoritos";

export default function FavoritosPage() {
  return (
    <main className="min-h-screen bg-slate-100">
      <div className="max-w-md mx-auto px-6 pt-12 pb-8">

        <h1 className="text-4xl font-bold text-slate-800">
          ❤️ Favoritos de La Llariega
        </h1>

        <p className="mt-4 text-gray-600 leading-relaxed">
          Estos son algunos de nuestros lugares favoritos. Son recomendaciones
          personales que esperamos que disfrutes tanto como nosotros.
        </p>

        <div className="space-y-8 mt-8">

          {favoritos.map((item) => (
            <article
              key={item.id}
              className="bg-white rounded-3xl overflow-hidden shadow-lg"
            >
              <Image
                src={item.imagen}
                alt={item.lugar}
                width={900}
                height={600}
                className="w-full h-56 object-cover"
              />

              <div className="p-6">

                <p className="text-sm font-semibold text-emerald-600">
                  {item.titulo}
                </p>

                <h2 className="text-2xl font-bold text-slate-800 mt-2">
                  {item.lugar}
                </h2>

                <p className="mt-4 text-gray-600 leading-relaxed">
                  {item.descripcion}
                </p>

                <a
                  href={item.maps}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 inline-block bg-blue-600 hover:bg-blue-700 text-white font-semibold px-5 py-3 rounded-xl transition"
                >
                  📍 Ver en Google Maps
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