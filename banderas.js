// Banderas de las comunidades autónomas.
// Imágenes de Wikimedia Commons: cada una tiene su licencia y su página de origen.
// x, y, ancho y alto dicen dónde se dibuja la bandera dentro del mapa.

const banderas = {
  "Andalucía": { imagen: "banderas/andalucia.png", x: 279, y: 368.5, ancho: 42, alto: 28, fuente: "https://commons.wikimedia.org/wiki/File:Flag_of_Andaluc%C3%ADa.svg", licencia: "CC BY-SA 4.0" },
  "Aragón": { imagen: "banderas/aragon.png", x: 466.1, y: 134.8, ancho: 42, alto: 28, fuente: "https://commons.wikimedia.org/wiki/File:Flag_of_Aragon.svg", licencia: "CC BY-SA 3.0" },
  "Asturias": { imagen: "banderas/asturias.png", x: 236.4, y: 26.8, ancho: 24.6, alto: 16.4, fuente: "https://commons.wikimedia.org/wiki/File:Flag_of_Asturias.svg", licencia: "Public domain" },
  "Islas Baleares": { imagen: "banderas/islas-baleares.png", x: 647.8, y: 252.5, ancho: 20.5, alto: 13.7, fuente: "https://commons.wikimedia.org/wiki/File:Flag_of_the_Balearic_Islands.svg", licencia: "CC0" },
  "Canarias": { imagen: "banderas/canarias.png", x: 25, y: 496, ancho: 36, alto: 24, fuente: "https://commons.wikimedia.org/wiki/File:Flag_of_the_Canary_Islands.svg", licencia: "Public domain" },
  "Cantabria": { imagen: "banderas/cantabria.png", x: 319.7, y: 35.7, ancho: 21.1, alto: 14.1, fuente: "https://commons.wikimedia.org/wiki/File:Flag_of_Cantabria.svg", licencia: "CC BY-SA 2.5" },
  "Castilla-La Mancha": { imagen: "banderas/castilla-la-mancha.png", x: 380.6, y: 260.8, ancho: 42, alto: 28, fuente: "https://commons.wikimedia.org/wiki/File:Flag_of_Castile-La_Mancha.svg", licencia: "Public domain" },
  "Castilla y León": { imagen: "banderas/castilla-y-leon.png", x: 278.8, y: 108.7, ancho: 42, alto: 32.3, fuente: "https://commons.wikimedia.org/wiki/File:Flag_of_Castile_and_Le%C3%B3n.svg", licencia: "CC BY 3.0" },
  "Cataluña": { imagen: "banderas/cataluna.png", x: 564, y: 110.8, ancho: 42, alto: 28, fuente: "https://commons.wikimedia.org/wiki/File:Flag_of_Catalonia.svg", licencia: "Public domain" },
  "Comunidad Valenciana": { imagen: "banderas/comunidad-valenciana.png", x: 467.3, y: 252.6, ancho: 32.8, alto: 21.8, fuente: "https://commons.wikimedia.org/wiki/File:Flag_of_the_Valencian_Community_(2x3).svg", licencia: "Public domain" },
  "Extremadura": { imagen: "banderas/extremadura.png", x: 222.8, y: 270.5, ancho: 42, alto: 28, fuente: "https://commons.wikimedia.org/wiki/File:Flag_of_Extremadura,_Spain_(with_coat_of_arms).svg", licencia: "Public domain" },
  "Galicia": { imagen: "banderas/galicia.png", x: 135.8, y: 55.6, ancho: 42, alto: 28, fuente: "https://commons.wikimedia.org/wiki/File:Flag_of_Galicia.svg", licencia: "Public domain" },
  "Comunidad de Madrid": { imagen: "banderas/comunidad-de-madrid.png", x: 330.4, y: 194.4, ancho: 29.5, alto: 18.8, fuente: "https://commons.wikimedia.org/wiki/File:Flag_of_the_Community_of_Madrid.svg", licencia: "CC0" },
  "Región de Murcia": { imagen: "banderas/region-de-murcia.png", x: 433, y: 345.9, ancho: 35.7, alto: 23.8, fuente: "https://commons.wikimedia.org/wiki/File:Flag_of_the_Region_of_Murcia.svg", licencia: "CC0" },
  "Navarra": { imagen: "banderas/navarra.png", x: 421.9, y: 61.4, ancho: 35.6, alto: 23.7, fuente: "https://commons.wikimedia.org/wiki/File:Flag_of_Navarre.svg", licencia: "Public domain" },
  "País Vasco": { imagen: "banderas/pais-vasco.png", x: 384.1, y: 42, ancho: 29.8, alto: 16.7, fuente: "https://commons.wikimedia.org/wiki/File:Flag_of_the_Basque_Country.svg", licencia: "CC BY-SA 2.5" },
  "La Rioja": { imagen: "banderas/la-rioja.png", x: 381.8, y: 88.3, ancho: 18.2, alto: 12.1, fuente: "https://commons.wikimedia.org/wiki/File:Flag_of_La_Rioja_(with_coat_of_arms).svg", licencia: "CC BY 2.5" },
  "Ceuta": { imagen: "banderas/ceuta.png", fuente: "https://commons.wikimedia.org/wiki/File:Flag_of_Ceuta.svg", licencia: "CC BY-SA 4.0" },
  "Melilla": { imagen: "banderas/melilla.png", fuente: "https://commons.wikimedia.org/wiki/File:Flag_of_Melilla.svg", licencia: "CC BY-SA 3.0" }
};
