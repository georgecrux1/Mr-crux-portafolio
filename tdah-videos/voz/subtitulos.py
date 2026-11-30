"""Transcribe la voz con faster-whisper (MIT) y escribe los subtítulos con tiempos
por palabra dentro de escenas.json. También ajusta la duración del video al audio.

Uso:
  python voz/subtitulos.py episodios/ep01
"""
import json, sys, os
from faster_whisper import WhisperModel

carpeta = sys.argv[1]
ruta = os.path.join(carpeta, "escenas.json")
datos = json.load(open(ruta, encoding="utf-8"))
audio = os.path.join(carpeta, datos.get("audio", "voz.wav"))

modelo = WhisperModel("small", device="auto", compute_type="int8")
segs, info = modelo.transcribe(audio, language="es", word_timestamps=True)

subs, grupo = [], []
def cerrar():
    if grupo:
        subs.append({"inicio": round(grupo[0].start, 2), "fin": round(grupo[-1].end, 2),
                     "texto": " ".join(w.word.strip() for w in grupo),
                     "palabras": [{"inicio": round(w.start, 2)} for w in grupo]})
        grupo.clear()
for s in segs:
    for w in s.words:
        grupo.append(w)
        if len(grupo) >= 6 or w.word.strip()[-1:] in ".?!,":  # máx. 6 palabras por pantalla
            cerrar()
cerrar()
for a, b in zip(subs, subs[1:]):
    a["fin"] = b["inicio"]  # sin huecos
datos["subtitulos"] = subs
datos["duracion"] = round(info.duration + 0.5, 2)
json.dump(datos, open(ruta, "w", encoding="utf-8"), ensure_ascii=False, indent=2)
print(f"{len(subs)} subtítulos, duración {datos['duracion']} s")
