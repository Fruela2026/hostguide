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
    
  "The jewel of Asturian pre-Romanesque architecture and one of the most important monuments in Asturias. Declared a UNESCO World Heritage Site.",
    tiempo: "15 min by car",
    consejo:
     
  "The best time to visit is in the morning or at sunset, when there are fewer visitors and the light highlights the stone of the building.", 
    curiosidad: "It was originally not a church, but a palace built in the 9th century for King Ramiro I.",
      
    destacado: true,
    coche: true,
    imagen: "/images/naranco/santa-maria.jpg",
    maps: "https://www.google.com/maps/search/?api=1&query=Santa+María+del+Naranco",
  },

  {
    id: 2,
    nombre: "San Miguel de Lillo",
    descripcion:
  "Small pre-Romanesque church located just a few metres from Santa María del Naranco.",

    tiempo: "15 min by car",
    consejo:
  "Visit it on the same day as Santa María del Naranco, as they are very close to each other.",
      
    destacado: true,
    coche: true,
    imagen: "/images/naranco/san-miguel.jpg",
    maps: "https://www.google.com/maps/search/?api=1&query=San+Miguel+de+Lillo",
  },

  {
    id: 3,
    nombre: "Monument to the  sacred Heart",
    descripcion:
      "Great sculpture located at the top of Mount Naranco with privileged views over Oviedo.",
    tiempo: "18 min by car",
    consejo:
      "if the day is clear, you can enjoy a spectacular panoramic view of the whole city.",
    destacado: true,
    coche: true,
    imagen: "/images/naranco/sagrado-corazon.jpg",
    maps: "https://www.google.com/maps/search/?api=1&query=Monumento+al+Sagrado+Corazón+Oviedo",
  },

  {
    id: 4,
    nombre: "Naranco Viewpoint",
    descripcion:
  "One of the best places to admire Oviedo from above.",
      
    tiempo: "18 min by car",
    consejo:
    
  "At sunset, the views are especially beautiful and it is a perfect place for taking photos.",
    destacado: true,
    coche: true,
    imagen: "/images/naranco/mirador.jpg",
    maps: "https://www.google.com/maps/search/?api=1&query=Mirador+del+Naranco+Oviedo",
  },
];