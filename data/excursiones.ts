export type Excursion = {
  id: number;
  nombre: string;
  descripcion: string;
  tiempo: string;
  tipo: string;
  consejo: string;
  imagen: string;
  maps: string;
};

export const excursiones: Excursion[] = [
  {
    id: 1,
    nombre: "Gijón",
    descripcion: "La ciudad costera más grande de Asturias, con playa, puerto deportivo y un casco histórico lleno de ambiente.",
    tiempo: "30 min en coche",
    tipo: "🌊 Costa",
    consejo: "No se pierda el Cerro de Santa Catalina y el Elogio del Horizonte.",
    imagen: "/images/excursiones/gijon.jpg",
    maps: "https://www.google.com/maps/search/?api=1&query=Gijón",
  },

  {
    id: 2,
    nombre: "Avilés",
    descripcion: "Ciudad histórica con un precioso casco antiguo y el moderno Centro Niemeyer.",
    tiempo: "30 min en coche",
    tipo: "🏛️ Ciudad",
    consejo: "Pasee por las calles Galiana y Rivero antes de visitar el Niemeyer.",
    imagen: "/images/excursiones/aviles.jpg",
    maps: "https://www.google.com/maps/search/?api=1&query=Avilés",
  },

  {
    id: 3,
    nombre: "Cudillero",
    descripcion: "Uno de los pueblos marineros más bonitos de España, famoso por sus casas de colores.",
    tiempo: "45 min en coche",
    tipo: "⚓ Pueblo marinero",
    consejo: "Suba al mirador para disfrutar de la mejor panorámica del puerto.",
    imagen: "/images/excursiones/cudillero.jpg",
    maps: "https://www.google.com/maps/search/?api=1&query=Cudillero",
  },

  {
    id: 4,
    nombre: "Luarca",
    descripcion: "Villa marinera con un puerto lleno de encanto y espectaculares vistas al Cantábrico.",
    tiempo: "1 h en coche",
    tipo: "⚓ Pueblo marinero",
    consejo: "Visite el faro y el cementerio, uno de los más bonitos de España.",
    imagen: "/images/excursiones/luarca.jpg",
    maps: "https://www.google.com/maps/search/?api=1&query=Luarca",
  },

  {
    id: 5,
    nombre: "Ribadesella",
    descripcion: "Conocida por el Descenso Internacional del Sella y por su bonito paseo marítimo.",
    tiempo: "1 h en coche",
    tipo: "🌊 Costa",
    consejo: "Si hace buen tiempo, pasee por la playa de Santa Marina.",
    imagen: "/images/excursiones/ribadesella.jpg",
    maps: "https://www.google.com/maps/search/?api=1&query=Ribadesella",
  },

  {
    id: 6,
    nombre: "Llanes",
    descripcion: "Uno de los destinos turísticos más populares de Asturias, con playas y un casco histórico precioso.",
    tiempo: "1 h 15 min en coche",
    tipo: "🏖️ Playas",
    consejo: "Acércese al puerto para ver los Cubos de la Memoria.",
    imagen: "/images/excursiones/llanes.jpg",
    maps: "https://www.google.com/maps/search/?api=1&query=Llanes",
  },

  {
    id: 7,
    nombre: "Covadonga y Lagos",
    descripcion: "Uno de los lugares más emblemáticos de Asturias, rodeado de naturaleza y con gran valor histórico.",
    tiempo: "1 h 15 min en coche",
    tipo: "⛪ Historia",
    consejo: "Consulte antes si hay restricciones de acceso a los Lagos en temporada alta.",
    imagen: "/images/excursiones/covadonga.jpg",
    maps: "https://www.google.com/maps/search/?api=1&query=Covadonga",
  },

  {
    id: 8,
    nombre: "Lastres",
    descripcion: "Pequeño pueblo marinero con calles empinadas y unas vistas espectaculares del mar.",
    tiempo: "50 min en coche",
    tipo: "🎣 Pueblo marinero",
    consejo: "Recorra sus calles sin prisas y disfruta de los miradores.",
    imagen: "/images/excursiones/lastres.jpg",
    maps: "https://www.google.com/maps/search/?api=1&query=Lastres",
  },
];