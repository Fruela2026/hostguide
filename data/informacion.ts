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
    nombre: "Emergencias 112",
    descripcion:
      "Si necesita ayuda urgente (sanitaria, policía o bomberos), llame al 112. Funciona las 24 horas.",
    imagen: "/images/informacion/emergencias.png",
  },

  {
    id: 2,
    nombre: "Policía Nacional",
    descripcion:
      "Comisaría principal de Oviedo para cualquier incidencia o trámite policial.",
    imagen: "/images/informacion/policia.jpg",
    maps: "https://www.google.com/maps/search/?api=1&query=Comisaría+Policía+Nacional+Oviedo",
  },

  {
    id: 3,
    nombre: "Policía Local",
    descripcion:
      "Servicio de Policía Local de Oviedo para incidencias municipales y de tráfico.",
    imagen: "/images/informacion/policia-local.jpg",
    maps: "https://www.google.com/maps/search/?api=1&query=Policía+Local+Oviedo",
  },

  {
    id: 4,
    nombre: "HUCA",
    descripcion:
      "Hospital Universitario Central de Asturias, principal centro hospitalario de la región.",
    imagen: "/images/informacion/huca.jpg",
    maps: "https://www.google.com/maps/search/?api=1&query=HUCA+Oviedo",
  },

  {
    id: 5,
    nombre: "Farmacia de guardia",
    descripcion:
      "Consulte la farmacia de guardia más cercana en cualquier momento.",
    imagen: "/images/informacion/farmacia.jpg",
    maps: "https://www.google.com/maps/search/?api=1&query=Farmacia+Oviedo",
  },
];