export type Favorito = {
  id: number;
  titulo: string;
  lugar: string;
  descripcion: string;
  imagen: string;
  maps: string;
};

export const favoritos: Favorito[] = [
  {
    id: 1,
    titulo: "🍽️ Nuestro restaurante favorito",
    lugar: "La Corte de Pelayo",
    descripcion:
      "Si nos pregunta dónde comer en Oviedo, esta es una de nuestras recomendaciones. Cocina asturiana de gran calidad en plena calle Uría.",
    imagen: "/images/favoritos/restaurante.jpg",
    maps: "https://www.google.com/maps/search/?api=1&query=La+Corte+de+Pelayo+Oviedo",
  },

  {
    id: 2,
    titulo: "🍺 Nuestra sidrería favorita",
    lugar: "El Gato Negro",
    descripcion:
      "Una sidrería tradicional en pleno casco histórico de Oviedo, perfecta para disfrutar de la gastronomía asturiana.",
    imagen: "/images/favoritos/sidreria.jpg",
    maps: "https://www.google.com/maps/search/?api=1&query=Sidrería+El+Gato+Negro+Oviedo",
  },

  {
    id: 3,
    titulo: "🥐 Nuestro desayuno favorito",
    lugar: "Rialto",
    descripcion:
      "Uno de los lugares más conocidos de Oviedo para desayunar o merendar. No deje de probar sus famosos carbayones y las moscovitas.",
    imagen: "/images/favoritos/desayuno.jpg",
    maps: "https://www.google.com/maps/search/?api=1&query=Confitería+Rialto+Oviedo",
  },

  {
    id: 4,
    titulo: "⛪ Nuestro lugar imprescindible",
    lugar: "Catedral de San Salvador",
    descripcion:
      "Si visita Oviedo por primera vez, creemos que este es el lugar que no puede faltar en su recorrido por la ciudad.",
    imagen: "/images/favoritos/paseo.jpg",
    maps: "https://www.google.com/maps/search/?api=1&query=Catedral+de+Oviedo",
  },

  {
    id: 5,
    titulo: "🏔️ Nuestra excursión favorita",
    lugar: "Covadonga y los Lagos",
    descripcion:
      "Es la excursión que siempre recomendamos. La Basílica, la Santa Cueva y los Lagos forman uno de los paisajes más espectaculares de Asturias.",
    imagen: "/images/favoritos/excursion.jpg",
    maps: "https://www.google.com/maps/search/?api=1&query=Lagos+de+Covadonga",
  },

  {
    id: 6,
    titulo: "🌊 Nuestra playa favorita",
    lugar: "Playa del Silencio",
    descripcion:
      "Un rincón único de la costa asturiana. Sus acantilados y el paisaje la convierten en una de nuestras playas preferidas.",
    imagen: "/images/favoritos/playa.jpg",
    maps: "https://www.google.com/maps/search/?api=1&query=Playa+del+Silencio",
  },

  {
    id: 7,
    titulo: "🌊 Otra playa imprescindible",
    lugar: "Playa de Gulpiyuri",
    descripcion:
      "Una playa muy especial y diferente a cualquier otra. Merece la pena conocer este curioso rincón natural.",
    imagen: "/images/favoritos/gulpiyuri.jpg",
    maps: "https://www.google.com/maps/search/?api=1&query=Playa+de+Gulpiyuri",
  },

  {
    id: 8,
    titulo: "👨‍👩‍👧‍👦 Nuestra playa para familias",
    lugar: "Playa de Rodiles",
    descripcion:
      "Amplia, cómoda y perfecta para pasar un día en familia. Cuenta con buenos servicios y un entorno natural precioso.",
    imagen: "/images/favoritos/rodiles.jpg",
    maps: "https://www.google.com/maps/search/?api=1&query=Playa+de+Rodiles",
  },
];