export type LugarInteres = {
  id: number;
  nombre: string;
  descripcion: string;
  tiempo: string;
  consejo: string;
  curiosidad?: string;
  destacado: boolean;
  coche?: boolean;
  imagen: string;
  maps: string;
};

export const imprescindibles: LugarInteres[] = [
  {
    id: 1,
    nombre: "Catedral de Oviedo",
    descripcion:
      "El monumento más emblemático de la ciudad y una visita imprescindible. En su interior se encuentra la Cámara Santa, declarada Patrimonio de la Humanidad por la UNESCO.",
    tiempo: "10 min andando",
    consejo:
      "Si puede, visítela a primera hora de la mañana. La plaza suele estar mucho más tranquila y es el mejor momento para hacer fotografías.",
    curiosidad:
      "La torre de la Catedral es uno de los grandes símbolos de Oviedo y puede verse desde numerosos puntos de la ciudad.",
    destacado: true,
    imagen: "/images/imprescindibles/catedral.jpg",
    maps: "https://www.google.com/maps/search/?api=1&query=Catedral+de+Oviedo",
  },

  {
    id: 2,
    nombre: "Campo de San Francisco",
    descripcion:
      "El gran parque urbano de Oviedo. Un lugar perfecto para pasear, descansar o disfrutar de un entorno verde en pleno centro.",
    tiempo: "8 min andando",
    consejo:
      "No se vaya sin buscar a Mafalda, una de las esculturas más fotografiadas de la ciudad.",
    destacado: true,
    imagen: "/images/imprescindibles/campo-san-francisco.jpg",
    maps: "https://www.google.com/maps/search/?api=1&query=Campo+de+San+Francisco+Oviedo",
  },

  {
    id: 3,
    nombre: "Mercado del Fontán",
    descripcion:
      "Uno de los lugares con más ambiente de Oviedo. Aquí encontrará productos asturianos y el auténtico espíritu de la ciudad.",
    tiempo: "10 min andando",
    consejo:
      "Si puede, visítelo por la mañana, especialmente los jueves, sábados o domingos, cuando la zona está más animada.",
    destacado: true,
    imagen: "/images/imprescindibles/mercado-fontan.jpg",
    maps: "https://www.google.com/maps/search/?api=1&query=Mercado+del+Fontán+Oviedo",
  },

  {
    id: 4,
    nombre: "Calle Gascona",
    descripcion:
      "Conocida como el Bulevar de la Sidra, reúne algunas de las sidrerías más famosas de Oviedo.",
    tiempo: "12 min andando",
    consejo:
      "Si nunca ha visto escanciar sidra, este es el mejor lugar para vivir la experiencia.",
    curiosidad:
      "Escanciar la sidra desde lo alto ayuda a oxigenarla y potencia su sabor.",
    destacado: true,
    imagen: "/images/imprescindibles/gascona.jpg",
    maps: "https://www.google.com/maps/search/?api=1&query=Calle+Gascona+Oviedo",
  },

  {
    id: 5,
    nombre: "Teatro Campoamor",
    descripcion:
      "Uno de los edificios más representativos de Oviedo y sede de los Premios Princesa de Asturias.",
    tiempo: "7 min andando",
    consejo:
      "Acércese también a la cercana Plaza de la Escandalera para completar el paseo.",
    destacado: true,
    imagen: "/images/imprescindibles/campoamor.jpg",
    maps: "https://www.google.com/maps/search/?api=1&query=Teatro+Campoamor+Oviedo",
  },

  {
    id: 6,
    nombre: "Museo de Bellas Artes de Asturias",
    descripcion:
      "Uno de los museos más importantes del norte de España, con obras que abarcan desde la Edad Media hasta el arte contemporáneo.",
    tiempo: "10 min andando",
    consejo:
      "La entrada es gratuita y merece la pena reservar al menos una hora para recorrer sus salas.",
    destacado: true,
    imagen: "/images/imprescindibles/bellas-artes.jpg",
    maps: "https://www.google.com/maps/search/?api=1&query=Museo+de+Bellas+Artes+de+Asturias",
  },

  {
    id: 7,
    nombre: "Plaza de la Escandalera",
    descripcion:
      "Uno de los puntos de encuentro más conocidos de Oviedo y el lugar donde confluyen varias de sus calles principales.",
    tiempo: "6 min andando",
    consejo:
      "Es un buen punto para comenzar una ruta a pie por el centro histórico.",
    destacado: true,
    imagen: "/images/imprescindibles/escandalera.jpg",
    maps: "https://www.google.com/maps/search/?api=1&query=Plaza+de+la+Escandalera+Oviedo",
  },

  {
    id: 8,
    nombre: "Edificio Histórico de la Universidad de Oviedo",
    descripcion:
      "Fundada en 1608, la Universidad de Oviedo es una de las instituciones más importantes de Asturias y su edificio histórico merece una visita.",
    tiempo: "9 min andando",
    consejo:
      "Fíjese en el patio interior. Es uno de los rincones más bonitos y menos conocidos del centro.",
    curiosidad:
      "Por sus aulas han pasado algunos de los personajes más destacados de la historia reciente de Asturias.",
    destacado: true,
    imagen: "/images/imprescindibles/universidad.jpg",
    maps: "https://www.google.com/maps/search/?api=1&query=Edificio+Histórico+Universidad+de+Oviedo",
  },
];