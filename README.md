# 🍽️ Gastronomía de España

Un mapa interactivo de España por comunidades autónomas: pulsa una comunidad y descubre sus platos típicos.

**👉 [Ver la web publicada](https://jbsiguenza.github.io/mapa-gastronomia/)**

![Captura del mapa, con Galicia seleccionada y sus platos típicos](docs/captura.png)

## Sobre el proyecto

Es un proyecto personal para aprender programación, Git y GitHub desde cero. Lo he construido por fases, cada una con su propio commit o Pull Request:

1. **Botones**: un botón por comunidad que muestra su gastronomía.
2. **Datos aparte**: los platos pasan a su propio archivo y los botones se crean solos.
3. **Mapa**: los botones se sustituyen por un mapa SVG de España.
4. **Diseño**: mapa y platos uno al lado del otro, y diseño adaptado al móvil.
5. **Banderas**: cada comunidad muestra su bandera.
6. **Carta de restaurante**: los platos se agrupan en entrantes, principales y postres, cada uno con su descripción.
7. **Fotos**: al pulsar un plato se abre su foto, con el crédito a su autor.

## Cómo verlo en tu ordenador

Descarga el proyecto y, dentro de su carpeta, arranca un servidor local:

```bash
python3 -m http.server 8000
```

Después abre `http://localhost:8000` en el navegador. Para apagar el servidor, pulsa `Ctrl + C` en la terminal.

## Cómo está organizado

| Archivo | Qué contiene |
|---|---|
| `index.html` | La página: su estructura (HTML). Es el punto de entrada, y carga todos los demás archivos |
| `estilos.css` | El estilo (CSS): colores, tipografías, la carta, la ventana de la foto, el diseño para móvil |
| `app.js` | El comportamiento (JavaScript): dibuja el mapa, monta la carta y abre las fotos |
| `datos.js` | Los platos típicos de cada comunidad. **Para añadir o cambiar platos, solo hay que tocar este archivo** |
| `mapa.js` | El contorno de cada comunidad en formato SVG (generado a partir de datos geográficos) |
| `banderas.js` | Dónde va cada bandera en el mapa y de dónde viene cada imagen |
| `fotos.js` | La foto de cada plato: dirección, autor y licencia |
| `banderas/` | Las imágenes de las banderas |
| `docs/` | Imágenes para este README |

## Créditos

- **Mapa**: © [Instituto Geográfico Nacional](https://www.ign.es/) (IGN), licencia CC BY 4.0, a través del proyecto [es-atlas](https://github.com/martgnz/es-atlas).
- **Banderas**: [Wikimedia Commons](https://commons.wikimedia.org/). El origen y la licencia de cada una están en `banderas.js` y al pie de la web.
- **Fotos de los platos**: [Wikimedia Commons](https://commons.wikimedia.org/), de muchos fotógrafos distintos. El autor y la licencia de cada foto están en `fotos.js` y aparecen en la web junto a cada foto.
