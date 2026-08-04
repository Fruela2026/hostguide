import Image from "next/image";
import Link from "next/link";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-slate-100">

      {/* HERO */}

      <section className="relative h-[460px]">

        <Image
          src="/images/hero.jpg"
          alt="La Llariega de Fruela"
          fill
          priority
          className="object-cover"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

        <div className="absolute bottom-12 left-0 right-0 px-8 text-center text-white">

          <h1 className="text-5xl font-bold drop-shadow-lg">
            🏡 La Llariega de Fruela
          </h1>

          <p className="mt-4 text-xl drop-shadow">
            Su guía para descubrir Oviedo y Asturias
          </p>

        </div>

      </section>

      <div className="max-w-md mx-auto px-5 -mt-10 relative z-10">

        <div className="bg-white rounded-3xl shadow-xl p-6">

          <h2 className="text-3xl font-bold text-slate-800">
            👋 ¡Bienvenido!
          </h2>

          <p className="mt-4 text-gray-600 leading-relaxed">
            Esperamos que disfrute de su estancia en
            <strong> La Llariega de Fruela</strong>.
            Hemos preparado esta guía para ayudarle a descubrir
            Oviedo y Asturias con nuestras recomendaciones.
          </p>

        </div>

        <div className="grid grid-cols-3 gap-3 mt-5">

          <Link
            href="/apartamento"
            className="bg-white rounded-2xl shadow-md p-4 text-center hover:shadow-lg transition"
          >
            <div className="text-3xl">🏠</div>
            <p className="mt-2 text-sm font-semibold">
              Apartamento
            </p>
          </Link>

          <Link
            href="/wifi"
            className="bg-white rounded-2xl shadow-md p-4 text-center hover:shadow-lg transition"
          >
            <div className="text-3xl">📶</div>
            <p className="mt-2 text-sm font-semibold">
              WiFi
            </p>
          </Link>

          <Link
            href="/transporte"
            className="bg-white rounded-2xl shadow-md p-4 text-center hover:shadow-lg transition"
          >
            <div className="text-3xl">🚗</div>
            <p className="mt-2 text-sm font-semibold">
              Transporte
            </p>
          </Link>

        </div>
                {/* Menú principal */}

        <div className="mt-8 space-y-4">

          <Link
            href="/comer"
            className="block rounded-3xl bg-orange-50 p-6 shadow-md hover:shadow-xl transition"
          >
            <div className="flex items-center justify-between">

              <div>

                <h3 className="text-2xl font-bold">
                  🍽️ Dónde comer
                </h3>

                <p className="mt-2 text-gray-600">
                  Restaurantes, sidrerías, desayunos y comida para llevar.
                </p>

              </div>

              <div className="text-3xl">→</div>

            </div>
          </Link>

          <Link
            href="/ver"
            className="block rounded-3xl bg-blue-50 p-6 shadow-md hover:shadow-xl transition"
          >
            <div className="flex items-center justify-between">

              <div>

                <h3 className="text-2xl font-bold">
                  📍 Qué ver
                </h3>

                <p className="mt-2 text-gray-600">
                  Los lugares imprescindibles de Oviedo.
                </p>

              </div>

              <div className="text-3xl">→</div>

            </div>
          </Link>

          <Link
            href="/excursiones"
            className="block rounded-3xl bg-green-50 p-6 shadow-md hover:shadow-xl transition"
          >
            <div className="flex items-center justify-between">

              <div>

                <h3 className="text-2xl font-bold">
                  🌄 Excursiones
                </h3>

                <p className="mt-2 text-gray-600">
                  Descubra los rincones más bonitos de Asturias.
                </p>

              </div>

              <div className="text-3xl">→</div>

            </div>
          </Link>
                    <Link
            href="/supermercados"
            className="block rounded-3xl bg-yellow-50 p-6 shadow-md hover:shadow-xl transition"
          >
            <div className="flex items-center justify-between">

              <div>

                <h3 className="text-2xl font-bold">
                  🛒 Supermercados
                </h3>

                <p className="mt-2 text-gray-600">
                  Todo lo que pueda necesitar durante su estancia.
                </p>

              </div>

              <div className="text-3xl">→</div>

            </div>
          </Link>
          <Link
  href="/informacion"
  className="block rounded-3xl bg-red-50 p-6 shadow-md hover:shadow-xl transition"
>
  <div className="flex items-center justify-between">

    <div>

      <h3 className="text-2xl font-bold">
        ☎️ Información útil
      </h3>

      <p className="mt-2 text-gray-600">
        Hospitales, farmacias, urgencias y teléfonos de interés.
      </p>

    </div>

    <div className="text-3xl">→</div>

  </div>
</Link>

        </div>

      </div>

    </main>
  );
}
                  

      

    
  
