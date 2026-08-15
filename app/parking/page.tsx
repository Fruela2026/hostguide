import Image from "next/image";
import Link from "next/link";

export default function ParkingPage() {
  return (
    <main className="min-h-screen bg-slate-100">
      <div className="max-w-md mx-auto px-6 py-8">

        <h1 className="text-4xl font-bold text-center">
          🚗 Parking privado
        </h1>

        <p className="text-gray-600 mt-3 mb-8">
          El apartamento dispone de una plaza de garaje privada situada en 
          una calle perpendicular próxima al apartamento. Siga estos pasos para acceder sin problemas.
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
              1. Entrada al parking
            </h2>

            <p className="mt-4 text-gray-600 leading-7">
              El acceso al garaje está en la calle Rosal a la altura del número 50.
              El portón tiene pintado un grafitti de color verde.
            </p>

          </div>

        </div>

        {/* TARJETA 2 */}

        <div className="bg-white rounded-3xl shadow-lg overflow-hidden mb-8">

          <Image
            src="/images/parking-llave-entrada.jpeg"
            alt="Llave de entrada"
            width={900}
            height={600}
            className="w-full h-auto"
          />

          <div className="p-6">

            <h2 className="text-2xl font-bold">
              2. Abrir la puerta
            </h2>

            <p className="mt-4 text-gray-600 leading-7">
              Introduzca la llave en la cerradura situada al lado izquierdo de la puerta de
              entrada y gírela hasta que la puerta comience a abrirse. Espere
              siempre a que se abra completamente antes de acceder.
            </p>

          </div>

        </div>

        {/* TARJETA 3 */}

        <div className="bg-white rounded-3xl shadow-lg overflow-hidden mb-8">

          <Image
            src="/images/parking-acceso.jpeg"
            alt="Acceso interior"
            width={900}
            height={600}
            className="w-full h-auto"
          />

          <div className="p-6">

            <h2 className="text-2xl font-bold">
              3. Acceso interior
            </h2>

            <p className="mt-4 text-gray-600 leading-7">
              Una vez dentro del garaje continúe despacio siguiendo el pasillo
              hasta llegar a la plaza reservada para el apartamento. La verá 
              nada más llegar a la zona de aparcamiento a la izquierda, es la número 29.
            </p>

          </div>

        </div>
                {/* TARJETA 4 */}

        <div className="bg-white rounded-3xl shadow-lg overflow-hidden mb-8">

          <Image
            src="/images/parking-plaza.jpeg"
            alt="Plaza de garaje"
            width={900}
            height={600}
            className="w-full h-auto"
          />

          <div className="p-6">

            <h2 className="text-2xl font-bold">
              4. Tu plaza de garaje
            </h2>

            <p className="mt-4 text-gray-600 leading-7">
              Esta es la plaza reservada para el apartamento, la número 29. Puede utilizarla
              durante toda tu estancia.
            </p>

          </div>

        </div>

        {/* TARJETA 5 */}

        <div className="bg-white rounded-3xl shadow-lg overflow-hidden mb-8">

          <Image
            src="/images/parking-llave-salida.jpeg"
            alt="Llave salida"
            width={900}
            height={600}
            className="w-full h-auto"
          />

          <div className="p-6">

            <h2 className="text-2xl font-bold">
              5. Salida del garaje
            </h2>

            <p className="mt-4 text-gray-600 leading-7">
              Para salir del garaje y se abra el portón, introduzca la llave en la cerradura situada
              antes de la puerta de salida a la izquierda. Espere a que la puerta esté
              completamente abierta antes de incorporarse a la calle.
              
              NOTA IMPORTANTE: No existe un acceso peatonal al parking, la salida es por el mismo lugar por el que se accede con el coche. La llave de acceso abre también la puerta del portón para acceder caminando.
            </p>

          </div>

        </div>

        <a
          href="https://www.google.com/maps/place/C.+Rosal,+50,+33009+Oviedo,+Asturias/"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center bg-blue-600 text-white px-6 py-4 rounded-2xl font-semibold hover:bg-blue-700 transition"
        >
          📍 Abrir ubicación del parking en Google Maps
        </a>

        <Link
          href="/"
          className="block mt-5 bg-slate-800 text-white text-center py-4 rounded-2xl font-semibold hover:bg-slate-900 transition"
        >
          ← Volver a la guía
        </Link>

      </div>
    </main>
  );
}