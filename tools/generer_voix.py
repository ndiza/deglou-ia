"""Génère les voix de synthèse de la maquette (français et wolof).

Voix :
- Français : Piper (fr_FR-siwis-medium pour l'assistant, fr_FR-tom-medium pour Pa Modou).
- Wolof : SpeechT5 affiné pour le wolof (bilalfaye/speecht5_tts-wolof-v0.2),
  avec une empreinte de voix féminine pour l'assistant et masculine pour Pa Modou.

Sortie : maquette/audio/{fr,wo}/{id}.mp3, plus maquette/audio/durees.json.

Usage (depuis la racine du projet) :
    .venv-tts/bin/python tools/generer_voix.py           # tout générer
    .venv-tts/bin/python tools/generer_voix.py conv-1    # seulement certaines répliques

Pour remplacer une voix par un vrai enregistrement, déposer un .mp3
au même nom dans maquette/audio/<langue>/ et ne plus relancer ce script dessus.
"""

import json
import sys
from pathlib import Path

import numpy as np

RACINE = Path(__file__).resolve().parent.parent
MODELES = RACINE / ".tts-models"
SORTIE = RACINE / "maquette" / "audio"
PHRASES = json.loads((RACINE / "tools" / "phrases.json").read_text(encoding="utf-8"))["phrases"]

SILENCE_DEBUT = 0.15  # secondes
SILENCE_FIN = 0.25
VOLUME_CIBLE = 0.85   # crête normalisée



def ecrire_mp3(chemin: Path, signal: np.ndarray, taux: int) -> float:
    crete = float(np.max(np.abs(signal))) or 1.0
    signal = signal / crete * VOLUME_CIBLE
    signal = np.concatenate([
        np.zeros(int(SILENCE_DEBUT * taux)), signal, np.zeros(int(SILENCE_FIN * taux))
    ])
    pcm = (np.clip(signal, -1, 1) * 32767).astype("<i2")
    chemin.parent.mkdir(parents=True, exist_ok=True)
    chemin.write_bytes(encoder_mp3(pcm, taux))
    return round(len(pcm) / taux, 2)


def encoder_mp3(pcm: np.ndarray, taux: int) -> bytes:
    import lameenc

    enc = lameenc.Encoder()
    enc.set_bit_rate(64)
    enc.set_in_sample_rate(taux)
    enc.set_channels(1)
    enc.set_quality(2)
    return bytes(enc.encode(pcm.tobytes()) + enc.flush())


class VoixFrancaises:
    def __init__(self):
        from piper import PiperVoice, SynthesisConfig

        self.config = SynthesisConfig
        self.ia = PiperVoice.load(str(MODELES / "fr_FR-siwis-medium.onnx"))
        self.patient = PiperVoice.load(str(MODELES / "fr_FR-tom-medium.onnx"))

    def dire(self, texte: str, qui: str):
        voix = self.patient if qui == "patient" else self.ia
        # Pa Modou parle un peu plus lentement que l'assistant.
        config = self.config(length_scale=1.15 if qui == "patient" else 1.0)
        morceaux = [m.audio_float_array for m in voix.synthesize(texte, syn_config=config)]
        return np.concatenate(morceaux), voix.config.sample_rate


class VoixWolof:
    """SpeechT5 affiné pour le wolof (bilalfaye/speecht5_tts-wolof-v0.2, licence MIT).

    Le timbre vient d'une empreinte de voix (x-vector CMU Arctic) :
    « slt » (femme, voix d'entraînement du modèle) pour l'assistant,
    « jmk » (homme, voix grave) pour Pa Modou.
    """

    EMPREINTES = {"ia": "slt", "patient": "jmk"}
    SECONDES_PAR_CARACTERE = 0.11  # au-delà (+ marge), la génération a déraillé

    def __init__(self):
        import pandas as pd
        import torch
        from transformers import SpeechT5ForTextToSpeech, SpeechT5HifiGan, SpeechT5Processor

        modele = "bilalfaye/speecht5_tts-wolof-v0.2"
        self.torch = torch
        self.processeur = SpeechT5Processor.from_pretrained(modele)
        self.modele = SpeechT5ForTextToSpeech.from_pretrained(modele)
        self.vocodeur = SpeechT5HifiGan.from_pretrained("microsoft/speecht5_hifigan")
        # Version parquet du jeu « Matthijs/cmu-arctic-xvectors » (voir README, section Voix).
        xv = pd.read_parquet(MODELES / "xvectors.parquet")
        locuteur = xv.filename.str.split("_").str[2]
        self.empreintes = {
            qui: torch.tensor(xv[locuteur == nom].iloc[0].xvector).unsqueeze(0)
            for qui, nom in self.EMPREINTES.items()
        }

    def dire(self, texte: str, qui: str):
        entrees = self.processeur(text=texte.lower(), return_tensors="pt")
        limite = 1.5 + len(texte) * self.SECONDES_PAR_CARACTERE
        for graine in range(5):
            self.torch.manual_seed(graine)
            with self.torch.no_grad():
                signal = self.modele.generate_speech(
                    entrees["input_ids"], self.empreintes[qui], vocoder=self.vocodeur
                ).numpy()
            if len(signal) / 16000 <= limite:
                break
            print(f"  ↻ génération trop longue ({len(signal) / 16000:.1f} s), nouvel essai")
        return signal, 16000


def main():
    filtre = set(sys.argv[1:])
    phrases = [p for p in PHRASES if not filtre or p["id"] in filtre]
    fichier_durees = SORTIE / "durees.json"
    durees = json.loads(fichier_durees.read_text()) if fichier_durees.exists() else {}

    fr, wo = VoixFrancaises(), VoixWolof()
    for p in phrases:
        for langue, moteur in (("fr", fr), ("wo", wo)):
            texte = p.get(f"tts_{langue}", p[langue])
            signal, taux = moteur.dire(texte, p["qui"])
            duree = ecrire_mp3(SORTIE / langue / f"{p['id']}.mp3", signal, taux)
            durees[f"{langue}/{p['id']}"] = duree
            print(f"{langue}/{p['id']}.mp3  {duree:5.2f} s  {texte}")

    fichier_durees.write_text(json.dumps(durees, indent=2, sort_keys=True), encoding="utf-8")


if __name__ == "__main__":
    main()
