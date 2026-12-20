---
name: pagina-recuerdos-alex
description: Edita y mantiene esta página personal estática (HTML/CSS/JS) de recuerdos de Valeria para Alex. Úsala para cambiar textos, fotos, videos, canciones, fechas o estilos. Cubre data.js, script.js, styles.css e img/.
---

# Página de recuerdos para Alex

Página estática de una sola hoja. No usa gestor de paquetes, build, lint ni pruebas.
Todo el contenido vive en `data.js`. La interfaz se dibuja en `script.js`.

## Cuándo usar esta skill

- Cambiar textos, meses, fotos, videos o canciones.
- Ajustar la fecha límite o la cantidad de caballitos.
- Cambiar estilos o la animación del carrusel.
- Revisar que la página sigue funcionando tras un cambio.

## Estructura

- `index.html`: carga `styles.css`, luego `data.js` y luego `script.js` (el orden importa).
- `data.js`: contenido y configuración:
  - `FECHA_LIMITE`: fecha y hora en que la página deja de estar disponible.
  - `CANTIDAD_CABALLOS`: cuántos meses salen en el carrusel (toma los primeros de `MESES`).
  - `MESES`: lista de meses con `nombre`, `historia`, `fotos` y `videos`.
  - `SECCIONES`: textos de los botones de abajo. El orden define el desbloqueo.
  - `MUSICAS`: canciones con `titulo`, `autor` y `enlace` (opcional).
- `script.js`: carrusel 3D, ventana modal, botones secuenciales, aviso inicial,
  contador de visitas y control de `FECHA_LIMITE`.
- `styles.css`: diseño y animaciones.
- `img/`: fotos y videos.
- `reducir.py`: script opcional (Pillow) para redimensionar fotos desde
  `originales/` hacia `img/`. No actualiza `data.js`.

## Cómo editar

- Cambia el contenido en `data.js`. No lo escribas en `script.js`.
- Fotos: escribe solo el nombre del archivo, sin ruta. El código pone `img/` delante.
  La foto debe existir en `img/` con ese nombre exacto.
- Videos: acepta enlaces de YouTube (se incrustan) o nombres de archivo locales
  `.mp4`, `.webm`, `.ogg` o `.mov`. Los locales se buscan en `img/`.
- Si agregas un mes, revisa que `CANTIDAD_CABALLOS` sea suficiente para mostrarlo.
- Si cambias el nombre de una sección, el desbloqueo sigue el nuevo orden.
  La sección llamada exactamente `Una carta para ti` recibe fondo especial y la imagen
  `img/carta.jpg`. Las secciones `Feliz Navidad`, `Feliz Año Nuevo` y
  `Feliz Cumpleaños` muestran un dibujo festivo.
- Fecha límite: cambia `FECHA_LIMITE` en `data.js` y el texto de corte en `script.js`
  (función `vencida`) y en `index.html` (aviso inicial) para que coincidan.

## Reglas

- Conserva el español y la codificación (hay tildes y emojis).
- Este sitio es personal y privado: no lo publiques ni lo subas a servicios externos
  sin que el usuario lo pida.
- No cambies los textos de Valeria por tu cuenta. Si te piden corregir ortografía,
  haz solo lo pedido.
- No agregues bibliotecas ni build. Es HTML, CSS y JS puro.
- El contador externo (`URL_CONTADOR` en `script.js`) es opcional. Vacío significa
  contar solo en el dispositivo con `localStorage`.

## Comprobación manual

No hay pruebas automáticas. Abre `index.html` en el navegador
(o corre `python -m http.server` en la carpeta) y revisa:

1. El aviso inicial aparece y el botón "Entrar" lo quita.
2. Si la fecha ya pasó, sale el mensaje de página no disponible.
3. El carrusel gira al arrastrar y cada caballito abre su mes.
4. El mes muestra fotos, videos y la historia.
5. Los botones de abajo se desbloquean en orden.
6. La carta muestra la imagen final y la lista de músicas abre.
