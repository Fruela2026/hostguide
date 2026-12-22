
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
          una calle perpendicular próxima al apartamento. Siga estos pasos
          para acceder sin problemas.
        </p>

        {/* AVISO IMPORTANTE GOOGLE MAPS */}

        <div className="bg-white rounded-3xl shadow-lg overflow-hidden mb-8">

          <div className="p-6">

            <h2 className="text-2xl font-bold text-red-700">
              ⚠️ IMPORTANTE: ERROR DE GOOGLE MAPS
            </h2>

            <p className="mt-4 text-gray-700 leading-7">
              Google Maps comete un error al enviarle a la dirección del
              apartamento. Entiende que es una calle de acceso restringido,
              ya que así lo indica una señal en la entrada de la calle, y
              le envía a un parking cercano.
            </p>

            <p className="mt-3 text-gray-700 leading-7">
              Los huéspedes tienen acceso a la calle, por lo que no deben
              seguir las indicaciones de Google Maps. Una vez bajada la
              Calle Marqués de Santacruz pueden girar directamente a la
              derecha, como muestra la flecha roja de la imagen, y evitar
              dar el rodeo marcado en verde.
            </p>

          </div>

          <Image
            src="/images/google-maps-error.jpg.jpeg"
            alt="Indicaciones incorrectas de Google Maps"
            width={800}
            height={600}
            className="w-full h-auto object-cover"
          />

          <Image
            src="/images/google-maps-ruta-correcta.jpg.jpeg"
            alt="Ruta correcta para llegar al apartamento"
            width={800}
            height={600}
            className="w-full h-auto object-cover"
          />

        </div>

        {/* TARJETA 1 */}

        <div className="bg-white rounded-3xl shadow-lg overflow-hidden mb-8">

          <div className="p-6">

            <h2 className="text-2xl font-bold">
              1. Antes de ir al parking
            </h2>

            <p className="mt-4 text-gray-600 leading-7">
              Para poder acceder al parking primero es necesario recoger
              la llave que encontrará en el apartamento.
            </p>

            <p className="mt-3 text-gray-600 leading-7">
              La Calle Fruela es muy céntrica y hay muy poco espacio para
              aparcar, por lo que le recomiendo que aparque sobre la acera
              como muestra la foto.
            </p>

            <p className="mt-3 text-gray-600 leading-7">
              Le señalo con un punto azul donde pueden aparcar y con un
              punto rojo donde está el apartamento.
            </p>

            <div className="mt-5 bg-red-50 border border-red-200 rounded-2xl p-4">

              <p className="font-bold text-red-700">
                ⚠️ NOTA IMPORTANTE
              </p>

              <p className="mt-2 text-red-700 leading-7">
                Debe aparcar tal cual muestra la imagen, nunca accediendo
                con el coche a esa calle peatonal ya que hay cámaras y
                podría ser multado.
              </p>

            </div>

          </div>

          <Image
            src="/images/parking-antes-de-ir.jpg"
            alt="Ubicación del apartamento y zona recomendada para aparcar en la calle Fruela"
            width={900}
            height={1400}
            className="w-full h-auto"
          />

        </div>

        {/* TARJETA 2 */}

        <div className="bg-white rounded-3xl shadow-lg overflow-hidden mb-8">

          <div className="p-6">

            <h2 className="text-2xl font-bold">
              2. Las llaves
            </h2>

            <p className="mt-4 text-gray-600 leading-7">
              Sobre la mesa de comedor, junto a las demás llaves, le
              dejaré la del parking (está identificada con una pegatina
              de color rojo).
            </p>

            <p className="mt-3 text-gray-600 leading-7">
              Una vez las tenga, ya podrá bajar al coche e ir al parking.
            </p>

          </div>

          <Image
            src="/images/parking-llaves.jpg"
            alt="Llaves del apartamento y llave del parking identificada en rojo"
            width={900}
            height={1400}
            className="w-full h-auto"
          />

        </div>

        {/* TARJETA 3 */}

        <div className="bg-white rounded-3xl shadow-lg overflow-hidden mb-8">

          <div className="p-6">

            <h2 className="text-2xl font-bold">
              3. Entrada al parking
            </h2>

            <p className="mt-4 text-gray-600 leading-7">
              El acceso al garaje está en la calle Rosal a la altura
              del número 50. El portón tiene pintado un grafitti de
              color verde.
            </p>

          </div>

          <Image
            src="/images/parking-entrada.jpeg"
            alt="Entrada del parking"
            width={900}
            height={600}
            className="w-full h-auto"
          />

        </div>

        {/* TARJETA 4 */}

        <div className="bg-white rounded-3xl shadow-lg overflow-hidden mb-8">

          <div className="p-6">

            <h2 className="text-2xl font-bold">
              4. Abrir la puerta
            </h2>

            <p className="mt-4 text-gray-600 leading-7">
              Introduzca la llave en la cerradura situada al lado
              izquierdo de la puerta de entrada y gírela hasta que
              la puerta comience a abrirse. Espere siempre a que se
              abra completamente antes de acceder.
            </p>

          </div>

          <Image
            src="/images/parking-llave-entrada.jpeg"
            alt="Llave de entrada"
            width={900}
            height={600}
            className="w-full h-auto"
          />

        </div>

        {/* TARJETA 5 */}

        <div className="bg-white rounded-3xl shadow-lg overflow-hidden mb-8">

          <div className="p-6">

            <h2 className="text-2xl font-bold">
              5. Acceso interior
            </h2>

            <p className="mt-4 text-gray-600 leading-7">
              Una vez dentro del garaje continúe despacio siguiendo
              el pasillo hasta llegar a la plaza reservada para el
              apartamento. La verá nada más llegar a la zona de
              aparcamiento a la izquierda, es la número 29.
            </p>

          </div>

          <Image
            src="/images/parking-acceso.jpeg"
            alt="Acceso interior"
            width={900}
            height={600}
            className="w-full h-auto"
          />

        </div>

        {/* TARJETA 6 */}

        <div className="bg-white rounded-3xl shadow-lg overflow-hidden mb-8">

          <div className="p-6">

            <h2 className="text-2xl font-bold">
              6. Tu plaza de garaje
            </h2>

            <p className="mt-4 text-gray-600 leading-7">
              Esta es la plaza reservada para el apartamento, la
              número 29. Puede utilizarla durante toda su estancia.
            </p>

          </div>

          <Image
            src="/images/parking-plaza.jpeg"
            alt="Plaza de garaje"
            width={900}
            height={600}
            className="w-full h-auto"
          />

        </div>

        {/* TARJETA 7 */}

        <div className="bg-white rounded-3xl shadow-lg overflow-hidden mb-8">

          <div className="p-6">

            <h2 className="text-2xl font-bold">
              7. Salida del garaje
            </h2>

            <p className="mt-4 text-gray-600 leading-7">
              Para salir del garaje y que se abra el portón, introduzca
              la llave en la cerradura situada antes de la puerta de
              salida a la izquierda. Espere a que la puerta esté
              completamente abierta antes de incorporarse a la calle.
            </p>

            <div className="mt-5 bg-amber-50 border border-amber-200 rounded-2xl p-4">

              <p className="font-bold text-amber-800">
                ⚠️ NOTA IMPORTANTE
              </p>

              <p className="mt-2 text-amber-800 leading-7">
                No existe un acceso peatonal al parking, la salida
                es por el mismo lugar por el que se accede con el
                coche. La llave de acceso abre también la puerta
                del portón para acceder caminando.
              </p>

            </div>

          </div>

          <Image
            src="/images/parking-llave-salida.jpeg"
            alt="Llave de salida"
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
