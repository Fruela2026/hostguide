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

export const esculturas: LugarInteres[] = [
  {
  id: 1,
  nombre: "Mafalda",
  descripcion:
    "The charming protagonist created by Quino is one of the most beloved and photographed sculptures in Oviedo.",
  zona: "Campo de San Francisco",
  consejo:
    "There are usually people waiting to take a photo. If you go early, it will be much easier to find her without anyone around.",
  curiosidad:
    "It was installed as a tribute to the Argentine cartoonist Quino.",
  destacado: true,
  imagen: "/images/esculturas/mafalda.jpg",
  maps: "https://www.google.com/maps/search/?api=1&query=Mafalda+Oviedo",
},

  {
  id: 2,
  nombre: "Woody Allen",
  descripcion:
    "Sculpture dedicated to the American film director, a great admirer of Oviedo.",
  zona: "Calle Milicias Nacionales",
  consejo:
    "It is very close to Campoamor Theatre and Uría Street.",
  curiosidad:
    "Woody Allen once said that Oviedo was 'a city from a fairy tale'.",
  destacado: true,
  imagen: "/images/esculturas/woody-allen.jpg",
  maps: "https://www.google.com/maps/search/?api=1&query=Estatua+Woody+Allen+Oviedo",
},

  {
  id: 3,
  nombre: "La Regenta",
  descripcion:
    "Sculpture inspired by the famous character from Leopoldo Alas 'Clarín's' novel.",
  zona: "Plaza de la Catedral",
  consejo:
    "Take the opportunity to visit the Cathedral, which is right next to it.",
  destacado: true,
  imagen: "/images/esculturas/regenta.jpg",
  maps: "https://www.google.com/maps/search/?api=1&query=La+Regenta+Oviedo",
},

  {
  id: 4,
  nombre: "La Maternidad",
  descripcion:
    "Sculpture by Fernando Botero, recognizable for its characteristic large-volume figures.",
  zona: "Plaza de la Escandalera",
  consejo:
    "It is one of the most famous sculptures in Oviedo and a must-see stop.",
  curiosidad:
    "Fernando Botero is one of the most internationally renowned Latin American artists.",
  destacado: true,
  imagen: "/images/esculturas/maternidad.jpg",
  maps: "https://www.google.com/maps/search/?api=1&query=La+Maternidad+Botero+Oviedo",
},

  {
  id: 5,
  nombre: "Culís Monumentalibus",
  descripcion:
    "One of the most curious and photographed sculptures in Oviedo.",
  zona: "Plaza de Trascorrales",
  consejo:
    "It is in an area full of terraces, ideal for taking a break.",
  destacado: true,
  imagen: "/images/esculturas/culis-monumentalibus.jpg",
  maps: "https://www.google.com/maps/search/?api=1&query=Culis+Monumentalibus+Oviedo",
},

  {
  id: 6,
  nombre: "The Traveler",
  descripcion:
    "Sculpture depicting a traveler quietly observing the city.",
  zona: "Calle Uría",
  consejo:
    "It is easy to walk past it. Look around as you stroll through the area.",
  destacado: true,
  imagen: "/images/esculturas/viajero.jpg",
  maps: "https://maps.google.com/?q=Escultura+El+Viajero+Plaza+Porlier+Oviedo",
},
];