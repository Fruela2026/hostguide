import Link from "next/link";

export default function GuiaPage() {
  const opciones = [
    { icono: "🏠", titulo: "El apartamento", ruta: "/apartamento" },
    { icono: "📶", titulo: "WiFi", ruta: "/wifi" },
    { icono: "🚗", titulo: "Parking", ruta: "/parking" },
    { icono: "🍴", titulo: "Dónde comer", ruta: "/comer" },
    { icono: "🛒", titulo: "Supermercados", ruta: "/supermercados" },
  ];

  return (
    <main className="min-h-screen bg-slate-100">
      <div className="max-w-md mx-auto px-6 py-8">
        <h1 className="text-4xl font-bold text-center">
          🏡 La Llariega de Fruela
        </h1>

        <p className="text-center text-gray-500 mt-3">
          ¿Qué necesitas?
        </p>

        <div className="mt-8 space-y-4">
          {opciones.map((opcion) => (
            <Link
              key={opcion.titulo}
              href={opcion.ruta}
              className="flex items-center justify-between bg-white rounded-2xl shadow-md px-5 py-5 hover:shadow-lg transition"
            >
              <span className="text-lg font-medium">
                {opcion.icono} {opcion.titulo}
              </span>

              <span className="text-2xl text-gray-400">›</span>
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
}