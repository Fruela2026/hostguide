export type Supermercado = {
  id: number;
  nombre: string;
  descripcion: string;
  distancia: string;
  horario: string;
  imagen: string;
  maps: string;
  destacado: boolean;
};

export const supermercados: Supermercado[] = [
  {
  id: 1,
  nombre: "Mercadona",
  descripcion:
    "One of the most complete supermarkets for doing a large grocery shop during your stay.",
  distancia: "8 min walk",
  horario: "09:00 - 21:30",
  imagen: "/images/supermercados/mercadona.webp",
  maps: "https://www.google.com/maps/search/?api=1&query=Mercadona+El+Font%C3%A1n+Oviedo",
  destacado: true,
},
  {
  id: 2,
  nombre: "Alimerka",
  descripcion:
    "Asturian supermarket chain with an excellent selection of local and fresh products.",
  distancia: "5 min walk",
  horario: "09:00 - 21:30",
  imagen: "/images/supermercados/alimerka.jpg",
  maps: "https://www.google.com/maps/search/?api=1&query=Alimerka+Calle+Rosal+Oviedo",
  destacado: true,
},
  {
  id: 3,
  nombre: "Familia",
  descripcion:
    "Very convenient for everyday shopping.",
  distancia: "4 min walk",
  horario: "09:00 - 21:30",
  imagen: "/images/supermercados/familia.webp",
  maps: "https://www.google.com/maps/search/?api=1&query=Familia+Campomanes+Oviedo",
  destacado: false,
},
  {
  id: 4,
  nombre: "Masymas",
  descripcion:
    "Another good option for shopping during your stay.",
  distancia: "8 min walk",
  horario: "09:00 - 21:30",
  imagen: "/images/supermercados/masymas.jpg",
  maps: "https://www.google.com/maps/search/?api=1&query=Masymas+Foncalada+Oviedo",
  destacado: false,
},
  {
  id: 5,
  nombre: "PrimaPrix",
  descripcion:
    "Perfect for finding deals and premium brands, just a few steps from the apartment.",
  distancia: "2 min walk",
  horario: "09:30 - 21:30",
  imagen: "/images/supermercados/primaprix.jpg",
  maps: "https://www.google.com/maps/search/?api=1&query=PrimaPrix+Calle+Fruela+14+Oviedo",
  destacado: false,
},
];