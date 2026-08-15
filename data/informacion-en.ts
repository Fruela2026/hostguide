export type Informacion = {
  id: number;
  nombre: string;
  descripcion: string;
  imagen: string;
  maps?: string;
};

export const informacion: Informacion[] = [
  {
  id: 1,
  nombre: "Emergency Services 112",
  descripcion:
    "If you need urgent help (medical services, police or firefighters), call 112. It operates 24 hours a day.",
  imagen: "/images/informacion/emergencias.png",
},

  {
  id: 2,
  nombre: "National Police",
  descripcion:
    "Main police station in Oviedo for any incident or police procedure.",
  imagen: "/images/informacion/policia.jpg",
  maps: "https://www.google.com/maps/search/?api=1&query=Comisaría+Policía+Nacional+Oviedo",
},

  {
  id: 3,
  nombre: "Local Police",
  descripcion:
    "Oviedo Local Police service for municipal and traffic-related incidents.",
  imagen: "/images/informacion/policia-local.jpg",
  maps: "https://www.google.com/maps/search/?api=1&query=Policía+Local+Oviedo",
},

  

  {
  id: 4,
  nombre: "HUCA",
  descripcion:
    "Central University Hospital of Asturias, the main hospital in the region.",
  imagen: "/images/informacion/huca.jpg",
  maps: "https://www.google.com/maps/search/?api=1&query=HUCA+Oviedo",
},
{
  id: 5,
  nombre: "On-Call Pharmacy",
  descripcion:
    "Find the nearest on-call pharmacy at any time.",
  imagen: "/images/informacion/farmacia.jpg",
  maps: "https://www.google.com/maps/search/?api=1&query=Farmacia+Oviedo",
},
];