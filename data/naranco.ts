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

export const naranco: LugarInteres[] = [
  {
    id: 1,
    nombre: "Santa María del Naranco",
    descripcion:
      "La joya del prerrománico asturiano y uno de los monumentos más importantes de Asturias. Declarada Patrimonio de la Humanidad por la UNESCO.",
    tiempo: "15 min en coche",
    consejo:
      "La mejor hora para visitarla es por la mañana o al atardecer, cuando hay menos visitantes y la luz resalta la piedra del edificio.",
    curiosidad:
      "Originalmente no fue una iglesia, sino un palacio construido en el siglo IX para el rey Ramiro I.",
    destacado: true,
    coche: true,
    imagen: "/images/naranco/santa-maria.jpg",
    maps: "https://www.google.com/maps/search/?api=1&query=Santa+María+del+Naranco",
  },

  {
    id: 2,
    nombre: "San Miguel de Lillo",
    descripcion:
      "Pequeña iglesia prerrománica situada a pocos metros de Santa María del Naranco.",
    tiempo: "15 min en coche",
    consejo:
      "Visítela el mismo día que Santa María del Naranco, ya que están muy cerca una de otra.",
    destacado: true,
    coche: true,
    imagen: "/images/naranco/san-miguel.jpg",
    maps: "https://www.google.com/maps/search/?api=1&query=San+Miguel+de+Lillo",
  },

  {
    id: 3,
    nombre: "Monumento al Sagrado Corazón",
    descripcion:
      "Gran escultura situada en la cima del Naranco con unas vistas privilegiadas sobre Oviedo.",
    tiempo: "18 min en coche",
    consejo:
      "Si el día está despejado podrá contemplar una panorámica espectacular de toda la ciudad.",
    destacado: true,
    coche: true,
    imagen: "/images/naranco/sagrado-corazon.jpg",
    maps: "https://www.google.com/maps/search/?api=1&query=Monumento+al+Sagrado+Corazón+Oviedo",
  },

  {
    id: 4,
    nombre: "Mirador del Naranco",
    descripcion:
      "Uno de los mejores lugares para contemplar Oviedo desde las alturas.",
    tiempo: "18 min en coche",
    consejo:
      "Al atardecer las vistas son especialmente bonitas y es un lugar perfecto para hacer fotografías.",
    destacado: true,
    coche: true,
    imagen: "/images/naranco/mirador.jpg",
    maps: "https://www.google.com/maps/search/?api=1&query=Mirador+del+Naranco+Oviedo",
  },
];