import subprocess,sherpa_onnx,soundfile as sf,glob,os,wave
from piper import PiperVoice, SynthesisConfig
os.makedirs('wav',exist_ok=True)
L=[('g1','G','Contrôle des tickets !',.95),('g2','G','Monsieur ? Votre ticket.',1.0),('g3','G',"Ticket ! S'il vous plaît !",.95),
('b1','B','Gaspard.',1.2),('b2','B','Je suis ton chef.',1.15),('g4','G','Bonne nuit, chef.',1.15)]
V={'siwis':PiperVoice.load('voices/siwis-medium/fr_FR-siwis-medium.onnx'),'gilles':PiperVoice.load('voices/gilles-low/fr_FR-gilles-low.onnx'),'upmc':PiperVoice.load('voices/upmc-medium/fr_FR-upmc-medium.onnx')}
D='sherpa-onnx-whisper-base/'
R=sherpa_onnx.OfflineRecognizer.from_whisper(encoder=D+'base-encoder.int8.onnx',decoder=D+'base-decoder.int8.onnx',tokens=D+'base-tokens.txt',language='fr')
def asr(f):
    a,sr=sf.read(f,dtype='float32'); s=R.create_stream(); s.accept_waveform(sr,a); R.decode_stream(s); return s.result.text,round(len(a)/sr,2)

import itertools
for k,w,txt,ls,p in [('g1','G','Contrôle des tickets !',1.15,1.14),('g2','G','Monsieur ? Votre ticket, s\'il vous plaît.',1.1,1.14),('g3','G',"Votre ticket, tout de suite !",1.2,1.12),('b1','B','Gaspard !',1.35,.76),('b2','B','Je suis ton chef.',1.1,.74),('g4','G','Bonne nuit, chef.',1.15,1.14)]:
    f=f'wav/{k}_raw.wav'; cfg=SynthesisConfig(length_scale=ls*p)
    with wave.open(f,'wb') as wf: V['siwis'].synthesize_wav(txt,wf,syn_config=cfg)
    sr=sf.info(f).samplerate; o=f'wav/{k}.wav'
    subprocess.run(['ffmpeg','-y','-v','error','-i',f,'-af',f'asetrate={int(sr*p)},aresample=44100,silenceremove=start_periods=1:start_threshold=-45dB,areverse,silenceremove=start_periods=1:start_threshold=-45dB,areverse,loudnorm=I=-16:TP=-2','-ar','44100','-ac','1',o],check=True)
    print(k,asr(o))
