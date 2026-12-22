
import Image from "next/image";
import Link from "next/link";

export default function ParkingPage() {
  return (
    <main className="min-h-screen bg-slate-100">
      <div className="max-w-md mx-auto px-6 py-8">

        <h1 className="text-4xl font-bold text-center">
          🚗 Private parking
        </h1>

        <p className="text-gray-600 mt-3 mb-8">
          The apartment has a private parking space located on a nearby
          street perpendicular to the apartment. Please follow these
          steps to access it without any problems.
        </p>

        {/* IMPORTANT GOOGLE MAPS WARNING */}

        <div className="bg-white rounded-3xl shadow-lg overflow-hidden mb-8">

          <div className="p-6">

            <h2 className="text-2xl font-bold text-red-700">
              ⚠️ IMPORTANT: GOOGLE MAPS ERROR
            </h2>

            <p className="mt-4 text-gray-700 leading-7">
              Google Maps makes an error when directing you to the
              apartment's address. It assumes that the street is
              restricted to authorised access because there is a sign
              at the entrance indicating this, and it therefore directs
              you to a nearby car park.
            </p>

            <p className="mt-3 text-gray-700 leading-7">
              Guests are allowed to access the street, so please do not
              follow Google Maps directions. Once you have gone down
              Calle Marqués de Santacruz, you can turn directly right,
              as shown by the red arrow in the image, and avoid taking
              the detour marked in green.
            </p>

          </div>

          <Image
            src="/images/google-maps-error.jpg.jpeg"
            alt="Incorrect Google Maps directions"
            width={800}
            height={600}
            className="w-full h-auto object-cover"
          />

          <Image
            src="/images/google-maps-ruta-correcta.jpg.jpeg"
            alt="Correct route to the apartment"
            width={800}
            height={600}
            className="w-full h-auto object-cover"
          />

        </div>

        {/* STEP 1 */}

        <div className="bg-white rounded-3xl shadow-lg overflow-hidden mb-8">

          <div className="p-6">

            <h2 className="text-2xl font-bold">
              1. Before going to the parking garage
            </h2>

            <p className="mt-4 text-gray-600 leading-7">
              Before accessing the parking garage, you first need to
              collect the key from the apartment. Calle Fruela is a very
              central street and there is very little space to park.
              We recommend parking on the pavement, as shown in the photo.
              The blue dot indicates where you can park and the red dot
              shows the location of the apartment.
              <br /><br />
              IMPORTANT: You must park exactly as shown in the image.
              Never drive into this pedestrian street, as there are
              cameras and you may receive a fine.
            </p>

          </div>

          <Image
            src="/images/parking-antes-de-ir.jpg"
            alt="Location of the apartment and recommended parking area"
            width={900}
            height={600}
            className="w-full h-auto"
          />

        </div>

        {/* STEP 2 */}

        <div className="bg-white rounded-3xl shadow-lg overflow-hidden mb-8">

          <div className="p-6">

            <h2 className="text-2xl font-bold">
              2. Collecting the keys
            </h2>

            <p className="mt-4 text-gray-600 leading-7">
              I will leave the parking key on the dining table, together
              with the other keys. You can identify it by the red sticker.
              Once you have collected it, you can go back to your car
              and drive to the parking garage.
            </p>

          </div>

          <Image
            src="/images/parking-llaves.jpg"
            alt="Parking key with a red sticker"
            width={900}
            height={600}
            className="w-full h-auto"
          />

        </div>

        {/* STEP 3 */}

        <div className="bg-white rounded-3xl shadow-lg overflow-hidden mb-8">

          <div className="p-6">

            <h2 className="text-2xl font-bold">
              3. Parking entrance
            </h2>

            <p className="mt-4 text-gray-600 leading-7">
              The garage entrance is on Calle Rosal, near number 50.
              The entrance gate has a green graffiti design painted on it.
            </p>

          </div>

          <Image
            src="/images/parking-entrada.jpeg"
            alt="Parking entrance"
            width={900}
            height={600}
            className="w-full h-auto"
          />

        </div>

        {/* STEP 4 */}

        <div className="bg-white rounded-3xl shadow-lg overflow-hidden mb-8">

          <div className="p-6">

            <h2 className="text-2xl font-bold">
              4. Opening the gate
            </h2>

            <p className="mt-4 text-gray-600 leading-7">
              Insert the key into the lock located on the left-hand side
              of the entrance gate and turn it until the gate starts to
              open. Always wait until it is completely open before
              driving in.
            </p>

          </div>

          <Image
            src="/images/parking-llave-entrada.jpeg"
            alt="Entrance key"
            width={900}
            height={600}
            className="w-full h-auto"
          />

        </div>

        {/* STEP 5 */}

        <div className="bg-white rounded-3xl shadow-lg overflow-hidden mb-8">

          <div className="p-6">

            <h2 className="text-2xl font-bold">
              5. Inside the garage
            </h2>

            <p className="mt-4 text-gray-600 leading-7">
              Once inside the garage, drive slowly along the corridor
              until you reach the parking space reserved for the
              apartment. You will find it as soon as you reach the
              parking area, on your left. It is number 29.
            </p>

          </div>

          <Image
            src="/images/parking-acceso.jpeg"
            alt="Access inside the garage"
            width={900}
            height={600}
            className="w-full h-auto"
          />

        </div>

        {/* STEP 6 */}

        <div className="bg-white rounded-3xl shadow-lg overflow-hidden mb-8">

          <div className="p-6">

            <h2 className="text-2xl font-bold">
              6. Your parking space
            </h2>

            <p className="mt-4 text-gray-600 leading-7">
              This is the parking space reserved for the apartment,
              number 29. You can use it throughout your stay.
            </p>

          </div>

          <Image
            src="/images/parking-plaza.jpeg"
            alt="Private parking space"
            width={900}
            height={600}
            className="w-full h-auto"
          />

        </div>

        {/* STEP 7 */}

        <div className="bg-white rounded-3xl shadow-lg overflow-hidden mb-8">

          <div className="p-6">

            <h2 className="text-2xl font-bold">
              7. Leaving the garage
            </h2>

            <p className="mt-4 text-gray-600 leading-7">
              To leave the garage, insert the key into the lock located
              on the left-hand side before the exit gate. Wait until the
              gate is completely open before driving out onto the street.
              <br /><br />
              IMPORTANT NOTE: There is no separate pedestrian entrance
              to the parking garage. You must use the same entrance and
              exit as cars. The entrance key also opens the gate if you
              need to enter on foot.
            </p>

          </div>

          <Image
            src="/images/parking-llave-salida.jpeg"
            alt="Exit key"
            width={900}
            height={600}
            className="w-full h-auto"
          />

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
          ← Back to the guide
        </Link>

      </div>
    </main>
  );
}
