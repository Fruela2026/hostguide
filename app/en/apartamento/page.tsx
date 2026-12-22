
import Image from "next/image";
import Link from "next/link";
import { apartamento } from "../../../data/apartamento";

export default function ApartamentoPage() {
  return (
    <main className="min-h-screen bg-slate-100">
      <div className="max-w-md mx-auto bg-slate-100">

        {/* MAIN PHOTO */}

        <div className="relative w-full h-56 overflow-hidden rounded-b-3xl">
          <Image
            src="/images/SALON.jpeg"
            alt="Living room of the apartment"
            fill
            priority
            className="object-cover"
          />
        </div>

        {/* CONTENT */}

        <div className="p-4">

          {/* TITLE */}

          <h1 className="text-3xl font-bold text-slate-800">
            🏠 {apartamento.nombre}
          </h1>

          <p className="mt-2 text-sm text-gray-500">
            Your accommodation in {apartamento.ciudad}
          </p>

          {/* MAIN INFORMATION */}

          <div className="grid grid-cols-2 gap-3 mt-6">

            {/* ADDRESS */}

            <div className="bg-white rounded-2xl shadow-sm p-4">
              <h2 className="font-semibold text-base text-slate-800">
                📍 Address
              </h2>
              <p className="mt-2 text-sm text-gray-600">
                Calle Fruela 14, 2º C
              </p>
            </div>

            {/* CAPACITY */}

            <div className="bg-white rounded-2xl shadow-sm p-4">
              <h2 className="font-semibold text-base text-slate-800">
                👥 Maximum capacity
              </h2>
              <p className="mt-2 text-sm text-gray-600">
                Maximum 3 guests. All guests must be registered with the authorities.
              </p>
            </div>

          </div>

          {/* CHECK-IN / CHECK-OUT */}

          <div className="bg-white rounded-2xl shadow-sm p-4 mt-3">
            <h2 className="font-semibold text-base text-slate-800">
              🕐 Check-in / Check-out
            </h2>
            <p className="mt-2 text-sm text-gray-600">
              Check-in: from 5:00 pm
            </p>
            <p className="mt-1 text-sm text-gray-600">
              Check-out: before 11:00 am
            </p>
          </div>

          {/* CONTACT */}

          <div className="bg-white rounded-2xl shadow-sm p-4 mt-3">
            <h2 className="font-semibold text-base text-slate-800">
              💬 Contact
            </h2>
            <p className="mt-2 text-sm text-gray-600">
              Through the chat on the booking platform.
            </p>
          </div>

          {/* GOOGLE MAPS */}

          <a
            href="https://www.google.com/maps/search/?api=1&query=Calle+Fruela+14+Oviedo"
            target="_blank"
            rel="noopener noreferrer"
            className="block mt-4 rounded-2xl bg-slate-700 py-3 px-4 text-center text-white font-semibold hover:bg-slate-800 transition"
          >
            📍 Get directions with Google Maps
          </a>

          {/* GOOGLE MAPS WARNING */}

          <div className="mt-5 bg-white border border-red-200 rounded-2xl shadow-sm p-4">

            <h2 className="text-lg font-bold text-red-700">
              ⚠️ IMPORTANT: GOOGLE MAPS ERROR
            </h2>

            <p className="mt-3 text-sm text-gray-700 leading-relaxed">
              Google Maps makes an error when directing you to the apartment's address. It assumes that the street is restricted to authorised access because there is a sign at the entrance indicating this, and it therefore directs you to a nearby car park.
            </p>

            <p className="mt-3 text-sm text-gray-700 leading-relaxed">
              Guests are allowed to access the street, so please do not follow Google Maps directions. Once you have gone down Calle Marqués de Santacruz, you can turn directly right, as shown by the red arrow in the image, and avoid taking the detour marked in green.
            </p>

            <div className="mt-4 overflow-hidden rounded-xl">
              <Image
                src="/images/google-maps-error.jpg.jpeg"
                alt="Incorrect Google Maps directions"
                width={800}
                height={600}
                className="w-full h-auto object-cover"
              />
            </div>

            <div className="mt-4 overflow-hidden rounded-xl">
              <Image
                src="/images/google-maps-ruta-correcta.jpg.jpeg"
                alt="Correct route to the apartment"
                width={800}
                height={600}
                className="w-full h-auto object-cover"
              />
            </div>

          </div>

          {/* HOW TO ACCESS */}

          <div className="mt-10">

            <h2 className="text-2xl font-bold text-slate-800">
              🔑 How to access the apartment
            </h2>

            {/* POINT 1 */}

            <div className="mt-7">

              <h3 className="text-lg font-bold text-slate-800">
                1. Arrival at the apartment
              </h3>

              <p className="mt-2 text-sm text-gray-600 leading-relaxed">
                The building is located at{" "}
                <strong>Calle Fruela, number 14</strong>. It is
                right next to a supermarket
                called <strong>PrimaPrix</strong>, as shown in
                the following image.
              </p>

              <div className="mt-4 overflow-hidden rounded-2xl">
                <Image
                  src="/images/llegada.jpeg"
                  alt="Arrival at the apartment"
                  width={800}
                  height={600}
                  className="w-full h-auto object-cover"
                />
              </div>

            </div>

            {/* POINT 2 */}

            <div className="mt-8">

              <h3 className="text-lg font-bold text-slate-800">
                2. Entrance to the building
              </h3>

              <p className="mt-2 text-sm text-gray-600 leading-relaxed">
                Once you are in front of the building entrance,
                contact me through the chat on the booking platform
                and I will open the door remotely.
              </p>

              <p className="mt-3 text-sm text-gray-600 leading-relaxed">
                Once inside the building, go up the stairs and enter through the door on the left.
              </p>

              <div className="mt-4 overflow-hidden rounded-2xl">
                <Image
                  src="/images/entrada-edificio-1.jpg"
                  alt="Building entrance"
                  width={800}
                  height={600}
                  className="w-full h-auto object-cover"
                />
              </div>

              <p className="mt-4 text-sm text-gray-600 leading-relaxed">
                After passing through that door, you will find a lift
                on the left. However, I recommend using the one further
                back, also on the left, as it will take you more
                directly to the apartment.
              </p>

              <p className="mt-3 text-sm text-gray-600 leading-relaxed">
                <strong>Go up to the second floor.</strong>
              </p>

              <div className="mt-4 overflow-hidden rounded-2xl">
                <Image
                  src="/images/entrada-edificio-2.jpeg"
                  alt="Lift and access to the second floor"
                  width={800}
                  height={600}
                  className="w-full h-auto object-cover"
                />
              </div>

            </div>

            {/* POINT 3 */}

            <div className="mt-8">

              <h3 className="text-lg font-bold text-slate-800">
                3. Access to the apartment
              </h3>

              <p className="mt-2 text-sm text-gray-600 leading-relaxed">
                The apartment is <strong>2C</strong> and is identified
                by a blue sign with the{" "}
                <strong>VUT</strong> licence, located in the upper
                left part of the door.
              </p>

              <div className="mt-4 overflow-hidden rounded-2xl">
                <Image
                  src="/images/puerta-apartamento-1.jpeg"
                  alt="Door to apartment 2C"
                  width={800}
                  height={600}
                  className="w-full h-auto object-cover"
                />
              </div>

              <p className="mt-4 text-sm text-gray-600 leading-relaxed">
                Once you have located the door, write to me again
                through the chat on the booking platform and I will
                also open it remotely.
              </p>

              <div className="mt-4 overflow-hidden rounded-2xl">
                <Image
                  src="/images/puerta-apartamento-2.jpeg"
                  alt="Access to the apartment door"
                  width={800}
                  height={600}
                  className="w-full h-auto object-cover"
                />
              </div>

            </div>

            {/* POINT 4 */}

            <div className="mt-8">

              <h3 className="text-lg font-bold text-slate-800">
                4. Inside the apartment
              </h3>

              <p className="mt-2 text-sm text-gray-600 leading-relaxed">
                Once inside you will find{" "}
                <strong>two sets of keys</strong> on the dining room
                table, in the living room. Each set of keys consists
                of one key for access to the building and another key
                for the apartment door.
              </p>

              <p className="mt-3 text-sm text-gray-600 leading-relaxed">
                You will also find the{" "}
                <strong>parking access key</strong> there,
                in case you are going to use the parking
                (upon request).
              </p>

            </div>

          </div>

          {/* BACK TO HOME */}

          <Link
            href="/en"
            className="block mt-10 rounded-2xl bg-slate-700 py-3 text-center text-white font-semibold hover:bg-slate-800 transition"
          >
            ← Back to home
          </Link>

        </div>
      </div>
    </main>
  );
}
