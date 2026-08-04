export type LugarInteres = {
  id: number;
  nombre: string;
  descripcion: string;
  zona: string;
  consejo: string;
  curiosidad?: string;
  destacado: boolean;
  imagen: string;
  maps: string;
};

export const esculturas: LugarInteres[] = [
  {
    id: 1,
    nombre: "Mafalda",
    descripcion:
      "La simpática protagonista creada por Quino es una de las esculturas más queridas y fotografiadas de Oviedo.",
    zona: "Campo de San Francisco",
    consejo:
      "Suele haber gente esperando para hacerse una foto. Si va temprano será mucho más fácil encontrarla libre.",
    curiosidad:
      "Fue instalada como homenaje al dibujante argentino Quino.",
    destacado: true,
    imagen: "/images/esculturas/mafalda.jpg",
    maps: "https://www.google.com/maps/search/?api=1&query=Mafalda+Oviedo",
  },

  {
    id: 2,
    nombre: "Woody Allen",
    descripcion:
      "Escultura dedicada al director de cine estadounidense, gran admirador de Oviedo.",
    zona: "Calle Milicias Nacionales",
    consejo:
      "Está muy cerca del Teatro Campoamor y de la calle Uría.",
    curiosidad:
      "Woody Allen llegó a decir que Oviedo era 'una ciudad de cuento'.",
    destacado: true,
    imagen: "/images/esculturas/woody-allen.jpg",
    maps: "https://www.google.com/maps/search/?api=1&query=Estatua+Woody+Allen+Oviedo",
  },

  {
    id: 3,
    nombre: "La Regenta",
    descripcion:
      "Escultura inspirada en el famoso personaje de la novela de Leopoldo Alas 'Clarín'.",
    zona: "Plaza de la Catedral",
    consejo:
      "Aproveche para visitar la Catedral, que está justo al lado.",
    destacado: true,
    imagen: "/images/esculturas/regenta.jpg",
    maps: "https://www.google.com/maps/search/?api=1&query=La+Regenta+Oviedo",
  },

  {
    id: 4,
    nombre: "La Maternidad",
    descripcion:
      "Escultura de Fernando Botero, reconocible por sus características figuras de gran volumen.",
    zona: "Plaza de la Escandalera",
    consejo:
      "Es una de las esculturas más famosas de Oviedo y una parada imprescindible.",
    curiosidad:
      "Fernando Botero es uno de los artistas latinoamericanos más reconocidos del mundo.",
    destacado: true,
    imagen: "/images/esculturas/maternidad.jpg",
    maps: "https://www.google.com/maps/search/?api=1&query=La+Maternidad+Botero+Oviedo",
  },

  {
    id: 5,
    nombre: "Culis Monumentalibus",
    descripcion:
      "Una de las esculturas más curiosas y fotografiadas de Oviedo.",
    zona: "Plaza de Trascorrales",
    consejo:
      "Está en una zona llena de terrazas, ideal para hacer una pausa.",
    destacado: true,
    imagen: "/images/esculturas/culis-monumentalibus.jpg",
    maps: "https://www.google.com/maps/search/?api=1&query=Culis+Monumentalibus+Oviedo",
  },

  {
    id: 6,
    nombre: "El Viajero",
    descripcion:
      "Escultura que representa a un viajero observando tranquilamente la ciudad.",
    zona: "Calle Uría",
    consejo:
      "Es fácil pasar de largo. Mire a tu alrededor mientras pasea por la zona.",
    destacado: true,
    imagen: "/images/esculturas/viajero.jpg",
    maps: "https://maps.google.com/?q=Escultura+El+Viajero+Plaza+Porlier+Oviedo",
  },
];