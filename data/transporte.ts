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
    nombre: "Aeropuerto de Asturias",
    descripcion:
      "El aeropuerto principal de Asturias, situado a unos 45 minutos de Oviedo en coche.",
    imagen: "/images/transporte/aeropuerto.jpg",
    maps: "https://www.google.com/maps/search/?api=1&query=Aeropuerto+de+Asturias",
  },

  {
    id: 2,
    nombre: "Estación de Tren de Oviedo",
    descripcion:
      "Desde aquí podrá viajar a distintas ciudades de Asturias y del resto de España.",
    imagen: "/images/transporte/tren.jpg",
    maps: "https://www.google.com/maps/search/?api=1&query=Estación+de+Tren+Oviedo",
  },

  {
    id: 3,
    nombre: "Estación de Autobuses",
    descripcion:
      "Conexiones con toda Asturias y numerosas ciudades españolas. La compañia de transportes ALSA ofrece conexión con el Aeropuerto de Asturias",
    imagen: "/images/transporte/autobuses.jpg",
    maps: "https://www.google.com/maps/search/?api=1&query=Estación+de+Autobuses+Oviedo",
  },

  {
    id: 4,
    nombre: "Radio Taxi Oviedo",
    descripcion:
      "Servicio de taxi disponible las 24 horas para desplazarse cómodamente por la ciudad.",
    telefono: "985 25 25 00",
    imagen: "/images/transporte/taxi.jpg",
    maps: "https://www.google.com/maps/search/?api=1&query=Parada+de+Taxi+Oviedo",
  },
];