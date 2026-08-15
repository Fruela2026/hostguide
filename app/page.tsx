import Image from "next/image";
import Link from "next/link";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-slate-100">

      {/* ========================= */}
      {/* HERO */}
      {/* ========================= */}

      <section className="relative h-[460px]">

        <Image
          src="/images/hero.jpg"
          alt="La Llariega de Fruela"
          fill
          priority
          className="object-cover"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

        {/* Selector de idioma */}
        <div className="absolute top-6 right-6 z-10">
          <div className="bg-white/90 backdrop-blur rounded-full px-4 py-2 shadow-lg flex items-center gap-3">
          <span className="mr-3 font-semibold text-gray-700">
  🌐 Change language
</span>

            <Link
              href="/"
              className="font-bold text-red-600 hover:text-red-700"
            >
              ES
            </Link>

            <span className="text-gray-400">|</span>

            <Link
              href="/en"
              className="font-bold text-blue-600 hover:text-blue-700"
            >
              EN
            </Link>

          </div>
        </div>

        {/* Título */}
        <div className="absolute bottom-12 left-0 right-0 px-8 text-center text-white">

          <h1 className="text-5xl font-bold drop-shadow-lg">
            🏠 La Llariega de Fruela
          </h1>

          <p className="mt-4 text-xl drop-shadow">
            Su guía para descubrir Oviedo y Asturias
          </p>

        </div>

      </section>


      {/* ========================= */}
      {/* CONTENIDO PRINCIPAL */}
      {/* ========================= */}

      <div className="max-w-md mx-auto px-5 mt-8 pb-10">


        {/* ========================= */}
        {/* BIENVENIDA */}
        {/* ========================= */}

        <div className="bg-white rounded-3xl shadow-xl p-6">

          <h2 className="text-3xl font-bold text-slate-800">
            👋 ¡Bienvenido!
          </h2>

          <p className="mt-4 text-gray-600 leading-relaxed">
            Esperamos que disfrute de su estancia en{" "}
            <strong>La Llariega de Fruela</strong>.
            En esta guía encontrará toda la información que necesite para acceder al apartamento y disfrutar de su estancia, además de
            nuestras recomendaciones para descubrir Oviedo y Asturias.
          </p>

        </div>


        {/* ========================= */}
        {/* ACCESOS PRINCIPALES */}
        {/* ========================= */}

        <div className="mt-6 space-y-4">


          {/* APARTAMENTO */}

          <Link
            href="/apartamento"
            className="block rounded-3xl bg-slate-800 p-6 text-white shadow-lg hover:bg-slate-700 transition"
          >

            <div className="flex items-center justify-between gap-4">

              <div className="flex-1">

                <h3 className="text-2xl font-bold flex items-center gap-3">

                  <span className="text-4xl shrink-0">
                    🏠
                  </span>

                  <span>
                    Cómo acceder al apartamento
                  </span>

                </h3>

                <p className="mt-3 text-slate-200 leading-relaxed">
                  Instrucciones para llegar y acceder al apartamento.
                </p>

              </div>

              <div className="text-4xl shrink-0">
                →
              </div>

            </div>

          </Link>


          {/* PARKING */}

          <Link
            href="/parking"
            className="block rounded-3xl bg-slate-700 p-6 text-white shadow-lg hover:bg-slate-600 transition"
          >

            <div className="flex items-center justify-between gap-4">

              <div className="flex-1">

                <h3 className="text-2xl font-bold flex items-center gap-3">

                  <span className="text-4xl shrink-0">
                    🚗
                  </span>

                  <span>
                    Parking
                  </span>

                </h3>

                <p className="mt-3 text-slate-200 leading-relaxed">
                  Instrucciones para acceder al parking (disponible bajo petición previa).
                </p>

              </div>

              <div className="text-4xl shrink-0">
                →
              </div>

            </div>

          </Link>


          {/* ========================= */}
          {/* WIFI + TRANSPORTE */}
          {/* ========================= */}

          <div className="grid grid-cols-2 gap-3">

            <Link
              href="/wifi"
              className="bg-white rounded-2xl shadow-md p-5 text-center hover:shadow-lg transition"
            >

              <div className="text-3xl">
                📶
              </div>

              <p className="mt-2 text-sm font-semibold text-slate-800">
                WiFi
              </p>

            </Link>


            <Link
              href="/transporte"
              className="bg-white rounded-2xl shadow-md p-5 text-center hover:shadow-lg transition"
            >

              <div className="text-3xl">
                🚌
              </div>

              <p className="mt-2 text-sm font-semibold text-slate-800">
                Transporte
              </p>

            </Link>

          </div>

        </div>


        {/* ========================= */}
        {/* MENÚ PRINCIPAL */}
        {/* ========================= */}

        <div className="mt-8 space-y-4">


          {/* ========================= */}
          {/* DÓNDE COMER */}
          {/* ========================= */}

          <Link
            href="/comer"
            className="block rounded-3xl bg-orange-50 border-2 border-orange-200 p-6 shadow-md hover:shadow-xl transition"
          >

            <div className="flex items-center justify-between">

              <div>

                <h3 className="text-2xl font-bold text-slate-800">
                  🍽️ Dónde comer
                </h3>

                <p className="mt-2 text-gray-600">
                  Restaurantes, sidrerías, desayunos y comida para llevar.
                </p>

              </div>

              <div className="text-3xl">
                →
              </div>

            </div>

          </Link>


          {/* ========================= */}
          {/* QUÉ VER */}
          {/* ========================= */}

          <Link
            href="/ver"
            className="block rounded-3xl bg-blue-50 border-2 border-blue-200 p-6 shadow-md hover:shadow-xl transition"
          >

            <div className="flex items-center justify-between">

              <div>

                <h3 className="text-2xl font-bold text-slate-800">
                  👀 Qué ver
                </h3>

                <p className="mt-2 text-gray-600">
                  Los lugares imprescindibles de Oviedo.
                </p>

              </div>

              <div className="text-3xl">
                →
              </div>

            </div>

          </Link>


          {/* ========================= */}
          {/* EXCURSIONES */}
          {/* ========================= */}

          <Link
            href="/excursiones"
            className="block rounded-3xl bg-green-50 border-2 border-green-200 p-6 shadow-md hover:shadow-xl transition"
          >

            <div className="flex items-center justify-between">

              <div>

                <h3 className="text-2xl font-bold text-slate-800">
                  🥾 Excursiones
                </h3>

                <p className="mt-2 text-gray-600">
                  Descubre los rincones más bonitos de Asturias.
                </p>

              </div>

              <div className="text-3xl">
                →
              </div>

            </div>

          </Link>


          {/* ========================= */}
          {/* SUPERMERCADOS */}
          {/* ========================= */}

          <Link
            href="/supermercados"
            className="block rounded-3xl bg-yellow-50 border-2 border-yellow-200 p-6 shadow-md hover:shadow-xl transition"
          >

            <div className="flex items-center justify-between">

              <div>

                <h3 className="text-2xl font-bold text-slate-800">
                  🛒 Supermercados
                </h3>

                <p className="mt-2 text-gray-600">
                  Todo lo que pueda necesitar durante su estancia.
                </p>

              </div>

              <div className="text-3xl">
                →
              </div>

            </div>

          </Link>


          {/* ========================= */}
          {/* INFORMACIÓN ÚTIL */}
          {/* ========================= */}

          <Link
            href="/informacion"
            className="block rounded-3xl bg-red-50 border-2 border-red-200 p-6 shadow-md hover:shadow-xl transition"
          >

            <div className="flex items-center justify-between">

              <div>

                <h3 className="text-2xl font-bold text-slate-800">
                  ℹ️ Información útil
                </h3>

                <p className="mt-2 text-gray-600">
                  Hospitales, farmacias, urgencias y teléfonos de interés.
                </p>

              </div>

              <div className="text-3xl">
                →
              </div>

            </div>

          </Link>


        </div>


        {/* ========================= */}
        {/* PIE */}
        {/* ========================= */}

        <div className="text-center mt-10 pb-4">

          <p className="text-sm text-gray-500">
            La Llariega de Fruela
          </p>

          <p className="text-xs text-gray-400 mt-1">
            Oviedo · Asturias
          </p>

        </div>

      </div>

    </main>
  );
}