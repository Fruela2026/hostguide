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
descripcion: "Asturias' largest coastal city, with beaches, a marina and a lively historic centre.",
tiempo: "30 min by car",
tipo: "🌊 Coast",
consejo: "Don't miss Santa Catalina Hill and the Eulogy to the Horizon sculpture.",
    imagen: "/images/excursiones/gijon.jpg",
    maps: "https://www.google.com/maps/search/?api=1&query=Gijón",
  },

  {
    id: 2,
    nombre: "Avilés",
descripcion: "A historic city with a beautiful old town and the modern Niemeyer Centre.",
tiempo: "30 min by car",
tipo: "🏛️ City",
consejo: "Take a walk along Galiana and Rivero streets before visiting the Niemeyer Centre.",
    imagen: "/images/excursiones/aviles.jpg",
    maps: "https://www.google.com/maps/search/?api=1&query=Avilés",
  },

  {
    id: 3,
    nombre: "Cudillero",
descripcion: "One of Spain's most beautiful fishing villages, famous for its colourful hillside houses.",
tiempo: "45 min by car",
tipo: "⚓ Fishing village",
consejo: "Walk up to the viewpoint for the best panoramic view of the harbour.",
    imagen: "/images/excursiones/cudillero.jpg",
    maps: "https://www.google.com/maps/search/?api=1&query=Cudillero",
  },

  {
    id: 4,
    nombre: "Luarca",
descripcion: "A charming fishing town with a picturesque harbour and spectacular views of the Cantabrian Sea.",
tiempo: "1 h by car",
tipo: "⚓ Fishing village",
consejo: "Visit the lighthouse and the cemetery, one of the most beautiful in Spain.",
    imagen: "/images/excursiones/luarca.jpg",
    maps: "https://www.google.com/maps/search/?api=1&query=Luarca",
  },

  {
    id: 5,
    nombre: "Ribadesella",
descripcion: "Famous for the International Sella River Canoe Race and its beautiful seaside promenade.",
tiempo: "1 h by car",
tipo: "🌊 Coast",
consejo: "If the weather is nice, take a walk along Santa Marina Beach.",
    imagen: "/images/excursiones/ribadesella.jpg",
    maps: "https://www.google.com/maps/search/?api=1&query=Ribadesella",
  },

  {
    id: 6,
    nombre: "Llanes",
descripcion: "One of Asturias' most popular tourist destinations, with beautiful beaches and a charming historic centre.",
tiempo: "1 h 15 min by car",
tipo: "🏖️ Beaches",
consejo: "Walk to the harbour to see the Cubes of Memory.",
    imagen: "/images/excursiones/llanes.jpg",
    maps: "https://www.google.com/maps/search/?api=1&query=Llanes",
  },

  {
    id: 7,
    nombre: "Covadonga and the Lakes",
descripcion: "One of Asturias' most iconic places, surrounded by nature and rich in history.",
tiempo: "1 h 15 min by car",
tipo: "⛪ History",
consejo: "Check in advance whether access to the Lakes is restricted during the high season.",
    imagen: "/images/excursiones/covadonga.jpg",
    maps: "https://www.google.com/maps/search/?api=1&query=Covadonga",
  },

  {
    id: 8,
    nombre: "Lastres",
descripcion: "A charming fishing village with steep streets and spectacular sea views.",
tiempo: "50 min by car",
tipo: "⚓ Fishing village",
consejo: "Take your time exploring its streets and enjoy the viewpoints.",
    imagen: "/images/excursiones/lastres.jpg",
    maps: "https://www.google.com/maps/search/?api=1&query=Lastres",
  },
];