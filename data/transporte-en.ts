export type Transporte = {
  id: number;
  nombre: string;
  descripcion: string;
  telefono?: string;
  imagen: string;
  maps: string;
};

export const transporte: Transporte[] = [
  {
    id: 1,
    nombre: "Asturias Airport",
    descripcion:
      "The main airport in Asturias, located around 45 minutes from Oviedo by car.",
    imagen: "/images/transporte/aeropuerto.jpg",
    maps: "https://www.google.com/maps/search/?api=1&query=Aeropuerto+de+Asturias",
  },

  {
    id: 2,
    nombre: "Oviedo Train Station",
    descripcion:
      "From here you can travel to different destinations in Asturias and throughout Spain.",
    imagen: "/images/transporte/tren.jpg",
    maps: "https://www.google.com/maps/search/?api=1&query=Estación+de+Tren+Oviedo",
  },

  {
    id: 3,
    nombre: "Bus Station",
    descripcion:
      "Connections throughout Asturias and the many cities across Spain. The transport company ALSA offers connections to Asturias Airport",
    imagen: "/images/transporte/autobuses.jpg",
    maps: "https://www.google.com/maps/search/?api=1&query=Estación+de+Autobuses+Oviedo",
  },

  {
    id: 4,
    nombre: "Oviedo Radio Taxi",
    descripcion:
      "24-hour taxi service available to travel confortably around the city.",
    telefono: "985 25 25 00",
    imagen: "/images/transporte/taxi.jpg",
    maps: "https://www.google.com/maps/search/?api=1&query=Parada+de+Taxi+Oviedo",
  },
];