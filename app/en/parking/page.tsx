import Image from "next/image";
import Link from "next/link";

export default function ParkingPage() {
  return (
    <main className="min-h-screen bg-slate-100">
      <div className="max-w-md mx-auto px-6 py-8">

        <h1 className="text-4xl font-bold text-center">
          🚗 Private Parking
        </h1>

        <p className="text-gray-600 mt-3 mb-8">
          The apartment includes a private parking space located in a nearby street. Follow these steps to reach it easily.
        </p>

        {/* TARJETA 1 */}

        <div className="bg-white rounded-3xl shadow-lg overflow-hidden mb-8">

          <Image
            src="/images/parking-entrada.jpeg"
            alt="Entrada del parking"
            width={900}
            height={600}
            className="w-full h-auto"
          />

          <div className="p-6">

            <h2 className="text-2xl font-bold">
              1. Parking entrance
            </h2>

            <p className="mt-4 text-gray-600 leading-7">
              The garage entrance is on Calle Rosal, near number 50.
The entrance gate has a green graffiti painted on it.
            </p>

          </div>

        </div>

        {/* TARJETA 2 */}

        <div className="bg-white rounded-3xl shadow-lg overflow-hidden mb-8">

          <Image
            src="/images/parking-llave-entrada.jpeg"
            alt="Entrance key"
            width={900}
            height={600}
            className="w-full h-auto"
          />

          <div className="p-6">

            <h2 className="text-2xl font-bold">
              2. Open the door
            </h2>

            <p className="mt-4 text-gray-600 leading-7">
              Insert the key into the lock located on the left side of the entrance door and turn it until the door starts to open. Always wait until the door is fully open before entering.
            </p>

          </div>

        </div>

        {/* TARJETA 3 */}

        <div className="bg-white rounded-3xl shadow-lg overflow-hidden mb-8">

          <Image
            src="/images/parking-acceso.jpeg"
            alt="Interior access"
            width={900}
            height={600}
            className="w-full h-auto"
          />

          <div className="p-6">

            <h2 className="text-2xl font-bold">
              3. interior Access
            </h2>

            <p className="mt-4 text-gray-600 leading-7">
              Once inside the garage, drive slowly along the corridor until you reach the parking space reserved for the apartment. You will find it on the left as soon as you enter the parking area. It is space number 29.
            </p>

          </div>

        </div>
                {/* TARJETA 4 */}

        <div className="bg-white rounded-3xl shadow-lg overflow-hidden mb-8">

          <Image
            src="/images/parking-plaza.jpeg"
            alt="Parking space"
            width={900}
            height={600}
            className="w-full h-auto"
          />

          <div className="p-6">

            <h2 className="text-2xl font-bold">
              4. Your parking space
            </h2>

            <p className="mt-4 text-gray-600 leading-7">
              This is the parking space reserved for the apartment, number 29. You may use it throughout your stay.
            </p>

          </div>

        </div>

        {/* TARJETA 5 */}

        <div className="bg-white rounded-3xl shadow-lg overflow-hidden mb-8">

          <Image
            src="/images/parking-llave-salida.jpeg"
            alt="Exit key"
            width={900}
            height={600}
            className="w-full h-auto"
          />

          <div className="p-6">

            <h2 className="text-2xl font-bold">
              5. Garaje exit
            </h2>

            <p className="mt-4 text-gray-600 leading-7">
              To open the garage door when leaving, insert the key into the lock located on the left side before the exit door. Wait until the garage door is fully open before driving out onto the street.
              IMPORTANT NOTE: There is no pedestrian entrance to the parking area. The exit is through the same place used to enter by car. The access key also opens the gate door for pedestrian access.
            </p>

          </div>

        </div>

        <a
          href="https://www.google.com/maps/place/C.+Rosal,+50,+33009+Oviedo,+Asturias/"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center bg-blue-600 text-white px-6 py-4 rounded-2xl font-semibold hover:bg-blue-700 transition"
        >
          📍 Open parking location in Google Maps
        </a>

        <Link
          href="/en"
          className="block mt-5 bg-slate-800 text-white text-center py-4 rounded-2xl font-semibold hover:bg-slate-900 transition"
        >
          ← Back to home
        </Link>

      </div>
    </main>
  );
}