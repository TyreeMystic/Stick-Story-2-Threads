import numpy as np
from scipy.signal import lfilter,butter,sosfilt,fftconvolve
SR=44100;rng=np.random.default_rng(7)
f_=lambda m:440*2**((m-69)/12)
def T(d):return np.arange(int(d*SR))/SR
def bp(x,a,b,o=2):return sosfilt(butter(o,[a/(SR/2),min(.98,b/(SR/2))],'band',output='sos'),x)
def lp(x,a,o=2):return sosfilt(butter(o,min(.98,a/(SR/2)),output='sos'),x)
def hp(x,a,o=2):return sosfilt(butter(o,a/(SR/2),'high',output='sos'),x)
def env(n,a,d,s,r,dur):
    t=np.arange(n)/SR;e=np.minimum(1,t/max(a,1e-4));e*=s+(1-s)*np.exp(-np.maximum(0,t-a)/max(d,1e-4));k=t>dur;e[k]*=np.exp(-(t[k]-dur)/max(r,1e-4));return e
def saw(f,n,ph=0,vib=0,vr=5.4):
    t=np.arange(n)/SR;p=f*t+ph
    if vib:p=p+vib*f/(2*np.pi*vr)*np.sin(2*np.pi*vr*t)*np.minimum(1,t/.35)
    x=2*(p%1)-1;dt=f/SR;q=p%1  # polyblep
    a=q<dt;b=q>1-dt;y=x.copy();u=q[a]/dt;y[a]-=u+u-u*u-1;u=(q[b]-1)/dt;y[b]-=u*u+u+u+1;return y
# ---- instruments: (midi, seconds, velocity) -> mono
def pluck(m,d,v=1,br=.6,dec=.996,body=1):
    f=f_(m);n=int((d+1.2)*SR);P=SR/f-.5;N=int(P);fr=P-N;ex=np.zeros(n);k=N+1;b=rng.uniform(-1,1,k);b=lp(b,1200+9000*br,1);ex[:k]=b-b.mean()
    a=np.zeros(N+3);a[0]=1;g=dec**(110/max(60,f)*1.0) if f<300 else dec;a[N]=-g*.5*(1-fr);a[N+1]=-g*.5;a[N+2]=-g*.5*fr
    y=lfilter([1],a,ex);t=np.arange(n)/SR;y*=np.where(t>d,np.exp(-(t-d)/.09),1)
    if body:y=y+.5*bp(y,180,420)
    return y*v*.9
def shami(m,d,v=1):
    y=pluck(m,d,v,1,.9945);n=len(y);c=hp(rng.normal(0,1,n),1500)*np.exp(-np.arange(n)/SR/.006);return np.tanh((y+c*.5*v)*1.8)*.7
def bell(m,d,v=1,kind=0):
    f=f_(m);n=int((d+2.2)*SR);t=np.arange(n)/SR;R=[(1,1,1.6),(2.0,.5,1.0),(3.01,.28,.6),(4.2,.2,.35),(5.43,.14,.25),(6.8,.08,.16)] if kind==0 else [(.5,.6,3),(1,1,2.4),(1.19,.55,2),(1.5,.4,1.6),(2,.6,1.4),(2.74,.3,.9),(3.76,.2,.6),(5.1,.12,.3)]
    y=sum(a*np.sin(2*np.pi*f*r*t+i)*np.exp(-t/(D*(.9 if kind==0 else 1.2))) for i,(r,a,D) in enumerate(R) if f*r<16000);return y*v*.42
def strg(m,d,v=1,cut=2600,a=.09):
    n=int((d+.5)*SR);y=sum(saw(f_(m)*2**(c/1200),n,rng.random(),.006) for c in (-9,-3,4,10))/4;return lp(y,cut)*env(n,a,1,.85,.16,d)*v*.7
def brass(m,d,v=1,a=.045):
    f=f_(m);n=int((d+.3)*SR);t=np.arange(n)/SR;e=env(n,a,.25,.72,.07,d);y=np.zeros(n);vb=np.sin(2*np.pi*5.2*t)*np.minimum(1,np.maximum(0,t-.25)/.3)*.05
    for k in range(1,18):
        if f*k>11000:break
        y+=np.sin(2*np.pi*f*k*t+k*vb+k*.3)*(k**-.75)*np.exp(-k*(.36-.27*e*v))
    y=y*e+bp(rng.normal(0,.02,n),400,2400)*e;return np.tanh(y*1.3)*v*.55
def choir(m,d,v=1,vow='a',a=.16):
    n=int((d+.6)*SR);s=sum(saw(f_(m)*2**(c/1200),n,rng.random(),.011,4.6+i*.35) for i,c in enumerate((-14,-5,3,12)))/4;s=s+rng.normal(0,.05,n)
    F={'a':[(620,90,1),(1080,110,.6),(2500,200,.22),(3300,300,.1)],'o':[(420,70,1),(760,90,.5),(2400,200,.12)],'u':[(310,60,1),(640,80,.3),(2200,200,.06)]}[vow]
    y=sum(g*bp(s,c-w,c+w,1) for c,w,g in F);return (y*2.6+lp(s,260)*.5)*env(n,a,1,.9,.22,d)*v*.75
def organ(m,d,v=1):
    f=f_(m);n=int((d+.35)*SR);t=np.arange(n)/SR;y=sum(g*np.sin(2*np.pi*f*r*t+r) for r,g in ((.5,.5),(1,1),(2,.7),(3,.35),(4,.45),(6,.2),(8,.22)) if f*r<12000);return y*env(n,.03,1,.95,.1,d)*v*.26
def lead(m,d,v=1,dr=4):
    n=int((d+.2)*SR);y=saw(f_(m),n,0,.012)+.6*saw(f_(m)*1.004,n,.3,.012);y=np.tanh(y*dr);return lp(y,3800)*env(n,.012,.4,.8,.06,d)*v*.42
def gtr(m,d,v=1,mute=0):
    n=int((d+.12)*SR);y=sum(saw(f_(m+k)*2**(c/1200),n,rng.random()) for k in (0,7,12) for c in (-6,6))/4;y=y*env(n,.003,.07 if mute else 1.2,.12 if mute else .75,.03,d);y=np.tanh(y*7);y=lp(hp(y,95),3600,3);return (y+.5*bp(y,500,1100))*v*.4
def bass(m,d,v=1,dr=1.6):
    n=int((d+.12)*SR);y=lp(saw(f_(m),n)*.8,520+300*v)+.8*np.sin(2*np.pi*f_(m)*np.arange(n)/SR);return np.tanh(y*dr)*env(n,.006,.5,.75,.05,d)*v*.62
def flute(m,d,v=1):
    f=f_(m);n=int((d+.3)*SR);t=np.arange(n)/SR;e=env(n,.07,.6,.85,.1,d);b=np.exp(-t/.08)*-.03;ph=2*np.pi*f*(t+np.cumsum(b)/SR)+.05*np.sin(2*np.pi*5.6*t)*np.minimum(1,np.maximum(0,t-.2)/.3)*6*f/600
    y=np.sin(ph)+.32*np.sin(2*ph)+.12*np.sin(3*ph)+bp(rng.normal(0,1,n),f*.9,min(15000,f*3))*.16*(.5+np.exp(-t/.05)*2);return y*e*v*.4
def clar(m,d,v=1):
    f=f_(m);n=int((d+.2)*SR);t=np.arange(n)/SR;e=env(n,.03,.5,.85,.06,d);vb=.09*np.sin(2*np.pi*5*t)*np.minimum(1,np.maximum(0,t-.2)/.3);y=sum(np.sin(k*(2*np.pi*f*t+vb))*g for k,g in ((1,1),(3,.5),(5,.3),(7,.16),(2,.08),(9,.08)) if f*k<11000);return np.tanh(y*1.1)*e*v*.42
def kick(v=1,f=48,d=.42):t=T(d);return (np.sin(2*np.pi*(f*t+(110/28)*(1-np.exp(-t*28))))*np.exp(-t/.13)+hp(rng.normal(0,1,len(t)),2000)*np.exp(-t/.004)*.25)*v
def snare(v=1,d=.24,tn=190):t=T(d);return (np.sin(2*np.pi*tn*t)*np.exp(-t/.05)*.6+hp(rng.normal(0,1,len(t)),1300)*np.exp(-t/.075)*.55)*v
def hat(v=1,d=.05):t=T(d*4);return hp(rng.normal(0,1,len(t)),7000)*np.exp(-t/d)*v*.35
def taiko(v=1,f=62,d=1.0):t=T(d);return np.tanh((np.sin(2*np.pi*(f*t+(70/22)*(1-np.exp(-t*22))))*np.exp(-t/.26)+.5*np.sin(2*np.pi*f*1.6*t)*np.exp(-t/.12)+lp(rng.normal(0,1,len(t)),900)*np.exp(-t/.02)*1.1)*1.5)*v*.8
def rim(v=1):t=T(.09);return (np.sin(2*np.pi*820*t)+.6*np.sin(2*np.pi*1730*t))*np.exp(-t/.014)*v*.5
def clank(v=1,f=520):t=T(.8);return sum(np.sin(2*np.pi*f*r*t+i)*np.exp(-t/D)*g for i,(r,g,D) in enumerate(((1,1,.16),(1.47,.8,.2),(2.09,.6,.13),(2.56,.6,.24),(3.9,.4,.09),(5.2,.3,.06))))*v*.24+hp(rng.normal(0,1,len(t)),3000)*np.exp(-t/.006)*v*.4
def crash(v=1,d=2.4):t=T(d);return hp(rng.normal(0,1,len(t)),3500)*np.exp(-t/.7)*v*.3+bp(rng.normal(0,1,len(t)),900,6000)*np.exp(-t/.25)*v*.14
def ratch(v=1,n=9,gap=.045):
    y=np.zeros(int((n*gap+.1)*SR))
    for i in range(n):c=rim(.6+.4*(i%2))*v;k=int(i*gap*SR);y[k:k+len(c)]+=c[:len(y)-k]
    return y
class Trk:
    def __init__(s,bpm,bars,bpb=4,rev=1.6,wet=.2):
        s.b=60/bpm;s.len=bars*bpb*s.b;s.N=int(round(s.len*SR));s.L=np.zeros((s.N+5*SR,2));s.W=np.zeros_like(s.L);s.rev=rev;s.wet=wet;s.bpb=bpb
    def at(s,beat,y,pan=0,g=1,w=.5):
        k=int(round(beat*s.b*SR));y=y[:len(s.L)-k];l=np.cos((pan+1)*np.pi/4)*g;r=np.sin((pan+1)*np.pi/4)*g;s.L[k:k+len(y),0]+=y*l;s.L[k:k+len(y),1]+=y*r;s.W[k:k+len(y),0]+=y*l*w;s.W[k:k+len(y),1]+=y*r*w
    def out(s,drive=1.25,rms=.17,air=.6):
        n=int(s.rev*2.2*SR);t=np.arange(n)/SR;o=s.L.copy()
        for c in (0,1):
            ir=lp(rng.normal(0,1,n)*np.exp(-t/s.rev*2.6),5200,1);ir[:int(.012*SR)]*=.2;ir/=np.sqrt((ir**2).sum());o[:,c]+=fftconvolve(s.W[:,c],ir)[:len(o)]*s.wet*2.2
        x=o[:s.N].copy();tl=o[s.N:];x[:len(tl)]+=tl  # the end runs into the start
        x=np.stack([hp(np.r_[x[-SR:,c],x[:,c]],32)[SR:] for c in (0,1)],1);x=np.stack([x[:,c]+air*hp(x[:,c],1900,1) for c in (0,1)],1);x*=rms/np.sqrt((x**2).mean());x=np.tanh(x*drive)/drive
        # gentle levelling
        m=np.sqrt(np.convolve((x**2).mean(1),np.ones(SR//2)/(SR//2),'same'))+1e-3;x*=((rms/m)**.3)[:,None];pk=np.abs(x).max();return x*min(1,.93/pk)
