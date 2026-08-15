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
          ☕ Breakfast
        </h1>

        <p className="text-gray-600 mb-6">
          These are our favorite places for breakfast in Oviedo.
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
    One our favorite cafes to strat the day. Excellent coffee, homemade pastries, and a peaceful atmosphere. if we could recomend only one place for breakfast in Oviedo,this would be one of them.
  </p>

  <div className="bg-emerald-50 rounded-xl p-3">
    <p className="font-semibold text-emerald-700">
      🏡 Recommended by  La Llariega de Fruela
    </p>
  </div>
  <a
  href="https://www.google.com/maps/search/?api=1&query=Camilo+Blas+Oviedo"
  target="_blank"
  rel="noopener noreferrer"
  className="inline-block mt-4 rounded-xl bg-blue-600 px-5 py-3 text-white font-semibold hover:bg-blue-700 transition"
>
  📍 View on Google Maps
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
  An Oviedo classic known for its excellent homemade pastries,cakes, and traditional breakfasts. Perfect for starting the day with a coffee accompanied by one of its delicious specialties.
</p>

<div className="mt-4 rounded-xl bg-green-50 border border-green-200 p-4">
  <p className="font-semibold text-green-800">
    💚 Recommended by La Llariega de Fruela
  </p>

  <p className="text-green-700 mt-2">
    If you want a traditional asturian Breakfast with some of the best pastries in Oviedo, Mallor is a safe bet.
  </p>
</div>

<a
  href="https://maps.google.com/?q=Pastelería+Mallor+Oviedo"
  target="_blank"
  className="inline-block mt-5 rounded-xl bg-blue-600 px-5 py-3 text-white font-semibold hover:bg-blue-700"
>
  📍 View on Google Maps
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
  One of the best specialty coffee shops in Oviedo. A modern,
peaceful and welcoming place, perfect for enjoying excellent coffee,
toast and homemade pastries..
</p>

<div className="mt-4 rounded-xl bg-green-50 border border-green-200 p-4">
  <p className="font-semibold text-green-800">
    💚 Recommended by La Llariega de Fruela
  </p>

  <p className="text-green-700 mt-2">
    If you love good coffee, Per Se Café is a must-visit.
Quality, a pleasant atmosphere and a different kind of breakfast.
  </p>
</div>

<a
  href="https://maps.google.com/?q=Per+Se+Cafe+Oviedo"
  target="_blank"
  className="inline-block mt-5 rounded-xl bg-blue-600 px-5 py-3 text-white font-semibold hover:bg-blue-700"
>
  📍 View on Google Maps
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
  🍰 Rialto Bakery
</h2>

<p className="text-yellow-500 mt-2">
  ⭐⭐⭐⭐⭐
</p>

<p className="mt-3 text-gray-600">
  One of Oviedo's most iconic pastry shops. Famous for its carbayones and moscovitas,
its excellent pastries and its elegant atmosphere, perfect for enjoying breakfast
or a sweet treat.
</p>

<div className="mt-4 rounded-xl bg-green-50 border border-green-200 p-4">
  <p className="font-semibold text-green-800">
    💚 Recommended by La Llariega de Fruela
  </p>

  <p className="text-green-700 mt-2">
    A must-visit place to try the famous carbayón or the exquisite moscovitas
and enjoy Oviedo's pastry-making tradition right in the city centre.
  </p>
</div>

<a
  href="https://maps.google.com/?q=Confitería+Rialto+Oviedo"
  target="_blank"
  className="inline-block mt-5 rounded-xl bg-blue-600 px-5 py-3 text-white font-semibold hover:bg-blue-700"
>
  📍 View on Google Maps
</a>
    

  </div>

</div>



    
      <Link
  href="/en/comer"
  className="block mt-10 rounded-3xl bg-slate-800 p-5 text-center text-xl font-bold text-white hover:bg-slate-700"
>
  ← Back to where to eat
</Link>
      </div>

    </main>
  );
}