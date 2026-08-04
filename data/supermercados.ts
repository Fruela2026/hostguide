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
      "Uno de los supermercados más completos para hacer una compra grande durante su estancia.",
    distancia: "8 min andando",
    horario: "09:00 - 21:30",
    imagen: "/images/supermercados/mercadona.webp",
    maps: "https://www.google.com/maps/search/?api=1&query=Mercadona+El+Font%C3%A1n+Oviedo",
    destacado: true,
  },
  {
    id: 2,
    nombre: "Alimerka",
    descripcion:
      "Cadena asturiana con una excelente selección de productos locales y frescos.",
    distancia: "5 min andando",
    horario: "09:00 - 21:30",
    imagen: "/images/supermercados/alimerka.jpg",
    maps: "https://www.google.com/maps/search/?api=1&query=Alimerka+Calle+Rosal+Oviedo",
    destacado: true,
  },
  {
    id: 3,
    nombre: "Familia",
    descripcion:
      "Muy cómodo para hacer compras del día a día.",
    distancia: "4 min andando",
    horario: "09:00 - 21:30",
    imagen: "/images/supermercados/familia.webp",
    maps: "https://www.google.com/maps/search/?api=1&query=Familia+Campomanes+Oviedo",
    destacado: false,
  },
  {
    id: 4,
    nombre: "Masymas",
    descripcion:
      "Otra buena opción para comprar durante su estancia.",
    distancia: "8 min andando",
    horario: "09:00 - 21:30",
    imagen: "/images/supermercados/masymas.jpg",
    maps: "https://www.google.com/maps/search/?api=1&query=Masymas+Foncalada+Oviedo",
    destacado: false,
  },
  {
    id: 5,
    nombre: "PrimaPrix",
    descripcion:
      "Perfecto para encontrar ofertas y primeras marcas, a solo unos pasos del apartamento.",
    distancia: "2 min andando",
    horario: "09:30 - 21:30",
    imagen: "/images/supermercados/primaprix.jpg",
    maps: "https://www.google.com/maps/search/?api=1&query=PrimaPrix+Calle+Fruela+14+Oviedo",
    destacado: false,
  },
];