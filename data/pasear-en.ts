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
    "The best-known street in Oviedo. It is the city's main shopping street and a perfect place for a stroll.",
  zona: "Centro",
  consejo:
    "Take your time walking along it and stop at one of its cafés or shops.",
  destacado: true,
  imagen: "/images/pasear/uria.jpg",
  maps: "https://www.google.com/maps/search/?api=1&query=Calle+Uría+Oviedo",
},

  {
  id: 2,
  nombre: "Calle Pelayo",
  descripcion:
    "One of the most elegant streets in the city center, full of shops and very lively.",
  zona: "Centro",
  consejo:
    "It is perfect for connecting the train station with the historic center.",
  destacado: true,
  imagen: "/images/pasear/pelayo.jpg",
  maps: "https://www.google.com/maps/search/?api=1&query=Calle+Pelayo+Oviedo",
},
  {
  id: 3,
  nombre: "Plaza del Paraguas",
  descripcion:
    "One of the most charming corners of Oviedo's Old Town.",
  zona: "Old Town",
  consejo:
    "Ideal for taking a break and having a drink at one of its terraces.",
  destacado: true,
  imagen: "/images/pasear/paraguas.jpg",
  maps: "https://www.google.com/maps/search/?api=1&query=Plaza+del+Paraguas+Oviedo",
},

  {
  id: 4,
  nombre: "Plaza de Trascorrales",
  descripcion:
    "A lively square surrounded by bars and historic buildings.",
  zona: "Old Town",
  consejo:
    "Highly recommended at midday or in the late afternoon to enjoy the atmosphere.",
  destacado: true,
  imagen: "/images/pasear/trascorrales.jpg",
  maps: "https://www.google.com/maps/search/?api=1&query=Plaza+de+Trascorrales+Oviedo",
},

 {
  id: 5,
  nombre: "Plaza Porlier",
  descripcion:
    "An elegant square surrounded by historic buildings and very close to the Cathedral.",
  zona: "Historic Center",
  consejo:
    "Take the opportunity to also visit the University building and the Cathedral.",
  destacado: true,
  imagen: "/images/pasear/porlier.jpg",
  maps: "https://www.google.com/maps/search/?api=1&query=Plaza+Porlier+Oviedo",
},

  {
  id: 6,
  nombre: "Calle Mon",
  descripcion:
    "A lively street full of pubs, popular with young people looking to enjoy the nightlife. The surrounding streets are also full of places to go out and have a drink.",
  zona: "Old Town",
  consejo:
    "In the afternoon and at night, you can take some nice photos of the street with the Cathedral in the background.",
  destacado: true,
  imagen: "/images/pasear/mon.jpg",
  maps: "https://www.google.com/maps/search/?api=1&query=Calle+Mon+Oviedo",
},
];