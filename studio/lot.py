"""Prépare tout un lot en une commande : dates, graines, thèmes, réponses, vidéos, journal, textes Metricool.
  python3 lot.py            fabrique les créneaux libres des 21 prochains jours (12 au maximum)
  python3 lot.py --essai    montre le plan et la planche sans fabriquer ni modifier le journal
--aujourdhui AAAA-MM-JJ pour simuler une date."""
import argparse,datetime as dt,json,os,re,subprocess,sys
D=os.path.dirname(os.path.abspath(__file__));R=os.path.dirname(D);JF=R+'/journal.json'
LIEN='https://raw.githubusercontent.com/abdelazizallaoui0-sys/ticket-svp/videos/videos/'
TXT={'defi':('Où est le ticket ?',"Défi n° %d. Tu l'as suivi jusqu'au bout ? Donne ton numéro 👇 #defi #illusion #concentration"),
 'defi2':("Un seul métro roule à l'envers","Défi n° %d. Un seul roule à l'envers. Tu as 15 secondes ⏱️ #defi #observation #metro")}
TH=['nuit','violet','foret','brique'];JOURS=(0,2,4,6)
P=argparse.ArgumentParser();P.add_argument('--essai',action='store_true');P.add_argument('--aujourdhui');P.add_argument('--max',type=int,default=12);P.add_argument('--jours',type=int,default=21);A=P.parse_args()
J=json.load(open(JF));now=dt.date.fromisoformat(A.aujourdhui) if A.aujourdhui else dt.date.today()
jour=lambda x:dt.date.fromisoformat(x['date'][:10])
defis=[x for x in J if x['type'] in TXT];prev=defis[-1]['reponse'];num=max(x.get('numero') or i+1 for i,x in enumerate(defis));typ=defis[-1]['type'];th=defis[-1]['theme'] or 'nuit'
last={x['type']:x['reponse'] for x in defis};graines={x['graine'] for x in J};mois={}
for x in J:mois[x['date'][:7]]=mois.get(x['date'][:7],0)+1
d=max(max(map(jour,J)),now)+dt.timedelta(1);new=[];pl=[]
def run(*a):
    r=subprocess.run([sys.executable,D+'/fabriquer.py',*a],capture_output=True,text=True,cwd=D)
    if r.returncode:sys.exit('ECHEC '+' '.join(a)+'\n'+r.stderr[-600:])
    return re.search(r'REPONSE (\S+)',r.stdout)[1]
while d<=now+dt.timedelta(A.jours) and len(new)<A.max:
    if d.weekday() in JOURS and mois.get(str(d)[:7],0)<20:
        num+=1;typ='defi2' if typ=='defi' else 'defi';th=TH[(num+num//4)%4];g=num*431
        bd="Dernier défi : c'était "+(prev if prev[0].isalpha() else 'la '+prev);tmp=f'/tmp/lot_{num}.mp4'
        while True:
            while g in graines:g+=1
            rep=run(typ,tmp,'--graine',str(g),'--theme',th,'--prev',bd,'--apercu')
            if rep!=last.get(typ):break
            g+=7
        f=f"{d}_{'ticket' if typ=='defi' else 'metro'}.mp4";pl.append(tmp[:-4]+'_planche.jpg')
        if not A.essai:
            assert run(typ,R+'/videos/'+f,'--graine',str(g),'--theme',th,'--prev',bd)==rep;os.remove(R+'/videos/'+f[:-4]+'_planche.jpg')
            s=float(subprocess.run(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',R+'/videos/'+f],capture_output=True,text=True).stdout);assert abs(s-(25.5 if typ=='defi' else 20))<.3
        graines.add(g);last[typ]=prev=rep;mois[str(d)[:7]]=mois.get(str(d)[:7],0)+1
        new.append(dict(date=f'{d} 18:30',video=f,type=typ,numero=num,graine=g,theme=th,reponse=rep,statut='programmée'));print(d,f'n°{num}',typ,th,'| bandeau:',bd,'| réponse:',rep,flush=True)
    d+=dt.timedelta(1)
if not new:sys.exit('Rien à fabriquer.')
subprocess.run(['convert',*pl,'-resize','700x','-append','-quality','80','/tmp/lot.jpg'],check=True);print('IMAGE A REGARDER /tmp/lot.jpg')
if not A.essai:
    json.dump(J+new,open(JF,'w'),ensure_ascii=False,indent=1)
    for x in J:
        v=R+'/videos/'+x['video']
        if jour(x)<now-dt.timedelta(2) and os.path.exists(v):os.remove(v)
    print('\nMETRICOOL, un createScheduledPost par ligne (blogId 9049915) :')
    for x in new:
        t,l=TXT[x['type']];w=x['date'].replace(' ','T')+':00'
        print(w,json.dumps(dict(autoPublish=True,draft=False,media=[LIEN+x['video']],providers=[dict(network='tiktok')],publicationDate=dict(dateTime=w,timezone='Europe/Paris'),text=l%x['numero'],tiktokData=dict(title=t,privacyOption='PUBLIC_TO_EVERYONE',isAigc=True)),ensure_ascii=False))
