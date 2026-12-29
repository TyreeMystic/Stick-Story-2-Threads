from syn import *
import subprocess,base64,json
from scipy.io import wavfile
def nz(n):return rng.normal(0,1,n)
def ex(n,d):return np.exp(-np.arange(n)/SR/d)
def put(y,k,x,g=1):
    k=int(k*SR);x=x[:len(y)-k];y[k:k+len(x)]+=x*g
def rv(y,d=.5,w=.25):
    n=int(d*2*SR);ir=lp(nz(n)*ex(n,d/3),6500,1);ir/=np.sqrt((ir**2).sum());z=np.r_[y,np.zeros(n)];return z+fftconvolve(z,ir)[:len(z)]*w
def ting(f,d,v=1):n=int(d*5*SR);t=np.arange(n)/SR;return sum(np.sin(2*np.pi*f*r*t+i)*g*np.exp(-t/(d*q)) for i,(r,g,q) in enumerate(((1,1,1),(1.51,.7,.7),(2.32,.5,.6),(3.17,.35,.4))) if f*r<17000)*v
import real,glob,os
from real import rd,LIB,VS,VC,I_,P1
LV=LIB+'/free-sfx-library/sounds/lavender-cc0-sounds/'
def G(*p):
    L=[x for q in p for x in sorted(glob.glob(q))];assert L,p;return L
def sp(p,r=1,d=None,g=1):# a recording, r times as fast
    x=rd(p);x=x/(np.abs(x).max()+1e-6);x=np.interp(np.arange(int(len(x)/r)-1)*r,np.arange(len(x)),x)
    if d:n=min(len(x),int(d*SR));x=x[:n].copy();m=min(n//2,int(.06*SR)+n//5);x[-m:]*=np.linspace(1,0,m)
    return x*g
E9=glob.escape
S={}
# keys on a ring
S['kjing']=[hp(sp(p,r,.6),500) for p,r in zip(G(LV+'100-CC0-wood-metal-SFX/keys_*.ogg')[:4],(1.1,1.2,1.05,1.15))]
# a wooden ratchet, quick
S['kratch']=[sp(p,1.15,1.0) for p in G(E9(I_+'Ratchet')+'/*Fast*')[:2]]
# the same thing slowly, with something heavy going round on the end of it
S['kwheel']=[]
for q,p in enumerate(G(E9(I_+'Ratchet')+'/*Slow*')[:2]):
    y=np.zeros(int(1.6*SR));put(y,0,sp(p,.62,1.5));B=G(E9(I_+'Brake Drum')+'/*Hammer*');put(y,.08,lp(sp(B[q],.5,.9),1800),.5);put(y,.82,lp(sp(B[q+1],.46,.8),1800),.45);S['kwheel'].append(rv(y,.5,.25))
# a gong hit hard and cut off, under a cymbal that's been scraped
S['kbeam']=[]
SC=G(P1+'varMetal/Gong/gong_scrape_*.wav');SM=G(P1+'varMetal/Gong/gong_smack_*.wav')
for q in range(4):
    y=np.zeros(int(.7*SR));put(y,0,sp(SM[q%len(SM)],1.5+.12*q,.6),.8);put(y,0,hp(sp(SC[q%len(SC)],2.1,.35),1500),.7);put(y,0,sp(G(P1+'drums/bass/bdrum_f*')[q%3],1.3,.35),.6);S['kbeam'].append(rv(np.tanh(y*1.3),.4,.25))
# a finger round the top of a glass
S['korb']=[rv(sp(p,r,.5)*.8,.3,.3) for p,r in zip(G(VC+'Idiophones/Friction Idiophones/Wine Glasses/Releases/Fast/*.wav')[:3],(1,1.12,1.26))]
# wind chimes run up quickly, and cloth
S['kwing']=[]
CH=G(E9(I_+'Mark Trees')+'/Legacy/*fastAsc*',E9(I_+'Mark Trees')+'/Legacy/*asc1*');
for q in range(2):
    y=np.zeros(int(1.1*SR));put(y,0,sp(CH[q%len(CH)],1.5+.2*q,1.0),.8);n=len(y);y+=bp(nz(n),700,4200)*np.sin(np.pi*np.minimum(1,np.arange(n)/SR/.4))**2*.22;S['kwing'].append(rv(y,.6,.3))
# weather. there isn't an instrument for it
S['kgust']=[]
for s in range(2):
    n=int(1.7*SR);t=np.arange(n)/SR;e=np.minimum(1,t/.18)*np.exp(-np.maximum(0,t-.25)/.42);x=nz(n);y=sum(bp(x,a,b,1)*g*(.6+.4*np.sin(2*np.pi*r*t+s)) for a,b,g,r in ((120,420,1.6,1.1),(420,1100,1,.7),(1100,2600,.35,1.7)));S['kgust'].append(y*e*.7)
# china, on a stone floor
GL=G(LV+'100-CC0-SFX/glass_0*.ogg');WC=G(LV+'100-CC0-wood-metal-SFX/wood_cracking_*.ogg');BR=G(LV+'75-cc0-breaking-falling-hit-sfx/bfh1_breaking_*.ogg')
S['kmask']=[]
for q in range(2):
    y=np.zeros(int(1.6*SR));put(y,0,sp(WC[q],1.25,.5),.9);put(y,.01,sp(GL[q],.86,1.2),.8);put(y,.05,sp(BR[q],1.1,1.3),.6);S['kmask'].append(rv(np.tanh(y),.6,.3))
# two double basses and a tuba, bowed and blown an octave too low
S['kgrowl']=[]
TB=G(E9(VS+'Strings/Solo Contrabass/Trem')+'/*.wav');TU=G(E9(VS+'Brass/Tuba/sus')+'/*.wav');tb=sorted(TB,key=real.midi);tu=sorted(TU,key=real.midi)
for q in range(2):
    y=np.zeros(int(2.4*SR));put(y,0,sp(tb[q],.5+.05*q,2.3),1);put(y,.05,sp(tu[q],.6,2.2),.9);put(y,0,lp(sp(G(P1+'varMetal/Gong/gong_roll_medium_f.wav')[0],.5,2.2),500),.5);n=len(y);y*=np.sin(np.pi*np.minimum(1,(np.arange(n)/n)**.7))**.8;S['kgrowl'].append(rv(np.tanh(y*2),1,.35))
# all of it at once
y=np.zeros(int(2.2*SR));put(y,0,real.taiko(1,48),.8);put(y,0,real.crash(1),.9);put(y,.02,sp(BR[2%len(BR)],.8,1.6),.9);put(y,.1,sp(GL[2],.7,1.4),.7);put(y,.22,sp(GL[3],.9,1.2),.6)
S['kbreak']=[rv(np.tanh(y),1.1,.4)]
out={}
for k,L in S.items():
    out[k]=[]
    for i,y in enumerate(L):
        y=y/np.abs(y).max()*.82;m=int(.004*SR);y[-m*8:]*=np.linspace(1,0,m*8);wavfile.write('s.wav',SR,(y*32000).astype(np.int16));subprocess.run(['ffmpeg','-v','error','-y','-i','s.wav','-ac','1','-b:a','64k','-map_metadata','-1','s.mp3'],check=True);out[k].append(base64.b64encode(open('s.mp3','rb').read()).decode())
    print(k,len(L),sum(map(len,out[k]))//1000,'KB')
LEN={'k_over':96.0,'k_range':40*4*60/132,'k_mask':48*4*60/148,'k_mask2':48*4*60/148,'k_giant':28*4*60/76,'k_mini':40*4*60/126}
mu={k:[base64.b64encode(open(k+'.mp3','rb').read()).decode(),round(v,5)] for k,v in LEN.items()}
w=open(os.environ.get('SCARS_OUT','../part5_scars_songs.js'),'w');w.write('// songs and sounds written for Scars. made by tools/scars_audio. don’t read this file, it’s all sound\nif(typeof P5MUS_DATA!=="undefined")Object.assign(P5MUS_DATA,'+json.dumps(mu)+');\nif(typeof P5SND_DATA!=="undefined"&&P5SND_DATA.s)Object.assign(P5SND_DATA.s,'+json.dumps(out)+');\n');w.close()
