// Fotos de los platos, de Wikimedia Commons (el banco de imágenes libre de la Wikipedia).
// Las fotos no están guardadas en el proyecto: se muestran directamente desde Wikimedia.
// Cada foto tiene su autor y su licencia: hay que mostrarlos para respetar a quien la hizo.
// El nombre de cada plato tiene que coincidir EXACTAMENTE con el de datos.js.

const fotos = {
  "Gazpacho": {
    url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c0/Gazpacho_Cazuela_Barro.jpg/960px-Gazpacho_Cazuela_Barro.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    autor: "Bocadorada",
    licencia: "CC BY-SA 2.0",
    fuente: "https://commons.wikimedia.org/wiki/File:Gazpacho_Cazuela_Barro.jpg"
  },
  "Salmorejo": {
    url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/eb/Salmorejo_cordobes.jpg/960px-Salmorejo_cordobes.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    autor: "Javier Lastras from España/Spain",
    licencia: "CC BY 2.0",
    fuente: "https://commons.wikimedia.org/wiki/File:Salmorejo_cordobes.jpg"
  },
  "Jamón ibérico": {
    url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2d/Jam%C3%B3n_bellota_Mu%C3%B1ana.jpeg/960px-Jam%C3%B3n_bellota_Mu%C3%B1ana.jpeg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    autor: "Xemenendura",
    licencia: "CC BY-SA 3.0",
    fuente: "https://commons.wikimedia.org/wiki/File:Jam%C3%B3n_bellota_Mu%C3%B1ana.jpeg"
  },
  "Pescaíto frito": {
    url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/29/Frito_gaditano-_2009.jpg/960px-Frito_gaditano-_2009.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    autor: "Tamorlan",
    licencia: "CC BY 3.0",
    fuente: "https://commons.wikimedia.org/wiki/File:Frito_gaditano-_2009.jpg"
  },
  "Pestiños": {
    url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/13/Pesti%C3%B1o.jpg/960px-Pesti%C3%B1o.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    autor: "Ismael Olea",
    licencia: "Public domain",
    fuente: "https://commons.wikimedia.org/wiki/File:Pesti%C3%B1o.jpg"
  },
  "Borrajas": {
    url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/14/Borago_officinalis_02.jpg/960px-Borago_officinalis_02.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    autor: "Aleksandrs Balodis",
    licencia: "CC BY-SA 4.0",
    fuente: "https://commons.wikimedia.org/wiki/File:Borago_officinalis_02.jpg"
  },
  "Migas": {
    url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/ba/Migas.PNG/960px-Migas.PNG?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    autor: "Nanow",
    licencia: "CC BY-SA 3.0",
    fuente: "https://commons.wikimedia.org/wiki/File:Migas.PNG"
  },
  "Ternasco de Aragón": {
    url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/29/TernascoAragonDO-Pierna.JPG/960px-TernascoAragonDO-Pierna.JPG?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    autor: "Tamorlan",
    licencia: "Public domain",
    fuente: "https://commons.wikimedia.org/wiki/File:TernascoAragonDO-Pierna.JPG"
  },
  "Frutas de Aragón": {
    url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c8/Frutas_de_Arag%C3%B3n_tradicionales.jpg/960px-Frutas_de_Arag%C3%B3n_tradicionales.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    autor: "Chavi1971",
    licencia: "CC BY-SA 4.0",
    fuente: "https://commons.wikimedia.org/wiki/File:Frutas_de_Arag%C3%B3n_tradicionales.jpg"
  },
  "Queso de Cabrales": {
    url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bf/Cabrales_blue_Cheese.jpg/960px-Cabrales_blue_Cheese.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    autor: "PDPhoto.org",
    licencia: "Public domain",
    fuente: "https://commons.wikimedia.org/wiki/File:Cabrales_blue_Cheese.jpg"
  },
  "Fabada asturiana": {
    url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/77/Fabada_en_cazuela_de_barro.jpg/960px-Fabada_en_cazuela_de_barro.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    autor: "Juan J. Martínez from Valencia, España",
    licencia: "CC BY-SA 2.0",
    fuente: "https://commons.wikimedia.org/wiki/File:Fabada_en_cazuela_de_barro.jpg"
  },
  "Cachopo": {
    url: "https://upload.wikimedia.org/wikipedia/commons/9/95/Dedicado_a_los_amantes_del_cachopo.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
    autor: "César",
    licencia: "CC BY-SA 2.0",
    fuente: "https://commons.wikimedia.org/wiki/File:Dedicado_a_los_amantes_del_cachopo.jpg"
  },
  "Arroz con leche": {
    url: "https://upload.wikimedia.org/wikipedia/commons/b/ba/Arroz_con_leche.png?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
    autor: "Eli123seo",
    licencia: "CC BY-SA 4.0",
    fuente: "https://commons.wikimedia.org/wiki/File:Arroz_con_leche.png"
  },
  "Sobrasada": {
    url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f7/Sobrassada.jpg/960px-Sobrassada.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    autor: "Slastic",
    licencia: "Public domain",
    fuente: "https://commons.wikimedia.org/wiki/File:Sobrassada.jpg"
  },
  "Tumbet": {
    url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/58/Tombet.jpg/960px-Tombet.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    autor: "Paucabot",
    licencia: "CC BY-SA 3.0",
    fuente: "https://commons.wikimedia.org/wiki/File:Tombet.jpg"
  },
  "Caldereta de langosta": {
    url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/21/Caldereta_llagosta.jpg/960px-Caldereta_llagosta.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    autor: "Antoni Salvà",
    licencia: "CC BY-SA 3.0",
    fuente: "https://commons.wikimedia.org/wiki/File:Caldereta_llagosta.jpg"
  },
  "Ensaimada": {
    url: "https://upload.wikimedia.org/wikipedia/commons/5/50/Ensaimada_3.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
    autor: "Desconocido",
    licencia: "Uso libre",
    fuente: "https://commons.wikimedia.org/wiki/File:Ensaimada_3.jpg"
  },
  "Papas arrugadas con mojo": {
    url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/87/Papasarrugadas.jpg/960px-Papasarrugadas.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    autor: "Fer..",
    licencia: "CC BY 2.0",
    fuente: "https://commons.wikimedia.org/wiki/File:Papasarrugadas.jpg"
  },
  "Queso majorero": {
    url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/14/Queso_Majorero_en_el_Club_del_Queso_de_Mumum%C3%ADo_de_Diciembre_2011.jpg/960px-Queso_Majorero_en_el_Club_del_Queso_de_Mumum%C3%ADo_de_Diciembre_2011.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    autor: "Mumumío (www.mumumío.com)",
    licencia: "CC BY 2.0",
    fuente: "https://commons.wikimedia.org/wiki/File:Queso_Majorero_en_el_Club_del_Queso_de_Mumum%C3%ADo_de_Diciembre_2011.jpg"
  },
  "Escaldón de gofio": {
    url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c2/Escald%C3%B3n_de_gofio.jpg/960px-Escald%C3%B3n_de_gofio.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    autor: "Mentxuwiki",
    licencia: "CC BY-SA 4.0",
    fuente: "https://commons.wikimedia.org/wiki/File:Escald%C3%B3n_de_gofio.jpg"
  },
  "Sancocho canario": {
    url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c0/Sancocho_canario.JPG/960px-Sancocho_canario.JPG?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    autor: "Canario1",
    licencia: "CC BY-SA 4.0",
    fuente: "https://commons.wikimedia.org/wiki/File:Sancocho_canario.JPG"
  },
  "Bienmesabe": {
    url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/70/CanaryBienmesabe.jpg/960px-CanaryBienmesabe.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    autor: "AnticoMu90",
    licencia: "CC0",
    fuente: "https://commons.wikimedia.org/wiki/File:CanaryBienmesabe.jpg"
  },
  "Anchoas de Santoña": {
    url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/56/Anchoas_de_Santo%C3%B1a.jpg/960px-Anchoas_de_Santo%C3%B1a.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    autor: "Zarateman",
    licencia: "CC0",
    fuente: "https://commons.wikimedia.org/wiki/File:Anchoas_de_Santo%C3%B1a.jpg"
  },
  "Cocido montañés": {
    url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f7/Highlander_stew.jpg/960px-Highlander_stew.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    autor: "Jorge Sanz",
    licencia: "CC BY-SA 2.0",
    fuente: "https://commons.wikimedia.org/wiki/File:Highlander_stew.jpg"
  },
  "Sobaos pasiegos": {
    url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d0/Sobaos-Pasteleria-2009.jpg/960px-Sobaos-Pasteleria-2009.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    autor: "Tamorlan",
    licencia: "CC BY 3.0",
    fuente: "https://commons.wikimedia.org/wiki/File:Sobaos-Pasteleria-2009.jpg"
  },
  "Quesada pasiega": {
    url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/37/Reinosa_009_Quesadas.jpg/960px-Reinosa_009_Quesadas.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    autor: "Valdavia",
    licencia: "CC BY-SA 3.0",
    fuente: "https://commons.wikimedia.org/wiki/File:Reinosa_009_Quesadas.jpg"
  },
  "Queso manchego": {
    url: "https://upload.wikimedia.org/wikipedia/commons/5/59/Manchego.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
    autor: "Zerohund",
    licencia: "CC BY-SA 3.0",
    fuente: "https://commons.wikimedia.org/wiki/File:Manchego.jpg"
  },
  "Pisto manchego": {
    url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/93/Pisto.jpg/960px-Pisto.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    autor: "Boca Dorada",
    licencia: "CC BY-SA 2.0",
    fuente: "https://commons.wikimedia.org/wiki/File:Pisto.jpg"
  },
  "Gachas": {
    url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/58/Gachas_Manchegas.jpg/960px-Gachas_Manchegas.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    autor: "JUSEPPE",
    licencia: "CC0",
    fuente: "https://commons.wikimedia.org/wiki/File:Gachas_Manchegas.jpg"
  },
  "Mazapán de Toledo": {
    url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6f/Mazap%C3%A1n-Casa_Mira-2009.jpg/960px-Mazap%C3%A1n-Casa_Mira-2009.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    autor: "Tamorlan",
    licencia: "CC BY 3.0",
    fuente: "https://commons.wikimedia.org/wiki/File:Mazap%C3%A1n-Casa_Mira-2009.jpg"
  },
  "Morcilla de Burgos": {
    url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/67/Morcilla_de_Burgos_-_2009.jpg/960px-Morcilla_de_Burgos_-_2009.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    autor: "Tamorlan",
    licencia: "CC BY 3.0",
    fuente: "https://commons.wikimedia.org/wiki/File:Morcilla_de_Burgos_-_2009.jpg"
  },
  "Cecina de León": {
    url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cb/Cecina_de_vacuno_curada.jpg/960px-Cecina_de_vacuno_curada.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    autor: "Juan Emilio Prades Bel",
    licencia: "CC BY-SA 4.0",
    fuente: "https://commons.wikimedia.org/wiki/File:Cecina_de_vacuno_curada.jpg"
  },
  "Lechazo asado": {
    url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/31/Plato_de_lechazo%2C_Valladolid.jpg/960px-Plato_de_lechazo%2C_Valladolid.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    autor: "Xavier Béjar",
    licencia: "CC BY-SA 2.0",
    fuente: "https://commons.wikimedia.org/wiki/File:Plato_de_lechazo,_Valladolid.jpg"
  },
  "Cochinillo de Segovia": {
    url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/07/Cochinillo_asado-Madrid.jpg/960px-Cochinillo_asado-Madrid.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    autor: "Tamorlan",
    licencia: "CC BY 3.0",
    fuente: "https://commons.wikimedia.org/wiki/File:Cochinillo_asado-Madrid.jpg"
  },
  "Yemas de Santa Teresa": {
    url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/04/Yemas_-_Mallorquina.jpg/960px-Yemas_-_Mallorquina.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    autor: "Tamorlan",
    licencia: "CC BY 3.0",
    fuente: "https://commons.wikimedia.org/wiki/File:Yemas_-_Mallorquina.jpg"
  },
  "Pa amb tomàquet": {
    url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f1/Pan_con_Tumaca.jpg/960px-Pan_con_Tumaca.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    autor: "Javier Lastras from España/Spain",
    licencia: "CC BY 2.0",
    fuente: "https://commons.wikimedia.org/wiki/File:Pan_con_Tumaca.jpg"
  },
  "Escalivada": {
    url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/98/Escalivada_al_restaurant_Dolceta_2_%28Barcelona%29.jpg/960px-Escalivada_al_restaurant_Dolceta_2_%28Barcelona%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    autor: "Javier Lastras",
    licencia: "CC BY 2.0",
    fuente: "https://commons.wikimedia.org/wiki/File:Escalivada_al_restaurant_Dolceta_2_(Barcelona).jpg"
  },
  "Calçots con salsa romesco": {
    url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/25/Paret_de_cal%C3%A7ots.jpg/960px-Paret_de_cal%C3%A7ots.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    autor: "Laia Solanellas from Reus, Catalonia",
    licencia: "CC BY 2.0",
    fuente: "https://commons.wikimedia.org/wiki/File:Paret_de_cal%C3%A7ots.jpg"
  },
  "Butifarra amb mongetes": {
    url: "https://upload.wikimedia.org/wikipedia/commons/d/d6/Butifarra_amb_seques.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
    autor: "Txapulín",
    licencia: "CC BY 2.0",
    fuente: "https://commons.wikimedia.org/wiki/File:Butifarra_amb_seques.jpg"
  },
  "Crema catalana": {
    url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/49/Food_in_Catalonia_06.jpg/960px-Food_in_Catalonia_06.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    autor: "Kritzolina",
    licencia: "CC BY-SA 4.0",
    fuente: "https://commons.wikimedia.org/wiki/File:Food_in_Catalonia_06.jpg"
  },
  "Esgarraet": {
    url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b7/Esgarraet_-_Malvarosa.JPG/960px-Esgarraet_-_Malvarosa.JPG?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    autor: "Tamorlan",
    licencia: "CC BY-SA 3.0",
    fuente: "https://commons.wikimedia.org/wiki/File:Esgarraet_-_Malvarosa.JPG"
  },
  "Paella valenciana": {
    url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ed/01_Paella_Valenciana_original.jpg/960px-01_Paella_Valenciana_original.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    autor: "Jan Harenburg",
    licencia: "CC BY-SA 4.0",
    fuente: "https://commons.wikimedia.org/wiki/File:01_Paella_Valenciana_original.jpg"
  },
  "All i pebre": {
    url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b5/All-i-pebre_%28Meliana%29.jpg/960px-All-i-pebre_%28Meliana%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    autor: "Espencat",
    licencia: "Public domain",
    fuente: "https://commons.wikimedia.org/wiki/File:All-i-pebre_(Meliana).jpg"
  },
  "Horchata con fartons": {
    url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a3/Fartons_Polo.jpg/960px-Fartons_Polo.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    autor: "Marga1",
    licencia: "CC BY 3.0",
    fuente: "https://commons.wikimedia.org/wiki/File:Fartons_Polo.jpg"
  },
  "Turrón de Jijona": {
    url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5a/Turr%C3%B3n_de_Jijona_%28Mallorquina%29.jpg/960px-Turr%C3%B3n_de_Jijona_%28Mallorquina%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    autor: "Tamorlan",
    licencia: "CC BY 3.0",
    fuente: "https://commons.wikimedia.org/wiki/File:Turr%C3%B3n_de_Jijona_(Mallorquina).jpg"
  },
  "Torta del Casar": {
    url: "https://upload.wikimedia.org/wikipedia/commons/f/f9/Torta_del_Casar.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
    autor: "MollySVH",
    licencia: "CC BY 2.0",
    fuente: "https://commons.wikimedia.org/wiki/File:Torta_del_Casar.jpg"
  },
  "Migas extremeñas": {
    url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/ba/Migas.PNG/960px-Migas.PNG?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    autor: "Nanow",
    licencia: "CC BY-SA 3.0",
    fuente: "https://commons.wikimedia.org/wiki/File:Migas.PNG"
  },
  "Caldereta de cordero": {
    url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6f/Caldereta_de_Cordero_-_2015.JPG/960px-Caldereta_de_Cordero_-_2015.JPG?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    autor: "Tamorlan",
    licencia: "CC BY-SA 4.0",
    fuente: "https://commons.wikimedia.org/wiki/File:Caldereta_de_Cordero_-_2015.JPG"
  },
  "Técula mécula": {
    url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7e/T%C3%A9cula_M%C3%A9cula_%284213483210%29.jpg/960px-T%C3%A9cula_M%C3%A9cula_%284213483210%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    autor: "Daniel Sebastián Cueto",
    licencia: "CC BY-SA 2.0",
    fuente: "https://commons.wikimedia.org/wiki/File:T%C3%A9cula_M%C3%A9cula_(4213483210).jpg"
  },
  "Empanada gallega": {
    url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b7/Empanadas_gallegas-diversia.jpg/960px-Empanadas_gallegas-diversia.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    autor: "Tamorlan",
    licencia: "CC BY 3.0",
    fuente: "https://commons.wikimedia.org/wiki/File:Empanadas_gallegas-diversia.jpg"
  },
  "Pulpo á feira": {
    url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/97/Raci%C3%B3nPulpo.jpg/960px-Raci%C3%B3nPulpo.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    autor: "Tamorlan",
    licencia: "CC BY-SA 3.0",
    fuente: "https://commons.wikimedia.org/wiki/File:Raci%C3%B3nPulpo.jpg"
  },
  "Lacón con grelos": {
    url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/16/Cocido_galego._Galicia_%28Spain%29.jpg/960px-Cocido_galego._Galicia_%28Spain%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    autor: "Juan Mejuto",
    licencia: "CC BY-SA 2.0",
    fuente: "https://commons.wikimedia.org/wiki/File:Cocido_galego._Galicia_(Spain).jpg"
  },
  "Tarta de Santiago": {
    url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/ce/Tarta_de_Santiago-2009.jpg/960px-Tarta_de_Santiago-2009.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    autor: "Tamorlan",
    licencia: "CC BY 3.0",
    fuente: "https://commons.wikimedia.org/wiki/File:Tarta_de_Santiago-2009.jpg"
  },
  "Bocadillo de calamares": {
    url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e4/Ca%C3%B1a_y_Bocadillo_0628.jpg/960px-Ca%C3%B1a_y_Bocadillo_0628.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    autor: "Tamorlan",
    licencia: "CC BY 3.0",
    fuente: "https://commons.wikimedia.org/wiki/File:Ca%C3%B1a_y_Bocadillo_0628.jpg"
  },
  "Cocido madrileño": {
    url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/39/CocidoMadrile%C3%B1o.jpg/960px-CocidoMadrile%C3%B1o.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    autor: "Tnarik",
    licencia: "CC BY-SA 2.0",
    fuente: "https://commons.wikimedia.org/wiki/File:CocidoMadrile%C3%B1o.jpg"
  },
  "Callos a la madrileña": {
    url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cd/Callos_cociendose.jpg/960px-Callos_cociendose.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    autor: "Javier Lastras from España/Spain",
    licencia: "CC BY 2.0",
    fuente: "https://commons.wikimedia.org/wiki/File:Callos_cociendose.jpg"
  },
  "Churros con chocolate": {
    url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b4/Bandeja_de_churros.jpg/960px-Bandeja_de_churros.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    autor: "Tamorlan",
    licencia: "CC BY 3.0",
    fuente: "https://commons.wikimedia.org/wiki/File:Bandeja_de_churros.jpg"
  },
  "Zarangollo": {
    url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ec/Zarangollo_estilo_Hell%C3%ADn.jpg/960px-Zarangollo_estilo_Hell%C3%ADn.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    autor: "El Mono Español",
    licencia: "CC BY-SA 4.0",
    fuente: "https://commons.wikimedia.org/wiki/File:Zarangollo_estilo_Hell%C3%ADn.jpg"
  },
  "Pastel de carne": {
    url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5f/Pastel_de_carne_de_Murcia-2011.JPG/960px-Pastel_de_carne_de_Murcia-2011.JPG?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    autor: "Tamorlan",
    licencia: "CC BY 3.0",
    fuente: "https://commons.wikimedia.org/wiki/File:Pastel_de_carne_de_Murcia-2011.JPG"
  },
  "Michirones": {
    url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d4/Michirones-2011.JPG/960px-Michirones-2011.JPG?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    autor: "Tamorlan",
    licencia: "CC BY 3.0",
    fuente: "https://commons.wikimedia.org/wiki/File:Michirones-2011.JPG"
  },
  "Paparajotes": {
    url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/08/Paparajotes_Murcianos_de_la_Abuela.jpg/960px-Paparajotes_Murcianos_de_la_Abuela.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    autor: "SHM",
    licencia: "CC BY-SA 4.0",
    fuente: "https://commons.wikimedia.org/wiki/File:Paparajotes_Murcianos_de_la_Abuela.jpg"
  },
  "Pimientos del piquillo": {
    url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bd/Pimiento_piquillo.jpg/960px-Pimiento_piquillo.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    autor: "Slastic",
    licencia: "Public domain",
    fuente: "https://commons.wikimedia.org/wiki/File:Pimiento_piquillo.jpg"
  },
  "Menestra de verduras": {
    url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/75/Menestra_ascension.jpg/960px-Menestra_ascension.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    autor: "Jrfdiaz",
    licencia: "CC BY-SA 4.0",
    fuente: "https://commons.wikimedia.org/wiki/File:Menestra_ascension.jpg"
  },
  "Chistorra": {
    url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2b/Tapa_%28Chistorra%29_-_5609.jpg/960px-Tapa_%28Chistorra%29_-_5609.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    autor: "Tamorlan",
    licencia: "CC BY 3.0",
    fuente: "https://commons.wikimedia.org/wiki/File:Tapa_(Chistorra)_-_5609.jpg"
  },
  "Trucha a la navarra": {
    url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8a/Trucha_con_jam%C3%B3n_de_mi_abuela%2C_al_horno_y_con_verduras.jpg/960px-Trucha_con_jam%C3%B3n_de_mi_abuela%2C_al_horno_y_con_verduras.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    autor: "El Mono Español",
    licencia: "CC BY-SA 4.0",
    fuente: "https://commons.wikimedia.org/wiki/File:Trucha_con_jam%C3%B3n_de_mi_abuela,_al_horno_y_con_verduras.jpg"
  },
  "Cuajada": {
    url: "https://upload.wikimedia.org/wikipedia/commons/1/18/Cuajada_cropped_-_juantigues.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
    autor: "Juan Mejuto",
    licencia: "CC BY-SA 2.0",
    fuente: "https://commons.wikimedia.org/wiki/File:Cuajada_cropped_-_juantigues.jpg"
  },
  "Pintxos": {
    url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/13/Barra_de_pintxos_Donosti_01.JPG/960px-Barra_de_pintxos_Donosti_01.JPG?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    autor: "Basotxerri",
    licencia: "CC BY-SA 4.0",
    fuente: "https://commons.wikimedia.org/wiki/File:Barra_de_pintxos_Donosti_01.JPG"
  },
  "Bacalao al pil-pil": {
    url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/ff/Bacalao_al_Pil_Pil_%28Vizcaya%29.jpg/960px-Bacalao_al_Pil_Pil_%28Vizcaya%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    autor: "jlastras",
    licencia: "CC BY 2.0",
    fuente: "https://commons.wikimedia.org/wiki/File:Bacalao_al_Pil_Pil_(Vizcaya).jpg"
  },
  "Marmitako": {
    url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1b/Marmitako.JPG/960px-Marmitako.JPG?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    autor: "Núria Pueyo",
    licencia: "CC BY-SA 2.5",
    fuente: "https://commons.wikimedia.org/wiki/File:Marmitako.JPG"
  },
  "Txangurro": {
    url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/15/Txangurro_al_horno_im_Kaia_Kaipe_in_Getaria.jpg/960px-Txangurro_al_horno_im_Kaia_Kaipe_in_Getaria.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    autor: "Christian Fenske",
    licencia: "CC BY-SA 4.0",
    fuente: "https://commons.wikimedia.org/wiki/File:Txangurro_al_horno_im_Kaia_Kaipe_in_Getaria.jpg"
  },
  "Pastel vasco": {
    url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6b/G%C3%A2teau_Basque_in_Gastroteka_Bimendi_2020-05_ac.jpg/960px-G%C3%A2teau_Basque_in_Gastroteka_Bimendi_2020-05_ac.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    autor: "Asturio Cantabrio",
    licencia: "CC BY-SA 4.0",
    fuente: "https://commons.wikimedia.org/wiki/File:G%C3%A2teau_Basque_in_Gastroteka_Bimendi_2020-05_ac.jpg"
  },
  "Champis": {
    url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7f/Champis-en-la-Laurel.jpg/960px-Champis-en-la-Laurel.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    autor: "jynus",
    licencia: "CC BY 2.5",
    fuente: "https://commons.wikimedia.org/wiki/File:Champis-en-la-Laurel.jpg"
  },
  "Patatas a la riojana": {
    url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/62/Patatas_a_la_riojana.jpg/960px-Patatas_a_la_riojana.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    autor: "Lorena Suárez",
    licencia: "CC BY-SA 2.0",
    fuente: "https://commons.wikimedia.org/wiki/File:Patatas_a_la_riojana.jpg"
  },
  "Pimientos rellenos": {
    url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9a/Pimientos_rellenos_2019.jpg/960px-Pimientos_rellenos_2019.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    autor: "MiguelAlanCS",
    licencia: "CC BY-SA 4.0",
    fuente: "https://commons.wikimedia.org/wiki/File:Pimientos_rellenos_2019.jpg"
  },
  "Chuletillas al sarmiento": {
    url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2b/Panceta_y_chuletillas_al_sarmiento.jpg/960px-Panceta_y_chuletillas_al_sarmiento.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
    autor: "BigSus",
    licencia: "CC BY 2.5",
    fuente: "https://commons.wikimedia.org/wiki/File:Panceta_y_chuletillas_al_sarmiento.jpg"
  },
  "Peras al vino": {
    url: "https://upload.wikimedia.org/wikipedia/commons/0/05/Peras_al_vino_-_onnoth.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
    autor: "demi",
    licencia: "CC BY 2.0",
    fuente: "https://commons.wikimedia.org/wiki/File:Peras_al_vino_-_onnoth.jpg"
  }
};
