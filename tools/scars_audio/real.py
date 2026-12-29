# real recorded instruments with the same names the songs already use. samples: VSCO 2 CE and VCSL (both CC0), Emilyguitar and Big Rusty Drums by Karoryfer (CC0), Sonatina choir (CC Sampling Plus)
import os,re,glob,subprocess
import numpy as np
from scipy.ndimage import map_coordinates
import syn
from syn import SR,rng,T,bp,lp,hp
LIB=os.environ.get('SCARS_LIB','lib');N={'c':0,'d':2,'e':4,'f':5,'g':7,'a':9,'b':11}
VS=LIB+'/VSCO-2-CE/';VC=LIB+'/VCSL/';I_=VC+'Idiophones/Struck Idiophones/';M_=VC+'Membranophones/Struck Membranophones/'
C={}
def rd(p):
    if p not in C:
        r=subprocess.run(['ffmpeg','-v','error','-i',p,'-ac','1','-ar',str(SR),'-f','f32le','-'],capture_output=True).stdout;x=np.frombuffer(r,np.float32).astype(float)
        
        if len(x)<400:print('empty',p);x=np.zeros(2000);x[5]=1e-3
        e=np.abs(x);m=e.max();k=int(np.argmax(e>m*.035));x=x[max(0,k-90):].copy();x[:60]*=np.linspace(0,1,60);C[p]=x
    return C[p]
def midi(p):
    q=re.findall(r'(?:^|[_\-])([A-Ga-g])([#b]?)(-?\d)(?=[_\-.])',os.path.basename(p))
    if not q:return None
    a,s,o=q[-1];return N[a.lower()]+(s=='#')-(s=='b')+12*(int(o)+1)
def vel(p):
    b=os.path.basename(p).lower();m=re.search(r'_v[l]?(\d)',b)
    if m:return int(m[1])
    for i,k in enumerate(('pppp','ppp','_pp','_p_','_mp','_mf','_f_','_ff','_fff')):
        if k in b:v=i
    return locals().get('v',3)
class Ins:
    def __init__(s,d,off=12,pat='*.wav',lo=0,hi=200,gain=1):
        s.g=gain;s.m={}
        for p in sorted(glob.glob(glob.escape(d)+'/'+pat)):
            k=midi(p)
            if k is None:continue
            k+=off
            if lo<=k<=hi:s.m.setdefault(k,[]).append((vel(p),p))
        assert s.m,d
        s.ref={}
        s.last=None
    def pick(s,m,v):
        ks=sorted(s.m,key=lambda k:(abs(k-m)-(.4 if k>m else 0)));k=ks[0];L=sorted(s.m[k]);vs=sorted({q[0] for q in L});want=vs[min(len(vs)-1,int(v*len(vs)*.999))];o=[p for q,p in L if q==want]
        if len(o)>1 and s.last in o:o=[p for p in o if p!=s.last]
        p=o[int(rng.integers(len(o)))];s.last=p;return k,p
    def note(s,m,d,v,rel=.14,att=0,loop=True):
        k,p=s.pick(m,min(1,v));x=rd(p);r=2**((m-k)/12);n=int((d+rel*3)*SR);need=int(n*r)+8
        if p not in s.ref:
            w=x[:int(.7*SR)];s.ref[p]=np.sqrt(np.convolve(w*w,np.ones(2400)/2400,'same').max())+1e-6
        if loop and len(x)<need and len(x)>SR:# go round the steady middle of it again, faded across
            a,b=int(len(x)*.42),int(len(x)*.8);f=min(int(.18*SR),(b-a)//3);seg=x[a:b].copy();y=x[:b].copy()
            while len(y)<need:
                w=np.linspace(0,1,f);h=seg.copy();y[-f:]=y[-f:]*np.sqrt(1-w)+h[:f]*np.sqrt(w);y=np.r_[y,h[f:]]
            x=y
        t=np.arange(n)*r;t=t[t<len(x)-2];y=map_coordinates(x,[t],order=3 if r!=1 else 1,mode='nearest');u=np.arange(len(y))/SR;y=y*np.where(u>d,np.exp(-(u-d)/rel),1)
        if att:y=y*np.minimum(1,u/att)
        return y/s.ref[p]*.16*v**.8*s.g
S_=VS+'Strings/';B_=VS+'Brass/';W_=VS+'Woodwinds/'
Z={}
def ins(k,*a,**q):
    if k not in Z:Z[k]=Ins(*a,**q)
    return Z[k]
def mixn(L):
    n=max(map(len,L));o=np.zeros(n)
    for x in L:o[:len(x)]+=x
    return o
SONG='over'
def strg(m,d,v=1,cut=2600,a=.09):
    sh=d<.4
    if m<43:q=ins('cbs' if sh else 'cbl',S_+'Solo Contrabass/'+('Spic' if sh else 'SusVib'))
    elif m<55:q=ins('ces' if sh else 'cel',S_+'Cello Section/'+('spic' if sh else 'susvib'))
    elif m<64:q=ins('vas' if sh else 'val',S_+'Viola Section/'+('spic' if sh else 'susvib'))
    else:q=ins('vls' if sh else 'vll',S_+'Violin Section/'+('Spic' if sh else 'susVib'))
    y=q.note(m,d,v,.2 if not sh else .16,0 if sh or a<.12 else a*.8)
    if not sh and 48<=m<76:# the desk behind them, a hair apart
        o=ins('ce2',S_+'Cello Section/susvib') if m<57 else ins('va2',S_+'Viola Section/susvib');z=o.note(m,d,v*.6,.22,.08);y=mixn([y,np.r_[np.zeros(500),z]])
    return y*1.5
def brass(m,d,v=1,a=.045):
    sh=d<.34
    if m<43:q=ins('tus' if sh else 'tul',B_+'Tuba/'+('stac' if sh else 'sus'))
    elif m<62:q=ins('tbs' if sh else 'tbl',B_+'Tenor Trombone/'+('stac' if sh else 'sus'))
    else:q=ins('tps' if sh else 'tpl',B_+'Trumpet/'+('stac' if sh else 'susvib'))
    L=[q.note(m,d,v,.11)]
    if not sh and 41<=m<=74:L.append(np.r_[np.zeros(380),ins('hn',B_+'F Horn/sus').note(m,d,v*.7,.16)])
    return mixn(L)*1.45
def choir(m,d,v=1,vow='a',a=.16):
    q=ins('chm',LIB+'/sso/Sonatina Symphonic Orchestra/Samples/Chorus',0,'chorus-male*') if m<60 else ins('chf',LIB+'/sso/Sonatina Symphonic Orchestra/Samples/Chorus',0,'chorus-female*')
    L=[]
    for i,(c,g) in enumerate(((0,1),(-.07,.6),(.08,.6))):L.append(np.r_[np.zeros(int(rng.integers(0,900))*(i>0)),q.note(m+c,d,v*g,.3,min(a,.2))])
    y=mixn(L);return (lp(y,1500) if vow=='u' else lp(y,3400) if vow=='o' else y)*1.25
def pluck(m,d,v=1,br=.6,dec=.996,body=1):
    if body and m<58:return ins('cbp',S_+'Solo Contrabass/Pizz').note(m,max(d,.3),v,.16,0,False)*1.7 if m<48 else ins('cep',S_+'Cello Section/pizzT').note(m,max(d,.3),v,.16,0,False)*1.6
    if SONG=='mini':return ins('stk',VC+'Chordophones/Composite Chordophones/Strumstick/Finger').note(m,d,v,.07,0,False)*1.3
    return ins('hpl',VC+'Chordophones/Zithers/Harpsichord, English/Sustains/Lute').note(m,d,v,.12,0,False)*1.1
def shami(m,d,v=1):return ins('dan',VC+'Chordophones/Zithers/Dan Tranh/Normal').note(m,max(d,.22),v,.13,0,False)*1.35
def bell(m,d,v=1,kind=0):
    if kind:# tubular bells only go so low: the rest is what the hall does with them
        while m<60:m+=12
        return ins('tub',I_+'Tubular Bells 1').note(m,d+2.4,v,.9,0,False)*1.5
    while m>108:m-=12
    a=ins('glk',I_+'Glockenspiel').note(m if m>=79 else m+12,d+1.2,v,.5,0,False)
    return mixn([a*.8,ins('hch',I_+'Hand Chimes').note(m,d+1.2,v*.8,.5,0,False)])
def organ(m,d,v=1):return ins('org',VC+'Aerophones/Edge-blown Aerophones/Pipe Organ/Loud',0).note(m,d,v,.22)*1.05
def lead(m,d,v=1,dr=4):
    if SONG=='mask2':return mixn([solo(m-12 if m>84 else m,d,v),ins('svs' if d<.3 else 'svl',S_+'Solo Violin/'+('spic' if d<.3 else 'Arco Vib'),12 if d<.3 else 0).note(m,d,v,.12)*.8])
    y=ins('svs' if d<.3 else 'svl',S_+'Solo Violin/'+('spic' if d<.3 else 'Arco Vib'),12 if d<.3 else 0).note(m,d,v,.12);t=ins('tps' if d<.34 else 'tpl',B_+'Trumpet/'+('stac' if d<.34 else 'susvib')).note(m if m<=86 else m-12,d,v*.75,.1);return mixn([y*1.5,t*1.2])*1.25
def amp(y,g,lo=95,hi=3800):# the only thing in here that isn't a recording: a valve amp, worked out
    y=np.tanh(hp(y,lo)*g);y=np.tanh((y+.12)*1.6)-.19;y=lp(hp(y,lo),hi,3);return y+.45*bp(y,480,1200)
def gtr(m,d,v=1,mute=0):
    q=ins('emi',LIB+'/karoryfer.emilyguitar/notes',0);y=mixn([q.note(m+k,d,v,.05,0,False)*g for k,g in ((0,1),(7,.8),(12,.7))]);y=amp(y,16 if mute else 12);n=len(y)
    if mute:y=y*np.exp(-np.arange(n)/SR/.085)
    return y*v*.3
def solo(m,d,v=1):
    y=ins('emi',LIB+'/karoryfer.emilyguitar/notes',0).note(m,d,v,.07);n=len(y);t=np.arange(n)/SR
    if d>.45:# leaning on the string
        w=np.arange(n)+SR*.00055*np.sin(2*np.pi*5.6*t)*np.minimum(1,np.maximum(0,t-.18)/.25);y=np.interp(w,np.arange(n),y)
    return amp(y,22,160,4600)*v*.3
def bass(m,d,v=1,dr=1.6):
    a=ins('cbs' if d<.45 else 'cbl',S_+'Solo Contrabass/'+('Spic' if d<.45 else 'SusVib')).note(m,d,v,.1);b=ins('tus' if d<.45 else 'tul',B_+'Tuba/'+('stac' if d<.45 else 'sus')).note(m,d,v*.6,.1);p=ins('cbp',S_+'Solo Contrabass/Pizz').note(m,d,v*.8,.12,0,False);return np.tanh(mixn([a*1.5,b,p])*1.2)*1.35
def flute(m,d,v=1):
    y=ins('flv' if d>.5 else 'fls',W_+'Flute/'+('susvib' if d>.5 else 'stac')).note(m,d,v,.16)
    return mixn([y*1.3,np.r_[np.zeros(240),ins('rec',VC+'Aerophones/Edge-blown Aerophones/Baroque Tenor Recorder/SusVib').note(m,d,v*.7,.14)]])*1.2
def clar(m,d,v=1):return ins('cls' if d<.26 else 'cll',W_+'Clarinet/'+('stac' if d<.26 else 'susLong')).note(m,d,v,.09)*1.6
# ---- things you hit
H={}
def one(k,pats,v,r=1,g=1,d=None):
    if k not in H:
        L=[]
        for q in pats:
            L=L or (sorted(glob.glob(q)) if 'rusty' in q else [])
        if not L:L=[p for q in pats for p in sorted(glob.glob(q))]
        assert L,(k,pats);R=[]
        for p in L:x=rd(p);R.append((np.sqrt((x[:int(.25*SR)]**2).mean()),p))
        R.sort();H[k]=[p for _,p in R]
    L=H[k];i=int(np.clip(v,0,.999)*len(L));i=int(np.clip(i+rng.integers(-1,2),0,len(L)-1));x=rd(L[i]);x=x/(np.abs(x).max()+1e-6)
    if r!=1:t=np.arange(int(len(x)/r)-2)*r;x=map_coordinates(x,[t],order=1)
    if d:n=min(len(x),int(d*SR));x=x[:n]*np.r_[np.ones(n-n//3),np.linspace(1,0,n//3)]
    return x*g*v
E_=glob.escape;P1=VS+'VSCO 1 Percussion/';GI=P1+'drums/other/ethnic/giant/'
RD=LIB+'/karoryfer.big-rusty-drums/Samples/'
def kick(v=1,f=48,d=.42):
    if SONG=='mask2':return one('rkick',[RD+'kick_24/kick/*/*.flac',RD+'kick_24/kick/*.flac'],v,1.05,1.0,.5)
    return one('kick',[P1+'drums/bass/bdrum_muted_f*',P1+'drums/bass/bdrum_muted_m*'],v,1.25,1.0,.5)
def snare(v=1,d=.24,tn=190):
    if SONG=='mask2':return mixn([one('rsn',[RD+'snare_14/center/top/*.flac'],v,1.05,.8,.5),one('rso',[RD+'snare_14/center/oh/*.flac'],v,1.05,.4,.7)])
    return one('snr',[E_(M_+'Snare Drum, Modern 1')+'/Snare2_HitSN*'],v,tn/200,.75,.45)
def hat(v=1,d=.05):return one('hat',[E_(I_+'Hi-Hat Cymbal')+'/HiHat_HitC*'],v,1,.38,.2)
def taiko(v=1,f=62,d=1.0):return mixn([one('tko',[GI+'mallet/*.wav'],v,f/62,1.15,2.2),one('tk2',[P1+'drums/bass/bdrum_f*',P1+'drums/bass/bdrum_m*'],v*.7,f/56,1.0,2.2)])
def rim(v=1):return one('rim',[E_(I_+'Woodblock')+'/*'],v,1.1,.45,.25)
def clank(v=1,f=520):return mixn([one('anv',[E_(I_+'Anvil')+'/*'],v,f/520,.55,1.6),one('brk',[E_(I_+'Brake Drum')+'/*Hammer*'],v,f/520,.4,1.2)])
def crash(v=1,d=2.4):return one('csh',[E_(I_+'Clash Cymbals 1')+'/*_m*',E_(I_+'Clash Cymbals 1')+'/*_ff*'],v,1,.42,3.6)
def ratch(v=1,n=9,gap=.045):x=one('rch',[E_(I_+'Ratchet')+'/*Slow*',E_(I_+'Ratchet')+'/*Crank*'],v,1.1,.6,n*gap+.25);return x
ALL=dict(strg=strg,brass=brass,choir=choir,pluck=pluck,shami=shami,bell=bell,organ=organ,lead=lead,gtr=gtr,bass=bass,flute=flute,clar=clar,kick=kick,snare=snare,hat=hat,taiko=taiko,rim=rim,clank=clank,crash=crash,ratch=ratch)
