exec(open('tts2.py').read().split("import itertools")[0].replace("V={","V={").split("for vn,who")[0])
import difflib,re,shutil
norm=lambda s:re.sub(r'[^a-zàâéèêëîïôùûç]','',s.lower())
for k,opts,ls,p in [('g1',['Contrôle des tickets !'],1.2,1.12),('g3',['Votre ticket, tout de suite !','Monsieur, votre ticket, tout de suite !'],1.15,1.12),('g2',["Monsieur ? Votre ticket, s'il vous plaît."],1.1,1.12),('b1',['Gaspard.'],1.25,.78)]:
  best=(0,)
  for txt in opts[:1]:
   for n in range(14):
    f='wav/x.wav'
    with wave.open(f,'wb') as wf:V['siwis'].synthesize_wav(txt,wf,syn_config=SynthesisConfig(length_scale=ls*p*(1+.02*(n%5))))
    sr=sf.info(f).samplerate;o=f'wav/c.wav'
    subprocess.run(['ffmpeg','-y','-v','error','-i',f,'-af',f'asetrate={int(sr*p)},aresample=44100,silenceremove=start_periods=1:start_threshold=-55dB,areverse,silenceremove=start_periods=1:start_threshold=-50dB,areverse,loudnorm=I=-16:TP=-2,adelay=15','-ar','44100','-ac','1',o],check=True)
    r,d=asr(o);q=difflib.SequenceMatcher(None,norm(r),norm(txt)).ratio()
    if q>best[0]:best=(q,r,d);shutil.copy(o,f'wav/{k}.wav')
  print(k,best)
