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

- **Guion del show** (primera pestaña): arma el orden de todo el evento como una presentación. En vivo solo usas **Siguiente** (Espacio o flecha derecha) y **Atrás** (flecha izquierda). El botón "Crear guion sugerido" arma uno completo por bloques de 4 categorías con ronda de globos después de cada bloque.
- **Columna derecha del panel**: siempre muestra qué está en pantalla, la vista previa del overlay y el botón **Siguiente paso** (tecla Espacio), que sabe qué toca: título, nominados, revelar ganador 1 de 3, siguiente categoría...
- **Categorías**: cada una se muestra primero solo con el título. Después (opcional) los nominados y luego revelas a los ganadores uno por uno o todos juntos. Los ganadores nunca se envían al overlay antes de que los reveles.
- **Globos**: escribe los premios, **Mezclar y sellar**, y desde ese momento nadie sabe qué tiene cada globo. En pantalla puedes mostrar los premios en juego, una animación de mezcla con cartas, el tablero, y otra vez los premios con los que ya salieron tachados. Los globos reventados quedan marcados con una X y el nombre de quien ganó. Envía los ganadores de una categoría a la cola, pulsa **Llamar**, y cuando esa persona escriba el número en el chat su globo revienta solo. Hay una tabla de entregas para no olvidar a nadie.
- **Votaciones**: el chat vota con `1`, `2`, `3`... o `!voto 2`. Un voto por cuenta de Twitch. Puedes ocultar las barras para el suspenso y anunciar al ganador.
- **Ruleta**: pega una lista o abre la inscripción por chat con `!participo`.
- **Trivia y pinturillo**: gana el primero que escribe la respuesta. Efectos de imagen: silueta, súper zoom y pixelado. Ranking acumulado del evento.
- **Videos**: sube los MP4 a `videos/` (lee `videos/LEEME.md`).
- **Ensayo**: arma y prueba todo en `panel.html?prueba=1` con el overlay de ensayo, usa el simulador de chat, y al final **Ajustes > Copiar todo del ensayo a EN VIVO**.

Atajos: **Espacio** o **flecha derecha** siguiente, **flecha izquierda** atrás, **P** pánico (volvemos enseguida), **1-0** pestañas.

## 3. Archivos

| Archivo | Qué es |
|---|---|
| `panel.html` | Panel de control (privado, con login) |
| `overlay.html` | Overlay para OBS (solo lee, no necesita login) |
| `nucleo.js` | Configuración compartida: Firebase, canal de Twitch, base de datos |
| `assets/inicio.jpg` | Imagen de inicio (se cambia desde Ajustes) |
| `assets/final.jpg` | Imagen de cierre |
| `assets/IMAGENES.md` | Lista de imágenes que puedes agregar |
| `assets/trivia/` | Imágenes de la trivia |
| `videos/` | Clips y videos del evento |
| `database.rules.json` | Reglas de Firebase de referencia |
