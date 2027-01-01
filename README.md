# Bloody Awards 2026

Sistema completo para la premiación de la comunidad de BLOODSITAX: un **panel de control** privado y un **overlay** para OBS conectados en tiempo real con Firebase. Inspirado en la producción de The Game Awards: categorías con revelación de ganadores, votaciones con el chat, globos con premios ocultos, ruleta, trivia, pinturillo, videos, lower thirds y créditos.

- Panel: `panel.html` (en vivo) y `panel.html?prueba=1` (ensayo)
- Overlay: `overlay.html` (en vivo) y `overlay.html?prueba=1` (ensayo)
- Modo sin Firebase para probar en un solo navegador: agrega `?local=1` a los dos

## 1. Configuración (una sola vez)

1. **Firebase**: el evento tiene su propio proyecto (`bloody-awards-2026`), separado de tu panel de BLOODSITAX. Solo hay que publicar las reglas:
   - Abre el panel, inicia sesión con el usuario que creaste en Authentication, ve a **Ajustes** y pulsa **Copiar reglas** (ya traen tu UID).
   - En la consola de Firebase: Realtime Database > Reglas > pega, reemplazando todo, y **Publicar**.
2. **OBS**: agrega una Fuente de navegador con la URL de `overlay.html`, de **1920 x 1080**, y activa **Controlar audio mediante OBS**. No actives "Actualizar el navegador cuando la escena se active".
3. **Pinturillo**: pon la captura de Paint (o de la pantalla compartida) **debajo** de la fuente del overlay. En pinturillo el centro queda transparente.

## 2. Cómo se usa

- **Conducir**: lo único que necesitas durante el show. Atrás, Siguiente, la lista de pasos y los botones de la escena que está en pantalla.
- **Armar guion**: el orden del evento. Arrastra para mover, haz clic para editar. "Antes del show" avisa lo que falta.
- **Flechas del overlay**: abre `overlay.html` en el mismo navegador donde iniciaste sesión en el panel y aparecen abajo a la izquierda y a la derecha. El panel debe seguir abierto, porque es quien ejecuta cada paso. En otra computadora usa `overlay.html?control=1` e inicia sesión. Con `?sinflechas=1` no aparecen. En OBS no hay sesión, así que no salen en la transmisión.
- **Categorías**: título, nominados (opcional) y ganadores uno por uno o todos juntos. Los ganadores nunca se envían al overlay antes de revelarlos.
- **Globos**: una sola escena con botones para ver premios, mezclar, ver el tablero y llamar. Si mezclas a mitad del show, solo se reparten los premios que quedan.
- **Ruleta**, **Votaciones**, **Trivia**, **Pinturillo** y **Videos y clips**: cada uno en su pestaña. Globos y ruleta también tienen acceso rápido en la columna derecha.
- **Imágenes y sonidos**: lista numerada con el enlace para subir cada archivo.
- **Ensayo**: prueba todo en `panel.html?prueba=1` y al final **Ajustes > Copiar todo del ensayo a EN VIVO**. La copia empieza limpia: guion al inicio, nada revelado y globos mezclados de nuevo.

Con las flechas, girar la ruleta, abrir una votación o lanzar una trivia se hacen una sola vez. Para repetirlas, haz clic en el paso o usa sus botones.

Atajos: **Espacio** o **flecha derecha** siguiente, **flecha izquierda** atrás, **P** pánico, **1-0** pestañas.

## 3. Archivos

| Archivo | Qué es |
|---|---|
| `panel.html` | Panel de control (privado, con login) |
| `overlay.html` | Overlay para OBS (no necesita login; con sesión muestra las flechas) |
| `nucleo.js` | Configuración compartida: Firebase, canal de Twitch, base de datos |
| `assets/inicio.jpg` | Imagen de inicio (se cambia desde Ajustes) |
| `assets/final.jpg` | Imagen de cierre |
| `assets/IMAGENES.md` | Lista numerada de imágenes y sonidos |
| `assets/trivia/` | Imágenes de la trivia |
| `videos/` | Clips y videos del evento |
| `database.rules.json` | Reglas de Firebase de referencia |
