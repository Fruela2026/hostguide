import Image from "next/image";
import Link from "next/link";

export default function VerPage() {
  const categorias = [
    {
      titulo: "⭐ Must-see",
      description: "The places you can't miss on your first visit to Oviedo.",
        
      imagen: "/images/ver/imprescindibles.jpg",
      enlace: "/en/ver/imprescindibles",
    },
    {
      titulo: "🏰 Mount Naranco",
      description: "Pre-Romanesque monuments, viewpoints and the best views of the city.",
        
      imagen: "/images/ver/naranco.jpg",
      enlace: "/en/ver/naranco",
    },
    {
      titulo: "🎨 Sculptures",
      description: "Discover the most famous sculptures scattered around Oviedo.",
    
      imagen: "/images/ver/esculturas.jpg",
      enlace: "/en/ver/esculturas",
    },
    {
      titulo: "🛍️ Walk and shop",
      description: "Streets and squares with the best atmosphere to enjoy Oviedo.",
        
      imagen: "/images/ver/pasear.jpg",
      enlace: "/en/ver/pasear",
    },
  ];

  return (
    <main className="min-h-screen bg-slate-100">
      <div className="max-w-md mx-auto px-6 pt-12 pb-8">

        <h1 className="text-4xl font-bold text-slate-800">
          📍 What to see in Oviedo
        </h1>

        <p className="mt-4 text-gray-600 leading-relaxed">
          Discover the city's most charming monuments, parks, streets and hidden corners. We have selected the places we recommend to our guests to enjoy Oviedo.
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
                  {categoria.description}
                </p>

                <div className="mt-5 inline-flex items-center text-blue-600 font-semibold">
                  Explore →
                </div>
              </div>
            </Link>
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