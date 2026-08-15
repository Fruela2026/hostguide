import Link from "next/link";

export default function ComerPage() {
  return (
    <main className="min-h-screen bg-slate-100 p-6">

      <h1 className="text-4xl font-bold text-center mb-8">
        🍽️ Where to eat
      </h1>

      <div className="space-y-4 max-w-md mx-auto">

        <Link
          href="/en/comer/desayunos"
          className="block bg-white rounded-2xl shadow-md p-5 text-xl font-semibold"
        >
          ☕ Breakfast
        </Link>

        <Link
          href="/en/comer/restaurantes"
          className="block bg-white rounded-2xl shadow-md p-5 text-xl font-semibold"
        >
          🍽️ Restaurants
        </Link>

        <Link
          href="/en/comer/sidrerias"
          className="block bg-white rounded-2xl shadow-md p-5 text-xl font-semibold"
        >
          🍺 cider houses
        </Link>

        <Link
          href="/en/comer/takeaway"
          className="block bg-white rounded-2xl shadow-md p-5 text-xl font-semibold"
        >
          🥡 Take away
        </Link>

      </div>
      <Link
  href="/en"
  className="block mt-10 mx-auto max-w-md bg-slate-800 text-white text-center py-4 rounded-2xl font-semibold hover:bg-slate-900 transition"
>
  ← Back to home
</Link>

    </main>
  );
}