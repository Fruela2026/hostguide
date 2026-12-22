import Image from "next/image";
import Link from "next/link";
import { apartamento } from "../../data/apartamento";

export default function ApartamentoPage() {
  return (
    <main className="min-h-screen bg-slate-100">
      <div className="max-w-md mx-auto bg-slate-100">

        {/* FOTO PRINCIPAL */}
        <div className="relative w-full h-56 overflow-hidden rounded-b-3xl">
          <Image
            src="/images/SALON.jpeg"
            alt="Salón del apartamento"
            fill
            priority
            className="object-cover"
          />
        </div>

        {/* CONTENIDO */}
        <div className="p-4">

          {/* TÍTULO */}
          <h1 className="text-3xl font-bold text-slate-800">
            🏠 {apartamento.nombre}
          </h1>

          <p className="mt-2 text-sm text-gray-500">
            Su alojamiento en {apartamento.ciudad}
          </p>

          {/* INFORMACIÓN PRINCIPAL */}
          <div className="grid grid-cols-2 gap-3 mt-6">

            {/* DIRECCIÓN */}
            <div className="bg-white rounded-2xl shadow-sm p-4">
              <h2 className="font-semibold text-base text-slate-800">
                📍 Dirección
              </h2>
              <p className="mt-2 text-sm text-gray-600">
                Calle Fruela 14, 2º C
              </p>
            </div>

            {/* CAPACIDAD */}
            <div className="bg-white rounded-2xl shadow-sm p-4">
              <h2 className="font-semibold text-base text-slate-800">
                👤 Capacidad máxima
              </h2>
              <p className="mt-2 text-sm text-gray-600">
                Máximo 3 huéspedes. Todos los huéspedes deben hacer el registro de viajeros ante las autoridades
              </p>
            </div>

            {/* CHECK-IN / CHECK-OUT */}
            <div className="bg-white rounded-2xl shadow-sm p-4">
              <h2 className="font-semibold text-base text-slate-800">
                🕐 Check-in / Check-out
              </h2>
              <p className="mt-2 text-sm text-gray-600">
                Check-in: desde las 17:00h
              </p>
              <p className="mt-1 text-sm text-gray-600">
                Check-out: antes de las 11:00h
              </p>
            </div>

            {/* CONTACTO */}
            <div className="bg-white rounded-2xl shadow-sm p-4">
              <h2 className="font-semibold text-base text-slate-800">
                💬 Contacto
              </h2>
              <p className="mt-2 text-sm text-gray-600">
                A través del chat de la plataforma de alquiler.
              </p>
            </div>

          </div>

          {/* GOOGLE MAPS */}
          <a
            href="https://www.google.com/maps/search/?api=1&query=Calle+Fruela+14+Oviedo"
            target="_blank"
            rel="noopener noreferrer"
            className="block mt-4 rounded-2xl bg-slate-700 py-3 px-4 text-center text-white font-semibold hover:bg-slate-800 transition"
          >
            📍 Cómo llegar con Google Maps
          </a>

          {/* ADVERTENCIA GOOGLE MAPS */}
          <div className="mt-5 bg-white rounded-2xl shadow-sm p-4 border border-red-200">

            <h2 className="text-lg font-bold text-red-700">
              ⚠️ IMPORTANTE: ERROR EN GOOGLE MAPS
            </h2>

            <p className="mt-3 text-sm text-gray-600 leading-relaxed">
              Google Maps comete un error al enviarle a la dirección del apartamento. Entiende que es una calle de acceso restringido ya que así lo pone una señal en la entrada de la calle y le envía a un parking cercano.
            </p>

            <p className="mt-3 text-sm text-gray-600 leading-relaxed">
              Los huéspedes tienen acceso a la calle por lo que no deben seguir las indicaciones de Google Maps. Una vez bajada la Calle Marqués de Santacruz pueden girar directamente a la derecha como muestra la flecha roja de la imagen y evitar dar el rodeo que marcado de verde.
            </p>

            {/* FOTO ERROR GOOGLE MAPS */}
            <div className="mt-4 overflow-hidden rounded-xl">
              <Image
                src="/images/google-maps-error.jpg.jpeg
               "
                alt="Error en las indicaciones de Google Maps"
                width={800}
                height={600}
                className="w-full h-auto object-cover"
              />
            </div>

            {/* FOTO RUTA CORRECTA */}
            <div className="mt-4 overflow-hidden rounded-xl">
              <Image
                src="/images/google-maps-ruta-correcta.jpg.jpeg"
                alt="Ruta correcta para llegar al apartamento"
                width={800}
                height={600}
                className="w-full h-auto object-cover"
              />
            </div>

          </div>

          {/* CÓMO ACCEDER */}
          <div className="mt-10">

            <h2 className="text-2xl font-bold text-slate-800">
              🔑 Cómo acceder al apartamento
            </h2>

            {/* PUNTO 1 */}
            <div className="mt-7">

              <h3 className="text-lg font-bold text-slate-800">
                1. Llegada al apartamento
              </h3>

              <p className="mt-2 text-sm text-gray-600 leading-relaxed">
                El edificio está situado en la{" "}
                <strong>Calle Fruela, número 14</strong>. Es un edificio
                justo al lado de un supermercado
                llamado <strong>PrimaPrix</strong>, como se muestra en
                la siguiente imagen.
              </p>

              {/* FOTO LLEGADA */}
              <div className="mt-4 overflow-hidden rounded-2xl">
                <Image
                  src="/images/llegada.jpeg"
                  alt="Llegada al apartamento"
                  width={800}
                  height={600}
                  className="w-full h-auto object-cover"
                />
              </div>

            </div>

            {/* PUNTO 2 */}
            <div className="mt-8">

              <h3 className="text-lg font-bold text-slate-800">
                2. Entrada al edificio
              </h3>

              <p className="mt-2 text-sm text-gray-600 leading-relaxed">
                Una vez delante de la puerta del edificio, pongase en
                contacto conmigo a través del chat de la plataforma de
                alquiler y le abriré de forma remota.
              </p>

              <p className="mt-3 text-sm text-gray-600 leading-relaxed">
                Ya dentro del edificio, suba las escaleras y acceda por la puerta de la izquierda.
              </p>

              {/* FOTO ENTRADA EDIFICIO 1 */}
              <div className="mt-4 overflow-hidden rounded-2xl">
                <Image
                  src="/images/entrada-edificio-1.jpg"
                  alt="Entrada al edificio"
                  width={800}
                  height={600}
                  className="w-full h-auto object-cover"
                />
              </div>

              <p className="mt-4 text-sm text-gray-600 leading-relaxed">
                Tras pasar esa puerta encontrará un ascensor a la
                izquierda. Sin embargo, le recomiendo utilizar el que
                está más al fondo, también a la izquierda, ya que le
                llevará de forma más directa al apartamento.
              </p>

              <p className="mt-3 text-sm text-gray-600 leading-relaxed">
                <strong>Suba al segundo piso.</strong>
              </p>

              {/* FOTO ENTRADA EDIFICIO 2 */}
              <div className="mt-4 overflow-hidden rounded-2xl">
                <Image
                  src="/images/entrada-edificio-2.jpeg"
                  alt="Ascensor y acceso al segundo piso"
                  width={800}
                  height={600}
                  className="w-full h-auto object-cover"
                />
              </div>

            </div>

            {/* PUNTO 3 */}
            <div className="mt-8">

              <h3 className="text-lg font-bold text-slate-800">
                3. Acceso al apartamento
              </h3>

              <p className="mt-2 text-sm text-gray-600 leading-relaxed">
                El apartamento es el <strong>2C</strong> y está
                identificado con un cartel azul con la licencia
                <strong> VUT</strong>, situado en la parte superior
                izquierda de la puerta.
              </p>

              {/* FOTO PUERTA APARTAMENTO 1 */}
              <div className="mt-4 overflow-hidden rounded-2xl">
                <Image
                  src="/images/puerta-apartamento-1.jpeg"
                  alt="Puerta del apartamento 2C"
                  width={800}
                  height={600}
                  className="w-full h-auto object-cover"
                />
              </div>

              <p className="mt-4 text-sm text-gray-600 leading-relaxed">
                Una vez localizada la puerta, vuelva a escribirme
                a través del chat de la plataforma de alquiler y
                le abriré también de forma remota.
              </p>

              {/* FOTO PUERTA APARTAMENTO 2 */}
              <div className="mt-4 overflow-hidden rounded-2xl">
                <Image
                  src="/images/puerta-apartamento-2.jpeg"
                  alt="Acceso a la puerta del apartamento"
                  width={800}
                  height={600}
                  className="w-full h-auto object-cover"
                />
              </div>

            </div>

            {/* PUNTO 4 */}
            <div className="mt-8">

              <h3 className="text-lg font-bold text-slate-800">
                4. Dentro del apartamento
              </h3>

              <p className="mt-2 text-sm text-gray-600 leading-relaxed">
                Una vez dentro encontrará{" "}
                <strong>dos juegos de llaves</strong> sobre la mesa
                del comedor, en el salón. Cada juego de llaves está compuesto por una llave para el acceso al edificio
                y otra para la puerta del apartamento.
              </p>

              <p className="mt-3 text-sm text-gray-600 leading-relaxed">
                También encontrará allí la{" "}
                <strong>llave de acceso al parking </strong>,
                en caso de que vaya a hacer uso de él (Bajo petición)
              </p>

            </div>

          </div>

          {/* VOLVER AL INICIO */}
          <Link
            href="/"
            className="block mt-10 rounded-2xl bg-slate-700 py-3 text-center text-white font-semibold hover:bg-slate-800 transition"
          >
            ← Volver al inicio
          </Link>

        </div>
      </div>
    </main>
  );
}