# Video Caso 5 — Remotion

Proyecto base para crear un video educativo sobre el volcamiento de un gabinete de servidores sin anclaje.

## Requisitos

- Node.js LTS
- Python 3.10 o superior
- Conexión a internet para generar la voz neuronal

## 1. Instalar dependencias

Abre PowerShell en la carpeta del proyecto:

```powershell
npm install
python -m pip install edge-tts
```

## 2. Generar audio

```powershell
python scripts/generate_audio.py
```

Esto crea:

- `public/audio/narration.mp3`: narración neuronal en español colombiano.
- `public/audio/music.wav`: pista instrumental ambiental original generada localmente.

## 3. Abrir Remotion

```powershell
npm run dev
```

Selecciona la composición `Caso5` en el reproductor.

## 4. Renderizar MP4

```powershell
npm run render
```

El resultado se guarda en `out/video.mp4`.

## Configuración de la composición

- Resolución: 1920 × 1080
- FPS: 30
- Duración: 2700 fotogramas (90 segundos)
- Formato de salida: MP4

## Importante: revisar la sincronización

Los subtítulos de `src/Video.tsx` tienen tiempos iniciales de referencia. Después de generar la voz, reproduce el audio y ajusta los rangos `from` y `to` del arreglo `captions` para que coincidan exactamente con lo que se escucha.

La duración del video está fijada en 90 segundos. Si la narración generada dura más, reduce la velocidad de la voz o ajusta la narración y los tiempos. No aceleres el audio hasta que resulte difícil de entender.

## Nota sobre el archivo SKILL.md

Si tu instructor entregó un archivo `SKILL.md`, colócalo en la ubicación que indique la guía de la actividad y revisa sus instrucciones antes de renderizar. Este proyecto no sustituye requisitos particulares de ese archivo.
