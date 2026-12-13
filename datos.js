// Datos de la web: la carta de platos típicos de cada comunidad autónoma.
// Cada plato es una "ficha" con tres datos:
//   nombre:      cómo se llama
//   tipo:        "entrante", "principal" o "postre" (decide en qué parte de la carta sale)
//   descripcion: una frase que lo explica
// Para añadir una comunidad o un plato, solo hay que tocar este archivo.
// ¡Cuidado con las comillas, las llaves { } y las comas!

const gastronomia = {
  "Andalucía": [
    { nombre: "Gazpacho", tipo: "entrante", descripcion: "Sopa fría de tomate, pimiento, pepino y ajo, con aceite de oliva y vinagre." },
    { nombre: "Salmorejo", tipo: "entrante", descripcion: "Crema fría y espesa de tomate, pan y aceite, con huevo duro y jamón por encima. Típico de Córdoba." },
    { nombre: "Jamón ibérico", tipo: "entrante", descripcion: "Jamón curado de cerdo ibérico, de sierras como la de Huelva, Los Pedroches o Trevélez." },
    { nombre: "Pescaíto frito", tipo: "principal", descripcion: "Pescado pequeño enharinado y frito en aceite de oliva: boquerones, chocos, adobo..." },
    { nombre: "Pestiños", tipo: "postre", descripcion: "Masa frita con aroma de anís, bañada en miel o azúcar. Típicos de Semana Santa y Navidad." }
  ],
  "Aragón": [
    { nombre: "Borrajas", tipo: "entrante", descripcion: "Verdura típica de la huerta aragonesa, hervida con patata y aceite, o con almejas." },
    { nombre: "Migas", tipo: "principal", descripcion: "Pan del día anterior desmigado y frito con ajo y longaniza. A veces se acompañan de uvas." },
    { nombre: "Ternasco de Aragón", tipo: "principal", descripcion: "Cordero joven asado al horno, normalmente con patatas a lo pobre." },
    { nombre: "Frutas de Aragón", tipo: "postre", descripcion: "Trocitos de fruta confitada bañados en chocolate." }
  ],
  "Asturias": [
    { nombre: "Queso de Cabrales", tipo: "entrante", descripcion: "Queso azul de sabor intenso, madurado en cuevas de los Picos de Europa." },
    { nombre: "Fabada asturiana", tipo: "principal", descripcion: "Guiso de fabes (alubias blancas) con chorizo, morcilla, lacón y tocino: el «compango»." },
    { nombre: "Cachopo", tipo: "principal", descripcion: "Dos grandes filetes de ternera rellenos de jamón y queso, empanados y fritos." },
    { nombre: "Arroz con leche", tipo: "postre", descripcion: "Arroz cocido lentamente en leche con limón y canela, con costra de azúcar quemado." }
  ],
  "Islas Baleares": [
    { nombre: "Sobrasada", tipo: "entrante", descripcion: "Embutido curado de cerdo con pimentón, blando y para untar. Típica de Mallorca." },
    { nombre: "Tumbet", tipo: "entrante", descripcion: "Capas de patata, berenjena y pimiento fritos, cubiertas con salsa de tomate." },
    { nombre: "Caldereta de langosta", tipo: "principal", descripcion: "Guiso marinero de langosta, el plato estrella de Menorca." },
    { nombre: "Ensaimada", tipo: "postre", descripcion: "Bollo en espiral hecho con manteca de cerdo y espolvoreado con azúcar glas." }
  ],
  "Canarias": [
    { nombre: "Papas arrugadas con mojo", tipo: "entrante", descripcion: "Papas pequeñas cocidas con piel en agua muy salada, con salsa de mojo rojo o verde." },
    { nombre: "Queso majorero", tipo: "entrante", descripcion: "Queso de cabra de Fuerteventura, a menudo con la corteza untada de pimentón o gofio." },
    { nombre: "Escaldón de gofio", tipo: "entrante", descripcion: "Gofio (harina de cereal tostado) mezclado con caldo caliente hasta formar una pasta." },
    { nombre: "Sancocho canario", tipo: "principal", descripcion: "Pescado salado con papas, batata y mojo, acompañado de pella de gofio." },
    { nombre: "Bienmesabe", tipo: "postre", descripcion: "Crema dulce de almendra molida, azúcar, yema de huevo y limón." }
  ],
  "Cantabria": [
    { nombre: "Anchoas de Santoña", tipo: "entrante", descripcion: "Boquerones del Cantábrico curados en sal, limpiados a mano y conservados en aceite." },
    { nombre: "Cocido montañés", tipo: "principal", descripcion: "Guiso de alubias blancas con berza, chorizo, morcilla y tocino." },
    { nombre: "Sobaos pasiegos", tipo: "postre", descripcion: "Bizcochos esponjosos hechos con mucha mantequilla, de los valles pasiegos." },
    { nombre: "Quesada pasiega", tipo: "postre", descripcion: "Tarta cremosa de queso fresco, huevo, azúcar, limón y canela." }
  ],
  "Castilla-La Mancha": [
    { nombre: "Queso manchego", tipo: "entrante", descripcion: "Queso curado de leche de oveja manchega, con su corteza de dibujo trenzado." },
    { nombre: "Pisto manchego", tipo: "entrante", descripcion: "Sofrito lento de tomate, pimiento, calabacín y cebolla. A menudo con huevo frito." },
    { nombre: "Gachas", tipo: "principal", descripcion: "Harina de almorta con ajo, pimentón y torreznos. Se comen directamente de la sartén." },
    { nombre: "Mazapán de Toledo", tipo: "postre", descripcion: "Dulce de almendra molida y azúcar, en figuritas o con forma de anguila." }
  ],
  "Castilla y León": [
    { nombre: "Morcilla de Burgos", tipo: "entrante", descripcion: "Morcilla con arroz y cebolla, frita o a la plancha." },
    { nombre: "Cecina de León", tipo: "entrante", descripcion: "Carne de vacuno salada, ahumada y curada, en lonchas finas." },
    { nombre: "Lechazo asado", tipo: "principal", descripcion: "Cordero lechal asado en horno de leña, solo con agua y sal." },
    { nombre: "Cochinillo de Segovia", tipo: "principal", descripcion: "Cochinillo asado tan tierno que, por tradición, se trincha con el borde de un plato." },
    { nombre: "Yemas de Santa Teresa", tipo: "postre", descripcion: "Dulces de yema de huevo y azúcar, típicos de Ávila." }
  ],
  "Cataluña": [
    { nombre: "Pa amb tomàquet", tipo: "entrante", descripcion: "Pan con tomate restregado, aceite de oliva y sal." },
    { nombre: "Escalivada", tipo: "entrante", descripcion: "Pimiento, berenjena y cebolla asados a la brasa, en tiras y con aceite." },
    { nombre: "Calçots con salsa romesco", tipo: "principal", descripcion: "Cebolletas tiernas a la brasa que se mojan en salsa de frutos secos, ñora y tomate." },
    { nombre: "Butifarra amb mongetes", tipo: "principal", descripcion: "Salchicha de cerdo a la brasa con alubias blancas salteadas." },
    { nombre: "Crema catalana", tipo: "postre", descripcion: "Crema de leche y yema con canela y limón, con una fina capa de azúcar quemado." }
  ],
  "Comunidad Valenciana": [
    { nombre: "Esgarraet", tipo: "entrante", descripcion: "Pimiento rojo asado en tiras con bacalao desmigado, ajo y aceite." },
    { nombre: "Paella valenciana", tipo: "principal", descripcion: "Arroz con pollo, conejo, judía verde y garrofón, cocinado a la leña." },
    { nombre: "All i pebre", tipo: "principal", descripcion: "Guiso de anguila de la Albufera con patata, ajo y pimentón." },
    { nombre: "Horchata con fartons", tipo: "postre", descripcion: "Bebida fría de chufa con bollitos alargados y glaseados para mojar." },
    { nombre: "Turrón de Jijona", tipo: "postre", descripcion: "Turrón blando de almendra molida y miel." }
  ],
  "Extremadura": [
    { nombre: "Torta del Casar", tipo: "entrante", descripcion: "Queso de oveja tan cremoso que se le corta la tapa y se come con cuchara." },
    { nombre: "Jamón ibérico", tipo: "entrante", descripcion: "Jamón de cerdo ibérico criado en las dehesas extremeñas." },
    { nombre: "Migas extremeñas", tipo: "principal", descripcion: "Pan con ajo, pimentón, panceta y chorizo, a veces con uvas o pimientos." },
    { nombre: "Caldereta de cordero", tipo: "principal", descripcion: "Cordero guisado con pimiento, ajo, laurel y pimentón de la Vera." },
    { nombre: "Técula mécula", tipo: "postre", descripcion: "Tarta de almendra y yemas de Olivenza, de origen portugués." }
  ],
  "Galicia": [
    { nombre: "Empanada gallega", tipo: "entrante", descripcion: "Masa rellena de sofrito con atún, carne, bacalao o zamburiñas." },
    { nombre: "Pulpo á feira", tipo: "principal", descripcion: "Pulpo cocido con aceite de oliva, sal gorda y pimentón, servido sobre madera." },
    { nombre: "Lacón con grelos", tipo: "principal", descripcion: "Lacón cocido con grelos (brotes del nabo), patatas y chorizo. Típico de Carnaval." },
    { nombre: "Tarta de Santiago", tipo: "postre", descripcion: "Tarta de almendra con la cruz de Santiago dibujada con azúcar glas." }
  ],
  "Comunidad de Madrid": [
    { nombre: "Bocadillo de calamares", tipo: "entrante", descripcion: "Anillas de calamar rebozadas dentro de una barra de pan. Un clásico de la Plaza Mayor." },
    { nombre: "Cocido madrileño", tipo: "principal", descripcion: "Garbanzos, verduras y carnes que se sirven en tres «vuelcos»: sopa, garbanzos y carnes." },
    { nombre: "Callos a la madrileña", tipo: "principal", descripcion: "Tripas de ternera guisadas con chorizo, morcilla y pimentón." },
    { nombre: "Churros con chocolate", tipo: "postre", descripcion: "Masa frita en tiras para mojar en chocolate caliente y espeso." }
  ],
  "Región de Murcia": [
    { nombre: "Zarangollo", tipo: "entrante", descripcion: "Revuelto de calabacín, cebolla y huevo." },
    { nombre: "Pastel de carne", tipo: "entrante", descripcion: "Pastel de hojaldre relleno de ternera, chorizo y huevo duro." },
    { nombre: "Michirones", tipo: "entrante", descripcion: "Guiso de habas secas con chorizo, jamón y guindilla. Se toma de tapa." },
    { nombre: "Caldero del Mar Menor", tipo: "principal", descripcion: "Arroz cocinado en caldo de pescado de roca con ñoras, servido con alioli." },
    { nombre: "Paparajotes", tipo: "postre", descripcion: "Hojas de limonero rebozadas, fritas y con azúcar y canela. ¡La hoja no se come!" }
  ],
  "Navarra": [
    { nombre: "Pimientos del piquillo", tipo: "entrante", descripcion: "Pimientos rojos asados de Lodosa, solos o rellenos." },
    { nombre: "Menestra de verduras", tipo: "entrante", descripcion: "Verduras de temporada de la Ribera: alcachofa, espárrago, guisante, haba..." },
    { nombre: "Chistorra", tipo: "entrante", descripcion: "Embutido fino de cerdo con pimentón, frito o a la plancha." },
    { nombre: "Trucha a la navarra", tipo: "principal", descripcion: "Trucha de río frita con una loncha de jamón dentro o alrededor." },
    { nombre: "Cuajada", tipo: "postre", descripcion: "Leche de oveja cuajada, servida con miel o azúcar." }
  ],
  "País Vasco": [
    { nombre: "Pintxos", tipo: "entrante", descripcion: "Pequeñas raciones elaboradas, normalmente sobre pan, para tomar en la barra del bar." },
    { nombre: "Bacalao al pil-pil", tipo: "principal", descripcion: "Bacalao en aceite con ajo y guindilla; la salsa se liga moviendo la cazuela." },
    { nombre: "Marmitako", tipo: "principal", descripcion: "Guiso marinero de bonito con patata y pimiento." },
    { nombre: "Txangurro", tipo: "principal", descripcion: "Centollo desmigado, guisado y gratinado dentro de su propio caparazón." },
    { nombre: "Pastel vasco", tipo: "postre", descripcion: "Masa de mantequilla rellena de crema pastelera o de cerezas negras." }
  ],
  "La Rioja": [
    { nombre: "Champis", tipo: "entrante", descripcion: "Champiñones a la plancha con una gamba, el pincho típico de la calle Laurel de Logroño." },
    { nombre: "Patatas a la riojana", tipo: "principal", descripcion: "Patatas guisadas con chorizo y pimentón." },
    { nombre: "Pimientos rellenos", tipo: "principal", descripcion: "Pimientos rellenos de carne picada, rebozados y en salsa." },
    { nombre: "Chuletillas al sarmiento", tipo: "principal", descripcion: "Chuletillas de cordero asadas sobre las ramas secas de la vid." },
    { nombre: "Peras al vino", tipo: "postre", descripcion: "Peras cocidas en vino tinto de Rioja con azúcar y canela." }
  ]
};
