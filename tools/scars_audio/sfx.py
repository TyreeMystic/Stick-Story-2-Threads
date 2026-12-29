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
S={}
S['kjing']=[]
for s in range(4):
    y=np.zeros(int(.5*SR))
    for i in range(5+s):put(y,rng.uniform(0,.17)*(i>0),ting(rng.uniform(3100,6200),rng.uniform(.012,.035)),rng.uniform(.3,1))
    S['kjing'].append(hp(y,1800)*.5)
S['kratch']=[]
for s in range(2):
    y=np.zeros(int(1.0*SR))
    for i in range(13):put(y,i*.058+.004*(i%2),rim(.8)+0,.6+.4*(i%2));put(y,i*.058,ting(1500+s*160+i*22,.008),.35)
    S['kratch'].append(y)
S['kwheel']=[]
for s in range(2):
    n=int(1.5*SR);t=np.arange(n)/SR;f=92+18*np.sin(2*np.pi*(.7+s*.2)*t)+9*np.sin(2*np.pi*3.1*t);p=np.cumsum(f)/SR;g=np.sign(np.sin(2*np.pi*p))*(.4+.6*np.abs(np.sin(2*np.pi*p*.5)));y=bp(g*(1+.4*lp(nz(n),40)*8),260,1900)*np.sin(np.pi*np.minimum(1,t/1.5))**.6;put(y,.1,clank(.7,180));put(y,.8,clank(.6,210));S['kwheel'].append(rv(y,.6,.35))
S['kbeam']=[]
for s in range(4):
    n=int(.5*SR);t=np.arange(n)/SR;y=hp(nz(n),2600)*ex(n,.03)*.6+np.sin(2*np.pi*(70*t+3*(1-np.exp(-t*40))))*ex(n,.07)*.9
    for i in range(6):put(y,rng.uniform(0,.05),ting(rng.uniform(1800,5200)*(1+s*.06),rng.uniform(.03,.09)),.22)
    S['kbeam'].append(rv(np.tanh(y*1.3),.45,.3))
S['korb']=[rv(ting(f,.05)*.5*np.minimum(1,np.arange(int(.25*SR))/SR/.004),.3,.3) for f in (1244,1480,1661)]
S['kwing']=[]
for s in range(2):
    y=np.zeros(int(.9*SR))
    for i in range(22):put(y,(i/22)**.8*.42,ting(1300*2**(i/12+s*.1)*rng.uniform(.98,1.02),.05),.25+.02*i)
    n=len(y);y+=bp(nz(n),1500,7000)*np.sin(np.pi*np.minimum(1,np.arange(n)/SR/.5))**2*.5;S['kwing'].append(rv(y*.6,.7,.4))
S['kgust']=[]
for s in range(2):
    n=int(1.7*SR);t=np.arange(n)/SR;e=np.minimum(1,t/.18)*np.exp(-np.maximum(0,t-.25)/.42);x=nz(n);y=sum(bp(x,a,b,1)*g*(.6+.4*np.sin(2*np.pi*r*t+s)) for a,b,g,r in ((120,420,1.6,1.1),(420,1100,1,.7),(1100,2600,.35,1.7)));S['kgust'].append(y*e*.7)
S['kmask']=[]
for s in range(2):
    y=np.zeros(int(1.5*SR));put(y,0,hp(nz(int(.12*SR)),900)*ex(int(.12*SR),.018),1.2);put(y,0,ting(640,.03),1)
    for i in range(34):
        q=rng.exponential(.16);put(y,min(1.1,q+.01),ting(rng.uniform(1100,4800),rng.uniform(.012,.05)),rng.uniform(.15,.75)*np.exp(-q*2))
    S['kmask'].append(rv(np.tanh(y),.6,.35))
S['kgrowl']=[]
for s in range(2):
    n=int(2.2*SR);t=np.arange(n)/SR;f=46+10*np.sin(2*np.pi*.6*t+s)+6*lp(nz(n),12)*30;p=np.cumsum(np.clip(f,30,80))/SR;x=(2*(p%1)-1)*(1+.7*np.sin(2*np.pi*23*t))+.35*lp(nz(n),900);y=sum(bp(x,a,b,1)*g for a,b,g in ((60,220,1.5),(320,620,1),(900,1500,.35)))*np.sin(np.pi*t/2.2)**.7;S['kgrowl'].append(rv(np.tanh(y*1.8),1.1,.4))
S['kbreak']=[]
y=np.zeros(int(1.8*SR));put(y,0,taiko(1,44,1.4),1.2);put(y,0,crash(1.2,1.6));
for i in range(40):put(y,rng.exponential(.2)%1.2,ting(rng.uniform(900,5200),rng.uniform(.03,.12)),.3)
S['kbreak'].append(rv(np.tanh(y),1.2,.45))
out={}
for k,L in S.items():
    out[k]=[]
    for i,y in enumerate(L):
        y=y/np.abs(y).max()*.82;m=int(.004*SR);y[-m*8:]*=np.linspace(1,0,m*8);wavfile.write('s.wav',SR,(y*32000).astype(np.int16));subprocess.run(['ffmpeg','-v','error','-y','-i','s.wav','-ac','1','-b:a','64k','-map_metadata','-1','s.mp3'],check=True);out[k].append(base64.b64encode(open('s.mp3','rb').read()).decode())
    print(k,len(L),sum(map(len,out[k]))//1000,'KB')
LEN={'k_over':96.0,'k_range':40*4*60/132,'k_mask':48*4*60/148,'k_mask2':48*4*60/148,'k_giant':28*4*60/76,'k_mini':40*4*60/126}
mu={k:[base64.b64encode(open(k+'.mp3','rb').read()).decode(),round(v,5)] for k,v in LEN.items()}
w=open('../part5_scars_songs.js','w');w.write('// songs and sounds written for Scars. made by tools/scars_audio. don’t read this file, it’s all sound\nif(typeof P5MUS_DATA!=="undefined")Object.assign(P5MUS_DATA,'+json.dumps(mu)+');\nif(typeof P5SND_DATA!=="undefined"&&P5SND_DATA.s)Object.assign(P5SND_DATA.s,'+json.dumps(out)+');\n');w.close()
