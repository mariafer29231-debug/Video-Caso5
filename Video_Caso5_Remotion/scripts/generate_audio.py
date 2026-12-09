"""
Genera la narración neuronal en español y una pista instrumental original sencilla.
Ejecutar desde la raíz del proyecto:
    python scripts/generate_audio.py

La narración usa edge-tts (voz neuronal de Microsoft). Requiere conexión a internet.
La música WAV se sintetiza localmente y no utiliza grabaciones comerciales.
"""
import asyncio
import math
import os
import struct
import wave
from pathlib import Path

import edge_tts

ROOT = Path(__file__).resolve().parents[1]
AUDIO = ROOT / "public" / "audio"
AUDIO.mkdir(parents=True, exist_ok=True)

TEXT = """En un centro de datos, durante una jornada de mantenimiento nocturno, un administrador de sistemas realizaba labores de revisión en un gabinete de servidores de cuarenta y dos unidades de rack.

Durante el procedimiento, el trabajador retiró simultáneamente dos bandejas pesadas ubicadas en la parte superior del gabinete.

Sin embargo, existía un riesgo que no había sido controlado: el gabinete no estaba anclado al suelo ni a la pared.

Al retirar las bandejas, el gabinete perdió estabilidad y se inclinó hacia adelante, golpeando la pierna izquierda del trabajador.

Este accidente demuestra la importancia de identificar los peligros antes de realizar cualquier actividad de mantenimiento.

Para prevenir situaciones similares, es necesario asegurar los gabinetes mediante sistemas de anclaje adecuados, distribuir correctamente el peso de los equipos y seguir los procedimientos de seguridad establecidos.

También es fundamental verificar las condiciones del área de trabajo y utilizar métodos seguros para retirar o instalar los componentes.

Recuerda: la prevención de riesgos laborales no es opcional. Un entorno de trabajo seguro protege a las personas y garantiza el buen funcionamiento de los equipos."""

async def make_voice():
    voice = "es-CO-SalomeNeural"
    communicate = edge_tts.Communicate(TEXT, voice, rate="-8%", volume="+0%")
    await communicate.save(str(AUDIO / "narration.mp3"))
    print("Narración guardada en public/audio/narration.mp3")

def make_original_music():
    # Crea un fondo ambiental suave original de 90 segundos.
    sample_rate = 22050
    seconds = 90
    frames = int(sample_rate * seconds)
    path = AUDIO / "music.wav"
    with wave.open(str(path), "wb") as wav:
        wav.setnchannels(1)
        wav.setsampwidth(2)
        wav.setframerate(sample_rate)
        chunk = bytearray()
        for n in range(frames):
            t = n / sample_rate
            fade_in = min(1.0, t / 3.0)
            fade_out = min(1.0, (seconds - t) / 4.0)
            envelope = max(0.0, min(fade_in, fade_out))
            # Acorde ambiental suave, sin percusión ni material de terceros.
            tone = (
                0.36 * math.sin(2 * math.pi * 110.00 * t) +
                0.24 * math.sin(2 * math.pi * 164.81 * t) +
                0.18 * math.sin(2 * math.pi * 220.00 * t) +
                0.08 * math.sin(2 * math.pi * 329.63 * t)
            )
            sample = int(32767 * 0.10 * envelope * tone)
            chunk.extend(struct.pack("<h", sample))
            if len(chunk) >= 65536:
                wav.writeframesraw(chunk)
                chunk.clear()
        if chunk:
            wav.writeframesraw(chunk)
    print("Música ambiental original guardada en public/audio/music.wav")

async def main():
    await make_voice()
    make_original_music()

if __name__ == "__main__":
    asyncio.run(main())
