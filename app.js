// Comportamiento de la web: dibuja el mapa y reacciona a los clics.
// Usa los datos de datos.js, mapa.js, banderas.js y fotos.js,
// por eso index.html carga este archivo el último.

// Las piezas de un SVG se crean con esta "dirección" especial.
const SVG = "http://www.w3.org/2000/svg";
const mapa = document.getElementById("mapa");
mapa.setAttribute("viewBox", tamanoMapa);

// Dibujar el recuadro de las Canarias.
const caja = document.createElementNS(SVG, "rect");
caja.setAttribute("x", cajaCanarias.x);
caja.setAttribute("y", cajaCanarias.y);
caja.setAttribute("width", cajaCanarias.ancho);
caja.setAttribute("height", cajaCanarias.alto);
caja.setAttribute("class", "caja-canarias");
mapa.appendChild(caja);

// Dibujar una forma por cada comunidad que haya en el mapa.
for (const comunidad in formasMapa) {
  const forma = document.createElementNS(SVG, "path");
  forma.setAttribute("d", formasMapa[comunidad]);
  forma.setAttribute("class", "comunidad");

  // Al dejar el ratón encima, aparece el nombre.
  const nombre = document.createElementNS(SVG, "title");
  nombre.textContent = comunidad;
  forma.appendChild(nombre);

  forma.onclick = function () {
    // Quitar el color de la comunidad que estaba seleccionada...
    const anterior = document.querySelector(".seleccionada");
    if (anterior) {
      anterior.classList.remove("seleccionada");
    }
    // ...y pintar la que acabamos de pulsar.
    forma.classList.add("seleccionada");
    mostrar(comunidad);
  };

  mapa.appendChild(forma);
}

// Dibujar las banderas DESPUÉS de las formas, para que queden encima.
for (const comunidad in banderas) {
  const datosBandera = banderas[comunidad];
  if (datosBandera.x === undefined) {
    continue;   // Ceuta y Melilla son demasiado pequeñas para llevar bandera en el mapa
  }
  const imagen = document.createElementNS(SVG, "image");
  imagen.setAttribute("href", datosBandera.imagen);
  imagen.setAttribute("x", datosBandera.x);
  imagen.setAttribute("y", datosBandera.y);
  imagen.setAttribute("width", datosBandera.ancho);
  imagen.setAttribute("height", datosBandera.alto);
  imagen.setAttribute("preserveAspectRatio", "none");
  imagen.setAttribute("class", "bandera");
  mapa.appendChild(imagen);
}

// Créditos de las banderas: una lista con la licencia y el origen de cada una.
let listaCreditos = "";
for (const comunidad in banderas) {
  listaCreditos = listaCreditos + "<li>" + comunidad + ": <a href='" + banderas[comunidad].fuente +
    "' target='_blank'>Wikimedia Commons</a> (" + banderas[comunidad].licencia + ")</li>";
}
document.getElementById("creditos-banderas").innerHTML = listaCreditos;

// La cabecera de la carta: "Carta de", la bandera, el nombre y un adorno.
function titulo(comunidad) {
  let html = "<p class='carta-encabezado'>Carta de</p><h2>";
  if (banderas[comunidad]) {
    html = html + "<img class='bandera-titulo' src='" + banderas[comunidad].imagen + "' alt=''>";
  }
  return html + comunidad + "</h2><div class='adorno'>~ ✦ ~</div>";
}

// Las secciones de la carta, en el orden en que salen.
const secciones = [
  { tipo: "entrante", titulo: "Entrantes" },
  { tipo: "principal", titulo: "Principales" },
  { tipo: "postre", titulo: "Postres" }
];

// La función: se ejecuta cada vez que pulsas una comunidad.
function mostrar(comunidad) {
  const platos = gastronomia[comunidad];

  // Si no hay platos apuntados para esta comunidad, lo decimos.
  if (!platos) {
    document.getElementById("resultado").innerHTML =
      titulo(comunidad) + "<p class='pista'>Todavía no hay platos apuntados. ¡Añádelos en datos.js!</p>";
    return;
  }

  let html = titulo(comunidad) + "<p class='aviso-fotos'>📷 Pulsa un plato para ver su foto</p>";

  // Por cada sección (entrantes, principales, postres)...
  for (const seccion of secciones) {
    // ...nos quedamos solo con los platos de ese tipo.
    const platosDeLaSeccion = platos.filter(function (plato) {
      return plato.tipo === seccion.tipo;
    });

    // Si no hay ninguno, no ponemos la sección.
    if (platosDeLaSeccion.length === 0) {
      continue;
    }

    html = html + "<div class='seccion'>" + seccion.titulo + "</div>";
    for (const plato of platosDeLaSeccion) {
      // data-nombre guarda el nombre del plato "pegado" a su caja, para saber cuál se ha pulsado.
      html = html +
        "<div class='plato' data-nombre='" + plato.nombre + "'>" +
          "<div class='plato-nombre'>" + plato.nombre + "</div>" +
          "<div class='plato-descripcion'>" + plato.descripcion + "</div>" +
        "</div>";
    }
  }

  document.getElementById("resultado").innerHTML = html;
  document.getElementById("resultado").scrollTop = 0;   // volver arriba de la carta
  comunidadActual = comunidad;
}

// ----- La ventana de la foto -----

// Recordamos qué comunidad está abierta, para encontrar la descripción del plato.
let comunidadActual = null;
const ventana = document.getElementById("ventana-foto");

// Al pulsar en cualquier sitio de la carta, miramos si ha sido sobre un plato.
document.getElementById("resultado").onclick = function (evento) {
  const cajaPlato = evento.target.closest(".plato");
  if (cajaPlato) {
    abrirFoto(cajaPlato.dataset.nombre);
  }
};

function abrirFoto(nombre) {
  const plato = gastronomia[comunidadActual].find(function (p) {
    return p.nombre === nombre;
  });
  const foto = fotos[nombre];

  // La imagen, o un aviso si este plato todavía no tiene foto.
  if (foto) {
    document.getElementById("ventana-imagen").innerHTML = "<img src='" + foto.url + "' alt='" + nombre + "'>";
    document.getElementById("ventana-credito").innerHTML =
      "Foto: " + foto.autor + " · " + foto.licencia + " · <a href='" + foto.fuente + "' target='_blank'>Wikimedia Commons</a>";
  } else {
    document.getElementById("ventana-imagen").innerHTML = "<div class='sin-foto'>📷 Sin foto todavía</div>";
    document.getElementById("ventana-credito").innerHTML = "";
  }

  document.getElementById("ventana-nombre").textContent = nombre;
  document.getElementById("ventana-descripcion").textContent = plato.descripcion;
  ventana.classList.add("abierta");
}

function cerrarFoto() {
  ventana.classList.remove("abierta");
}

// Tres formas de cerrar: la ✕, pulsar en el fondo oscuro, o la tecla Escape.
document.querySelector(".cerrar").onclick = cerrarFoto;
ventana.onclick = function (evento) {
  if (evento.target === ventana) {
    cerrarFoto();
  }
};
document.addEventListener("keydown", function (evento) {
  if (evento.key === "Escape") {
    cerrarFoto();
  }
});
