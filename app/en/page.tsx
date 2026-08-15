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

        {/* Language selector */}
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

        {/* Title */}
        <div className="absolute bottom-12 left-0 right-0 px-8 text-center text-white">

          <h1 className="text-5xl font-bold drop-shadow-lg">
            🏠 La Llariega de Fruela
          </h1>

          <p className="mt-4 text-xl drop-shadow">
            Your guide to discovering Oviedo and Asturias
          </p>

        </div>

      </section>


      {/* ========================= */}
      {/* MAIN CONTENT */}
      {/* ========================= */}

      <div className="max-w-md mx-auto px-5 mt-8 pb-10">


        {/* ========================= */}
        {/* WELCOME */}
        {/* ========================= */}

        <div className="bg-white rounded-3xl shadow-xl p-6">

          <h2 className="text-3xl font-bold text-slate-800">
            👋 Welcome!
          </h2>

          <p className="mt-4 text-gray-600 leading-relaxed">
            We hope you enjoy your stay at{" "}
            <strong>La Llariega de Fruela</strong>.
            In this guide, you´ll find all the information you need to access the apartment and
            make the most of your stay, as well as our recommendations for discovering Oviedo and Asturias.
            .
          </p>

        </div>


        {/* ========================= */}
        {/* MAIN ACCESS */}
        {/* ========================= */}

        <div className="mt-6 space-y-4">


          {/* APARTMENT */}

          <Link
            href="/en/apartamento"
            className="block rounded-3xl bg-slate-800 p-6 text-white shadow-lg hover:bg-slate-700 transition"
          >

            <div className="flex items-center justify-between gap-4">

              <div className="flex-1">

                <h3 className="text-2xl font-bold flex items-center gap-3">

                  <span className="text-4xl shrink-0">
                    🏠
                  </span>

                  <span>
                    How to access the apartment
                  </span>

                </h3>

                <p className="mt-3 text-slate-200 leading-relaxed">
                  Instructions for getting to and accessing the apartment.
                </p>

              </div>

              <div className="text-4xl shrink-0">
                →
              </div>

            </div>

          </Link>


          {/* PARKING */}

          <Link
            href="/en/parking"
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
                  Information and instructions for accessing the parking area (available upon request before arrival).
                </p>

              </div>

              <div className="text-4xl shrink-0">
                →
              </div>

            </div>

          </Link>


          {/* ========================= */}
          {/* WIFI + TRANSPORT */}
          {/* ========================= */}

          <div className="grid grid-cols-2 gap-3">

            <Link
              href="/en/wifi"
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
              href="/en/transporte"
              className="bg-white rounded-2xl shadow-md p-5 text-center hover:shadow-lg transition"
            >

              <div className="text-3xl">
                🚌
              </div>

              <p className="mt-2 text-sm font-semibold text-slate-800">
                Transport
              </p>

            </Link>

          </div>

        </div>


        {/* ========================= */}
        {/* MAIN MENU */}
        {/* ========================= */}

        <div className="mt-8 space-y-4">


          {/* ========================= */}
          {/* WHERE TO EAT */}
          {/* ========================= */}

          <Link
            href="/en/comer"
            className="block rounded-3xl bg-orange-50 border-2 border-orange-200 p-6 shadow-md hover:shadow-xl transition"
          >

            <div className="flex items-center justify-between">

              <div>

                <h3 className="text-2xl font-bold text-slate-800">
                  🍽️ Where to eat
                </h3>

                <p className="mt-2 text-gray-600">
                  Restaurants, cider houses, breakfast and takeaway food.
                </p>

              </div>

              <div className="text-3xl">
                →
              </div>

            </div>

          </Link>


          {/* ========================= */}
          {/* WHAT TO SEE */}
          {/* ========================= */}

          <Link
            href="/en/ver"
            className="block rounded-3xl bg-blue-50 border-2 border-blue-200 p-6 shadow-md hover:shadow-xl transition"
          >

            <div className="flex items-center justify-between">

              <div>

                <h3 className="text-2xl font-bold text-slate-800">
                  👀 What to see
                </h3>

                <p className="mt-2 text-gray-600">
                  The must-see places in Oviedo.
                </p>

              </div>

              <div className="text-3xl">
                →
              </div>

            </div>

          </Link>


          {/* ========================= */}
          {/* EXCURSIONS */}
          {/* ========================= */}

          <Link
            href="/en/excursiones"
            className="block rounded-3xl bg-green-50 border-2 border-green-200 p-6 shadow-md hover:shadow-xl transition"
          >

            <div className="flex items-center justify-between">

              <div>

                <h3 className="text-2xl font-bold text-slate-800">
                  🥾 Excursions
                </h3>

                <p className="mt-2 text-gray-600">
                  Discover the most beautiful spots in Asturias.
                </p>

              </div>

              <div className="text-3xl">
                →
              </div>

            </div>

          </Link>


          {/* ========================= */}
          {/* SUPERMARKETS */}
          {/* ========================= */}

          <Link
            href="/en/supermercados"
            className="block rounded-3xl bg-yellow-50 border-2 border-yellow-200 p-6 shadow-md hover:shadow-xl transition"
          >

            <div className="flex items-center justify-between">

              <div>

                <h3 className="text-2xl font-bold text-slate-800">
                  🛒 Supermarkets
                </h3>

                <p className="mt-2 text-gray-600">
                  Everything you may need during your stay.
                </p>

              </div>

              <div className="text-3xl">
                →
              </div>

            </div>

          </Link>


          {/* ========================= */}
          {/* USEFUL INFORMATION */}
          {/* ========================= */}

          <Link
            href="/en/informacion"
            className="block rounded-3xl bg-red-50 border-2 border-red-200 p-6 shadow-md hover:shadow-xl transition"
          >

            <div className="flex items-center justify-between">

              <div>

                <h3 className="text-2xl font-bold text-slate-800">
                  ℹ️ Useful information
                </h3>

                <p className="mt-2 text-gray-600">
                  Hospitals, pharmacies, emergencies and useful phone numbers.
                </p>

              </div>

              <div className="text-3xl">
                →
              </div>

            </div>

          </Link>


        </div>


        {/* ========================= */}
        {/* FOOTER */}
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