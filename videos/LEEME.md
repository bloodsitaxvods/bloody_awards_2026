# Videos del evento

Sube aquí los MP4 (clips, cold open, trailers) y en el panel escribe la ruta, por ejemplo `videos/clip-1.mp4`.

- Formato: MP4 H.264, 1920x1080, 30 fps, audio AAC.
- Peso: hasta 25 MB por archivo si lo subes desde el navegador y hasta 100 MB con GitHub Desktop.
- Nombre: sin espacios ni acentos, por ejemplo `clip-1.mp4`.
- Conversión recomendada:

```
ffmpeg -i entrada.mp4 -c:v libx264 -preset veryfast -crf 21 -vf scale=1920:-2 -r 30 -c:a aac -b:a 160k -movflags +faststart salida.mp4
```

Evita música con derechos de autor: Twitch puede silenciar el VOD.
