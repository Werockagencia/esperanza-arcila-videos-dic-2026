# DEMO interna de voz clonada (Chatterbox multilingual, licencia MIT, corre local en CPU; la voz no sale del computador).
# No publicar sin autorización escrita de Esperanza.
import sys, torch, torchaudio as ta
from chatterbox.mtl_tts import ChatterboxMultilingualTTS
ref, out = sys.argv[1], sys.argv[2]
texto = sys.argv[3] if len(sys.argv) > 3 else "Las libretas llegan el veintitrés de diciembre. Escríbeme por WhatsApp y te aparto la tuya."
torch.manual_seed(7)
m = ChatterboxMultilingualTTS.from_pretrained(device="cpu")
wav = m.generate(texto, language_id="es", audio_prompt_path=ref, exaggeration=0.45, cfg_weight=0.4, temperature=0.7)
ta.save(out, wav, m.sr)
print("ok", out, wav.shape, m.sr)
