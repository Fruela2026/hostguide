import Link from "next/link";

export default function ApartamentoPage() {
  return (
    <main className="min-h-screen bg-slate-100 p-6">
      <div className="max-w-md mx-auto">

        <h1 className="text-4xl font-bold">
          🏡 El apartamento
        </h1>

        <p className="text-gray-600 mt-2">
          Todo lo que necesitas durante tu estancia.
        </p>

        <div className="mt-8 space-y-4">

          <div className="bg-white rounded-2xl shadow p-5">
            👥 <strong>Capacidad</strong>
            <p className="text-gray-600 mt-2">
              Hasta 3 huéspedes.
            </p>
          </div>

          <div className="bg-white rounded-2xl shadow p-5">
            🚗 <strong>Parking privado</strong>
            <p className="text-gray-600 mt-2">
              El apartamento dispone de plaza de aparcamiento privada.
            </p>
          </div>

          <div className="bg-white rounded-2xl shadow p-5">
            ☕ <strong>Cafetera</strong>
            <p className="text-gray-600 mt-2">
              Cafetera italiana y cafetera Krups.
            </p>
          </div>

          <div className="bg-white rounded-2xl shadow p-5">
            🕔 <strong>Check-in</strong>
            <p className="text-gray-600 mt-2">
              A partir de las 17:00.
            </p>
          </div>

          <div className="bg-white rounded-2xl shadow p-5">
            🕚 <strong>Check-out</strong>
            <p className="text-gray-600 mt-2">
              Antes de las 11:00.
            </p>
          </div>

        </div>

        <Link
          href="/guia"
          className="block mt-8 bg-blue-600 text-white text-center py-4 rounded-2xl font-semibold hover:bg-blue-700"
        >
          ← Volver a la guía
        </Link>

      </div>
    </main>
  );
}