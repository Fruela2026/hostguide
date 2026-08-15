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
    nombre: "Oviedo Cathedral",
    descripcion:
      "The most iconic monument in the city and a must-see visit. Inside you will find the Holy Chamber, declared a UNESCO World Heritage Site.",
    tiempo: "10 min walk",
    consejo:
      "If possible, visit early in the morning. The square is usually much quieter and it is the best time to take photographs.",
    curiosidad:
      "The Cathedral tower is one of the great symbols of Oviedo and can be seen from many parts of the city.",
    destacado: true,
    imagen: "/images/imprescindibles/catedral.jpg",
    maps: "https://www.google.com/maps/search/?api=1&query=Catedral+de+Oviedo",
  },
  {
    id: 2,
    nombre: "Campo de San Francisco",
    descripcion:
      "Oviedo's main urban park. A perfect place to walk, relax or enjoy a green space right in the city centre.",
    tiempo: "8 min walk",
    consejo:
      "Don't leave without looking for Mafalda, one of the most photographed sculptures in the city.",
    destacado: true,
    imagen: "/images/imprescindibles/campo-san-francisco.jpg",
    maps: "https://www.google.com/maps/search/?api=1&query=Campo+de+San+Francisco+Oviedo",
  },
  {
    id: 3,
    nombre: "Fontán Market",
    descripcion:
      "One of the liveliest places in Oviedo. Here you will find Asturian products and the authentic spirit of the city.",
    tiempo: "10 min walk",
    consejo:
      "If possible, visit in the morning, especially on Thursdays, Saturdays or Sundays, when the area is livelier.",
    destacado: true,
    imagen: "/images/imprescindibles/mercado-fontan.jpg",
    maps: "https://www.google.com/maps/search/?api=1&query=Mercado+del+Fontán+Oviedo",
  },
  {
    id: 4,
    nombre: "Gascona Street",
    descripcion:
      "Known as the Cider Boulevard, it is home to some of the most famous cider houses in Oviedo.",
    tiempo: "12 min walk",
    consejo:
      "If you have never seen cider being poured the traditional way, this is the best place to experience it.",
    curiosidad:
      "Pouring cider from a height helps to oxygenate it and enhances its flavour.",
    destacado: true,
    imagen: "/images/imprescindibles/gascona.jpg",
    maps: "https://www.google.com/maps/search/?api=1&query=Calle+Gascona+Oviedo",
  },
  {
    id: 5,
    nombre: "Campoamor Theatre",
    descripcion:
      "One of the most representative buildings in Oviedo and the venue for the Princess of Asturias Awards.",
    tiempo: "7 min walk",
    consejo:
      "Also visit the nearby Plaza de la Escandalera to complete your walk.",
    destacado: true,
    imagen: "/images/imprescindibles/campoamor.jpg",
    maps: "https://www.google.com/maps/search/?api=1&query=Teatro+Campoamor+Oviedo",
  },
  {
    id: 6,
    nombre: "Museum of Fine Arts of Asturias",
    descripcion:
      "One of the most important museums in northern Spain, with works ranging from the Middle Ages to contemporary art.",
    tiempo: "10 min walk",
    consejo:
      "Admission is free and it is worth setting aside at least an hour to explore its galleries.",
    destacado: true,
    imagen: "/images/imprescindibles/bellas-artes.jpg",
    maps: "https://www.google.com/maps/search/?api=1&query=Museo+de+Bellas+Artes+de+Asturias",
  },
  {
    id: 7,
    nombre: "Plaza de la Escandalera",
    descripcion:
      "One of the best-known meeting points in Oviedo and the place where several of its main streets converge.",
    tiempo: "6 min walk",
    consejo:
      "It is a good starting point for a walking route through the historic centre.",
    destacado: true,
    imagen: "/images/imprescindibles/escandalera.jpg",
    maps: "https://www.google.com/maps/search/?api=1&query=Plaza+de+la+Escandalera+Oviedo",
  },
  {
    id: 8,
    nombre: "Historic Building of the University of Oviedo",
    descripcion:
      "Founded in 1608, the University of Oviedo is one of the most important institutions in Asturias, and its historic building is well worth a visit.",
    tiempo: "9 min walk",
    consejo:
      "Take a look at the inner courtyard. It is one of the most beautiful and lesser-known corners of the city centre.",
    curiosidad:
      "Some of the most prominent figures in Asturias's recent history have passed through its classrooms.",
    destacado: true,
    imagen: "/images/imprescindibles/universidad.jpg",
    maps: "https://www.google.com/maps/search/?api=1&query=Edificio+Histórico+Universidad+de+Oviedo",
  },
];