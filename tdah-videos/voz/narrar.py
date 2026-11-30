"""Genera la narración con TU voz clonada (Chatterbox Multilingual, licencia MIT).

Uso:
  python voz/narrar.py --guion episodios/ep01/guion.txt --muestra voz/mi_voz.wav --salida episodios/ep01/voz.wav

- mi_voz.wav: 10-20 s de ti hablando normal, sin música ni eco.
- guion.txt: el texto que se va a narrar (en español).
"""
import argparse, re
import torch, torchaudio
from chatterbox.mtl_tts import ChatterboxMultilingualTTS

p = argparse.ArgumentParser()
p.add_argument("--guion", required=True)
p.add_argument("--muestra", required=True)
p.add_argument("--salida", required=True)
p.add_argument("--emocion", type=float, default=0.5, help="0.3 calmado ... 0.8 muy expresivo")
a = p.parse_args()

disp = "cuda" if torch.cuda.is_available() else ("mps" if torch.backends.mps.is_available() else "cpu")
print("Usando:", disp)
modelo = ChatterboxMultilingualTTS.from_pretrained(device=disp)

texto = open(a.guion, encoding="utf-8").read().strip()
frases = [f for f in re.split(r"(?<=[.!?¿¡…])\s+", texto) if f.strip()]  # frase por frase suena mejor
pausa = torch.zeros(1, int(modelo.sr * 0.25))
trozos = []
for i, f in enumerate(frases, 1):
    print(f"[{i}/{len(frases)}] {f}")
    wav = modelo.generate(f, language_id="es", audio_prompt_path=a.muestra, exaggeration=a.emocion)
    trozos += [wav.cpu(), pausa]
torchaudio.save(a.salida, torch.cat(trozos, dim=1), modelo.sr)
print("Listo:", a.salida)
