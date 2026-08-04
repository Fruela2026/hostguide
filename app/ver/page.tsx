import Image from "next/image";
import Link from "next/link";

export default function VerPage() {
  const categorias = [
    {
      titulo: "⭐ Imprescindibles",
      descripcion:
        "Los lugares que no puedes perderte en tu primera visita a Oviedo.",
      imagen: "/images/ver/imprescindibles.jpg",
      enlace: "/ver/imprescindibles",
    },
    {
      titulo: "🏰 Monte Naranco",
      descripcion:
        "Prerrománico, miradores y las mejores vistas de la ciudad.",
      imagen: "/images/ver/naranco.jpg",
      enlace: "/ver/naranco",
    },
    {
      titulo: "🎨 Esculturas",
      descripcion:
        "Descubre las esculturas más famosas repartidas por Oviedo.",
      imagen: "/images/ver/esculturas.jpg",
      enlace: "/ver/esculturas",
    },
    {
      titulo: "🛍️ Pasear y comprar",
      descripcion:
        "Las calles y plazas con más ambiente para disfrutar de Oviedo.",
      imagen: "/images/ver/pasear.jpg",
      enlace: "/ver/pasear",
    },
  ];

  return (
    <main className="min-h-screen bg-slate-100">
      <div className="max-w-md mx-auto px-6 pt-12 pb-8">

        <h1 className="text-4xl font-bold text-slate-800">
          📍 Qué ver en Oviedo
        </h1>

        <p className="mt-4 text-gray-600 leading-relaxed">
          Descubre los monumentos, parques, calles y rincones con más encanto de
          la ciudad. Hemos seleccionado los lugares que recomendamos a nuestros
          huéspedes para disfrutar de Oviedo.
        </p>

        <div className="space-y-8 mt-10">

          {categorias.map((categoria) => (
            <Link
              key={categoria.titulo}
              href={categoria.enlace}
              className="block bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition duration-300"
            >
              <Image
                src={categoria.imagen}
                alt={categoria.titulo}
                width={900}
                height={600}
                className="w-full h-56 object-cover"
              />

              <div className="p-6">
                <h2 className="text-2xl font-bold text-slate-800">
                  {categoria.titulo}
                </h2>

                <p className="mt-3 text-gray-600 leading-relaxed">
                  {categoria.descripcion}
                </p>

                <div className="mt-5 inline-flex items-center text-blue-600 font-semibold">
                  Explorar →
                </div>
              </div>
            </Link>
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