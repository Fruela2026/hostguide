import Image from "next/image";
import Link from "next/link";

export default function DesayunosPage() {
  return (
    <main className="min-h-screen bg-slate-100">

      <Image
        src="/images/desayunos/portada.jpg"
        alt="Desayunos"
        width={1200}
        height={500}
        className="w-full h-64 object-cover"
      />

      <div className="max-w-md mx-auto p-5">

        <h1 className="text-4xl font-bold mb-2">
          ☕ Desayunos
        </h1>

        <p className="text-gray-600 mb-6">
          Estos son nuestros sitios favoritos para desayunar en Oviedo.
        </p>

        <div className="bg-white rounded-3xl shadow-lg overflow-hidden">

          <Image
            src="/images/desayunos/camilo-blas.jpg"
            alt="Camilo Blas"
            width={800}
            height={500}
            className="w-full h-56 object-cover"
          />

          <div className="p-5">

            <h2 className="text-2xl font-bold">
              ☕ Camilo Blas
            </h2>

            <div className="mt-3 space-y-3">

  <p className="text-yellow-500 text-xl">
    ⭐⭐⭐⭐⭐
  </p>

  <p className="text-gray-600 leading-relaxed">
    Una de nuestras cafeterías favoritas para empezar el día.
    Café excelente, bollería artesanal y un ambiente tranquilo.
    Si solo pudiéramos recomendar un desayuno en Oviedo,
    este sería uno de ellos.
  </p>

  <div className="bg-emerald-50 rounded-xl p-3">
    <p className="font-semibold text-emerald-700">
      🏡 Recomendado por La Llariega de Fruela
    </p>
  </div>
  <a
  href="https://www.google.com/maps/search/?api=1&query=Camilo+Blas+Oviedo"
  target="_blank"
  rel="noopener noreferrer"
  className="inline-block mt-4 rounded-xl bg-blue-600 px-5 py-3 text-white font-semibold hover:bg-blue-700 transition"
>
  📍 Abrir en Google Maps
</a>

</div>
            

          </div>

        </div>
        <div className="bg-white rounded-3xl shadow-lg overflow-hidden mt-6">

  <Image
    src="/images/desayunos/mallor.jpg"
    alt="Mallor"
    width={800}
    height={500}
    className="w-full h-56 object-cover"
  />

  <div className="p-5">

    <h2 className="text-2xl font-bold">
  🥐 Mallor
</h2>

<p className="text-yellow-500 mt-2">
  ⭐⭐⭐⭐⭐
</p>

<p className="mt-3 text-gray-600">
  Un clásico de Oviedo conocido por su excelente bollería artesanal,
  pasteles y desayunos tradicionales. Ideal para empezar el día con un
  café acompañado de una de sus especialidades dulces.
</p>

<div className="mt-4 rounded-xl bg-green-50 border border-green-200 p-4">
  <p className="font-semibold text-green-800">
    💚 Recomendado por La Llariega de Fruela
  </p>

  <p className="text-green-700 mt-2">
    Si le apetece un desayuno tradicional asturiano con una de las mejores
    bollerías de Oviedo, Mallor es una apuesta segura.
  </p>
</div>

<a
  href="https://maps.google.com/?q=Pastelería+Mallor+Oviedo"
  target="_blank"
  className="inline-block mt-5 rounded-xl bg-blue-600 px-5 py-3 text-white font-semibold hover:bg-blue-700"
>
  📍 Ver en Google Maps
</a>
      
    

    
  
      
    
</div>
  </div>
  <div className="bg-white rounded-3xl shadow-lg overflow-hidden mt-6">

  <Image
    src="/images/desayunos/per-se-cafe.jpg"
    alt="Per Se Café"
    width={800}
    height={500}
    className="w-full h-56 object-cover"
  />

  <div className="p-5">

    <h2 className="text-2xl font-bold">
  ☕ Per Se Café
</h2>

<p className="text-yellow-500 mt-2">
  ⭐⭐⭐⭐⭐
</p>

<p className="mt-3 text-gray-600">
  Uno de los mejores cafés de especialidad de Oviedo. Un espacio moderno,
  tranquilo y acogedor, perfecto para disfrutar de un excelente café, tostadas
  y repostería casera.
</p>

<div className="mt-4 rounded-xl bg-green-50 border border-green-200 p-4">
  <p className="font-semibold text-green-800">
    💚 Recomendado por La Llariega de Fruela
  </p>

  <p className="text-green-700 mt-2">
    Si es amante del buen café, Per Se Café es una parada imprescindible.
    Calidad, ambiente agradable y un desayuno diferente.
  </p>
</div>

<a
  href="https://maps.google.com/?q=Per+Se+Cafe+Oviedo"
  target="_blank"
  className="inline-block mt-5 rounded-xl bg-blue-600 px-5 py-3 text-white font-semibold hover:bg-blue-700"
>
  📍 Ver en Google Maps
</a>
      
    

    
      
      
    

  </div>

</div>
<div className="bg-white rounded-3xl shadow-lg overflow-hidden mt-6">

  <Image
    src="/images/desayunos/rialto.jpg"
    alt="Confitería Rialto"
    width={800}
    height={500}
    className="w-full h-56 object-cover"
  />

  <div className="p-5">

    <h2 className="text-2xl font-bold">
  🍰 Confitería Rialto
</h2>

<p className="text-yellow-500 mt-2">
  ⭐⭐⭐⭐⭐
</p>

<p className="mt-3 text-gray-600">
  Una de las confiterías más emblemáticas de Oviedo. Famosa por sus carbayones y moscovitas,
  su excelente pastelería y un ambiente elegante donde disfrutar de un desayuno
  o una pausa dulce.
</p>

<div className="mt-4 rounded-xl bg-green-50 border border-green-200 p-4">
  <p className="font-semibold text-green-800">
    💚 Recomendado por La Llariega de Fruela
  </p>

  <p className="text-green-700 mt-2">
    Un lugar imprescindible para probar el famoso carbayón o las exquisitas moscovitas y disfrutar de la
    tradición pastelera ovetense en pleno centro de la ciudad.
  </p>
</div>

<a
  href="https://maps.google.com/?q=Confitería+Rialto+Oviedo"
  target="_blank"
  className="inline-block mt-5 rounded-xl bg-blue-600 px-5 py-3 text-white font-semibold hover:bg-blue-700"
>
  📍 Ver en Google Maps
</a>
    

  </div>

</div>



    
      <Link
  href="/comer"
  className="block mt-10 rounded-3xl bg-slate-800 p-5 text-center text-xl font-bold text-white hover:bg-slate-700"
>
  ← Volver a Dónde comer
</Link>
      </div>

    </main>
  );
}