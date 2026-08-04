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

export const pasear: LugarInteres[] = [
  {
    id: 1,
    nombre: "Calle Uría",
    descripcion:
      "La calle más conocida de Oviedo. Es el eje comercial de la ciudad y un lugar perfecto para pasear.",
    zona: "Centro",
    consejo:
      "Recórrela con calma y aprovecha para entrar en alguna de sus cafeterías o tiendas.",
    destacado: true,
    imagen: "/images/pasear/uria.jpg",
    maps: "https://www.google.com/maps/search/?api=1&query=Calle+Uría+Oviedo",
  },

  {
    id: 2,
    nombre: "Calle Pelayo",
    descripcion:
      "Una de las calles más elegantes del centro, llena de comercios y muy animada.",
    zona: "Centro",
    consejo:
      "Es perfecta para conectar la estación con el casco histórico.",
    destacado: true,
    imagen: "/images/pasear/pelayo.jpg",
    maps: "https://www.google.com/maps/search/?api=1&query=Calle+Pelayo+Oviedo",
  },

  {
    id: 3,
    nombre: "Plaza del Paraguas",
    descripcion:
      "Uno de los rincones con más encanto del casco antiguo de Oviedo.",
    zona: "Casco Antiguo",
    consejo:
      "Ideal para hacer una pausa y tomar algo en alguna de sus terrazas.",
    destacado: true,
    imagen: "/images/pasear/paraguas.jpg",
    maps: "https://www.google.com/maps/search/?api=1&query=Plaza+del+Paraguas+Oviedo",
  },

  {
    id: 4,
    nombre: "Plaza de Trascorrales",
    descripcion:
      "Una plaza con mucho ambiente, rodeada de bares y edificios históricos.",
    zona: "Casco Antiguo",
    consejo:
      "Muy recomendable al mediodía o al atardecer para disfrutar del ambiente.",
    destacado: true,
    imagen: "/images/pasear/trascorrales.jpg",
    maps: "https://www.google.com/maps/search/?api=1&query=Plaza+de+Trascorrales+Oviedo",
  },

  {
    id: 5,
    nombre: "Plaza Porlier",
    descripcion:
      "Una plaza elegante presidida por edificios históricos y muy cerca de la Catedral.",
    zona: "Centro Histórico",
    consejo:
      "Aproveche para visitar también el edificio de la Universidad y la Catedral.",
    destacado: true,
    imagen: "/images/pasear/porlier.jpg",
    maps: "https://www.google.com/maps/search/?api=1&query=Plaza+Porlier+Oviedo",
  },

  {
    id: 6,
    nombre: "Calle Mon",
    descripcion:
      "Una de las calles más animadas del casco antiguo para salir de pubs.",
    zona: "Casco Antiguo",
    consejo:
"Por la tarde y la noche se hacen unas fotos bonitas de la calle con la Catedral de fondo.",
    destacado: true,
    imagen: "/images/pasear/mon.jpg",
    maps: "https://www.google.com/maps/search/?api=1&query=Calle+Mon+Oviedo",
  },
];