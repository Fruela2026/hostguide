import Image from "next/image";
import Link from "next/link";
import { apartamento } from "../../data/apartamento";

export default function ApartamentoPage() {
  return (
    <main className="min-h-screen bg-slate-100">
      <div className="max-w-md mx-auto">

        {/* Foto */}
        <div className="relative h-44 w-full overflow-hidden rounded-b-3xl">
          <Image
            src="/images/salon.jpeg"
            alt="La Llariega de Fruela"
            fill
            priority
            className="object-cover"
          />
        </div>

        {/* Contenido */}
        <div className="p-6">

          <h1 className="text-3xl font-bold">
            🏡 {apartamento.nombre}
          </h1>

          <p className="text-gray-500 mt-2">
            Tu hogar en {apartamento.ciudad}
          </p>

          <div className="mt-8 space-y-4">

            <div className="bg-white rounded-2xl shadow-md p-5">
              <h2 className="font-semibold text-lg">👥 Capacidad</h2>
              <p className="mt-2 text-gray-600">
                No están permitidos más de {apartamento.huespedes} huéspedes. Todas las personas alojadas deben estar debidamente registradas.
              </p>
            </div>

            <div className="bg-white rounded-2xl shadow-md p-5">
              <h2 className="font-semibold text-lg">🚗 Parking</h2>
              <p className="mt-2 text-gray-600">
                Plaza de parking privada incluida en el precio.
               
              Dirección: Calle Rosal a la altura del número 50.
              
              </p>
            </div>

            <div className="bg-white rounded-2xl shadow-md p-5">
              <h2 className="font-semibold text-lg">🕔 Check-in</h2>
              <p className="mt-2 text-gray-600">
                A partir de las {apartamento.checkIn}h flexibilizando dependiendo de la disponibilidad del apartamento.
              </p>
            </div>

            <div className="bg-white rounded-2xl shadow-md p-5">
              <h2 className="font-semibold text-lg">🕚 Check-out</h2>
              <p className="mt-2 text-gray-600">
                Antes de las {apartamento.checkOut}h.
              </p>
            </div>

            <div className="bg-white rounded-2xl shadow-md p-5">
              <h2 className="font-semibold text-lg">📍 Dirección</h2>
              <p className="mt-2 text-gray-600">
                {apartamento.direccion}, {apartamento.ciudad}
              </p>
            </div>

          </div>

          <Link
            href="/"
            className="block mt-8 rounded-2xl bg-slate-600 py-4 text-center text-white font-semibold hover:bg-blue-700 transition"
          >
            ← Volver al inicio
          </Link>

        </div>
      </div>
    </main>
  );
}