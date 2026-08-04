import Link from "next/link";

export default function ComerPage() {
  return (
    <main className="min-h-screen bg-slate-100 p-6">

      <h1 className="text-4xl font-bold text-center mb-8">
        🍽️ Dónde comer
      </h1>

      <div className="space-y-4 max-w-md mx-auto">

        <Link
          href="/comer/desayunos"
          className="block bg-white rounded-2xl shadow-md p-5 text-xl font-semibold"
        >
          ☕ Desayunos
        </Link>

        <Link
          href="/comer/restaurantes"
          className="block bg-white rounded-2xl shadow-md p-5 text-xl font-semibold"
        >
          🍽️ Restaurantes
        </Link>

        <Link
          href="/comer/sidrerias"
          className="block bg-white rounded-2xl shadow-md p-5 text-xl font-semibold"
        >
          🍺 Sidrerías
        </Link>

        <Link
          href="/comer/llevar"
          className="block bg-white rounded-2xl shadow-md p-5 text-xl font-semibold"
        >
          🥡 Comida para llevar
        </Link>

      </div>
      <Link
  href="/"
  className="block mt-10 mx-auto max-w-md bg-slate-800 text-white text-center py-4 rounded-2xl font-semibold hover:bg-slate-900 transition"
>
  ← Volver al inicio
</Link>

    </main>
  );
}