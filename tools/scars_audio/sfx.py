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
# ---- what she fights with. every one of them is a swing, a bigger swing, a hit and a bigger hit
OW=LV+'Micro Pack - Organic Wooshes/';KN=LV+'Micro Pack - Kitchen Knives/';RP=LV+'80-CC0-RPG-SFX/'
def K(n):return G(LV+'kenney_impactsounds/**/'+n+'*.ogg',LV+'kenney_impactsounds/**/**/'+n+'*.ogg')
G0=G
def G(*p):
    L=[x for q in p for x in sorted(glob.glob(q,recursive=True))];assert L,p;return L
PH,PM,MH,MM,PLH,PLM,WDH,BLH,SFH=[K(n) for n in ('impactPunch_heavy','impactPunch_medium','impactMetal_heavy','impactMetal_medium','impactPlate_heavy','impactPlate_medium','impactWood_heavy','impactBell_heavy','impactSoft_heavy')]
SW=G(E9(OW)+'Swish *.wav',E9(OW)+'Classic Swish *.wav');TWS=G(E9(OW)+'Twirl Smol *.wav');BLD=G(RP+'blade_*.ogg');CHN=G(RP+'chain_*.ogg');UN=G(E9(KN)+'Big Knife - Unsheath*.wav');SCR=G(E9(KN)+'Big Knife - Scrape*.wav');BD=G(P1+'drums/bass/bdrum_f*.wav');MSW=G(LV+'metal_interactions/**/metal_swing1.wav');MUD=G(LV+'25-CC0-mud-sfx/*.ogg');SQK=G(LV+'100-CC0-wood-metal-SFX/wood_squeak*.ogg');BONE=G(LV+'100-CC0-wood-metal-SFX/wood_cracking_*.ogg')
def lay(d,*L,drive=1.7,wet=.12,room=.35):# (what, when, how loud). squashed together so it lands as one thing
    y=np.zeros(int(d*SR))
    for x,at,g in L:put(y,at,x,g)
    y=y*.62+hp(y,320)*1.9;y=np.tanh(y*drive)/np.tanh(drive);return rv(y,room,wet) if wet else y# the edge has to come through a phone, the weight only through a speaker
def wh(q,r,d=.5,lo=9000):x=sp(SW[q%len(SW)],r,d);return lp(x,lo)*np.minimum(1,np.arange(len(x))/SR/.012)
sub=lambda q,r=.8,d=.35:lp(sp(BD[q%len(BD)],r,d),260)*1.5
W=S
W['w_chain_s']=[lay(.55,(wh(q,.72),0,.9),(sp(CHN[q%3],1.15,.42),.02,.75),(wh(q+2,.45,.5,1400),0,.8)) for q in range(3)]
W['w_chain_S']=[lay(.95,(sp(TWS[q],.75,.8),0,.8),(sp(CHN[(q+1)%3],.85,.8),0,.95),(wh(q,.38,.8,1100),.05,1),(sub(q,.6),.25,.4),wet=.2) for q in range(2)]
W['w_chain_h']=[lay(.6,(sp(MH[q],.82,.5),0,.7),(sp(PH[q],.8,.4),0,1),(sp(CHN[q%3],1.3,.35),.015,.6),(sub(q),0,.9)) for q in range(3)]
W['w_chain_H']=[lay(1.2,(sp(MH[q+3],.58,1),0,.9),(sp(PH[q+2],.6,.6),0,1),(sp(CHN[q],.8,.8),.02,.8),(sub(q,.55,.6),0,1.2),(sp(BONE[q],1.1,.4),.03,.5),wet=.28,room=.7) for q in range(2)]
W['w_knife_s']=[lay(.4,(wh(q,1.05,.3),0,1),(hp(sp(BLD[q%3],1.35,.3),1500),.01,.5)) for q in range(3)]
W['w_knife_S']=[lay(.6,(wh(q,.7,.5),0,1),(sp(UN[q%len(UN)],1.2,.45),0,.55)) for q in range(2)]
W['w_knife_h']=[lay(.4,(sp(PM[q],1,.3),0,1),(sp(BLD[q%3],1.1,.25),0,.6),(sp(MUD[q*3],1.3,.25),.02,.6),(sub(q,1,.2),0,.6)) for q in range(3)]
W['w_knife_H']=[lay(.7,(sp(PH[q],.85,.45),0,1),(sp(BLD[q],.8,.4),0,.8),(sp(MUD[q*4+1],1,.4),.03,.8),(sub(q,.75),0,.9),wet=.18) for q in range(2)]
W['w_daggers_s']=[lay(.45,(wh(q,1.25,.25),0,.9),(wh(q+1,1.45,.25),.07,.8),(hp(sp(BLD[q%3],1.5,.25),1800),0,.5),(hp(sp(BLD[(q+1)%3],1.7,.2),1800),.07,.45)) for q in range(3)]
W['w_daggers_S']=[lay(.8,*[(wh(j+q,1.1+.12*j,.25),j*.075,.8) for j in range(4)],*[(sp(UN[j%len(UN)],1.4+.1*j,.3),j*.075,.4) for j in range(4)]) for q in range(2)]
W['w_daggers_h']=[lay(.4,(sp(PM[q+1],1.15,.25),0,.9),(sp(MM[q],1.25,.3),0,.45),(sp(BLD[q%3],1.4,.2),.03,.6),(sub(q,1.1,.2),0,.5)) for q in range(3)]
W['w_daggers_H']=[lay(.8,(sp(PH[q],.9,.4),0,1),(sp(MH[q],1.1,.5),0,.5),(sp(PH[q+1],.95,.4),.08,.9),(sp(BLD[q],.9,.4),.08,.7),(sub(q,.8),.0,1),wet=.18) for q in range(2)]
cb=lambda m,r,d:sp([p for p in G(E9(VS+'Strings/Solo Contrabass/Pizz')+'/*.wav')][m],r,d)
W['w_bow_s']=[lay(.5,(sp(SQK[q%len(SQK)],1.25,.4),0,.9),(wh(q,1.3,.2),.1,.25),wet=.05) for q in range(2)]
W['w_bow_r']=[lay(.6,(cb(8+q,2.2,.4),0,.9),(sp(WDH[q],1.4,.2),0,.7),(wh(q,.95,.35),.01,1),(sub(q,1,.25),0,.7)) for q in range(3)]
W['w_bow_h']=[lay(.45,(sp(WDH[q+1],1.05,.3),0,.9),(sp(PM[q],1.05,.3),0,1),(sp(BLD[q%3],1.5,.2),0,.35),(sub(q,.95,.25),0,.7)) for q in range(3)]
W['w_bow_H']=[lay(.9,(sp(WDH[q],.7,.5),0,1),(sp(PH[q+1],.7,.5),0,1),(sp(BONE[q+1],1,.4),.01,.7),(sub(q,.6,.5),0,1.1),wet=.25,room=.6) for q in range(2)]
W['w_scythe_s']=[lay(.75,(wh(q,.5,.7,5000),0,1),(wh(q+3,.34,.7,1200),0,.9),(sp(UN[q%len(UN)],.85,.55),.05,.5),wet=.16) for q in range(3)]
W['w_scythe_S']=[lay(1.1,(wh(q,.4,.95,5000),0,1),(wh(q+1,.28,1,900),.04,1),(sp(SCR[q],.7,.8),.05,.55),(sub(q,.55,.6),.2,.5),wet=.26,room=.6) for q in range(2)]
W['w_scythe_h']=[lay(.65,(sp(BLD[q%3],.72,.45),0,1),(sp(PH[q],.72,.45),0,1),(sp(MUD[q*3+2],.85,.4),.03,.8),(sub(q,.7),0,1)) for q in range(3)]
W['w_scythe_H']=[lay(1.2,(sp(BLD[q],.5,.7),0,1),(sp(PH[q+2],.55,.7),0,1),(sp(MH[q],.5,.9),0,.55),(sp(MUD[q*5+3],.7,.5),.04,.8),(sub(q,.5,.7),0,1.3),wet=.3,room=.8) for q in range(2)]
W['w_sword_s']=[lay(.85,(wh(q,.4,.8,3600),0,1),(wh(q+4,.27,.85,800),0,1.1),(sp(MSW[0],.7+.06*q,.7),.03,.7),wet=.16) for q in range(3)]
W['w_sword_S']=[lay(1.3,(wh(q,.3,1.1,3000),0,1),(wh(q+2,.21,1.2,650),0,1.2),(sp(MSW[0],.5+.06*q,1),.06,.8),(sub(q,.5,.7),.3,.6),wet=.28,room=.7) for q in range(2)]
W['w_sword_h']=[lay(.8,(sp(PLH[q],.66,.6),0,.9),(sp(PH[q],.62,.5),0,1),(sp(BLD[q%3],.6,.4),0,.6),(sub(q,.58,.5),0,1.3),wet=.18) for q in range(3)]
W['w_sword_H']=[lay(1.7,(sp(PLH[q+2],.45,1.2),0,1),(sp(BLH[q],.42,1.4),0,.45),(sp(PH[q+1],.45,.8),0,1),(sp(MH[q],.42,1.1),.01,.7),(sub(q,.42,.9),0,1.6),(sp(G(LV+'75-cc0-breaking-falling-hit-sfx/bfh1_rock_breaking_*.ogg')[q],.8,1.1),.05,.6),wet=.35,room=1.0,drive=2.2) for q in range(2)]
# ---- the square. it hums, and it's very sure of itself
def sw(f0,f1,d,h=(1,.5,.3,.16),p=1):
    n=int(d*SR);u=np.linspace(0,1,n)**p;ph=np.cumsum(f0*(f1/f0)**u)/SR*2*np.pi;return sum(a*np.sin(ph*(k+1)) for k,a in enumerate(h))
bel=lambda m,d,v=.6:real.bell(m,d,v,1)
def fit9(x,d):
    n=int(d*SR);x=x[:n];return np.pad(x,(0,n-len(x)))
rvs=lambda x:x[::-1]
S['k_sqin']=[rv(np.tanh((fit9(rvs(bel(60+q*5,.55,.7)),.62)*1.1+fit9(np.r_[np.zeros(int(.42*SR)),wh(q,.5,.5,3000)],.62)*.9+sw(90,240,.62)*.16*np.linspace(0,1,int(.62*SR))**2)*1.3),.9,.45) for q in range(2)]
S['k_sqon']=[rv(np.tanh((fit9(bel(48,2.2,.9),2.2)+.8*fit9(real.choir(60,2.0,.8,'a',.05),2.2)+.7*fit9(real.organ(36,2.0,.7),2.2)+1.2*fit9(sub(0,.45,1.6),2.2)+.5*fit9(sp(BLH[0],.5,1.6),2.2))*1.2),1.4,.45)]
S['k_sqcut']=[lay(.8,(sp(BLD[q%3],.85+.1*q,.4),0,.8),(sp(MH[q],1.25,.4),0,.5),(wh(q,.8,.4),0,.7),(sub(q,.7),0,1.1),(sp(G(E9(I_+'Mark Trees')+'/Legacy/*fast*')[0],1.1,.7),.02,.35),wet=.28,room=.8) for q in range(3)]
S['k_sqtick']=[rv(np.tanh((fit9(bel(84+q*3,.35,.5),.4)+.4*fit9(sp(K('impactPlate_light')[q],1.8,.15),.4))),.5,.25) for q in range(3)]
# ---- things that happen a long way off
far=lambda x,c=1500,w=1.1:rv(lp(x,c),1.4,w)
A9=S
A9['a_bang']=[far(sp(MH[q],.55,1)) for q in range(3)]
A9['a_hammer']=[far(mix) for mix in [sum_ for sum_ in [np.concatenate([np.pad(sp(K('impactMining')[(q+j)%5],.8,.3),(0,int(.24*SR)))for j in range(3)]) for q in range(2)]]]
A9['a_chain']=[far(sp(p,.6,1.3),2200,.9) for p in CHN]
A9['a_groan']=[far(sp(p,.32,1.8),900,.9) for p in SQK[:2]]
A9['a_ice']=[far(sp(BONE[q],1.5+.2*q,.6)+0,5200,1.0) for q in range(3)]
A9['a_beast']=[far(sp(p,.6,2),700,1.2) for p in G(RP+'creature_roar_*.ogg')[:3]]
A9['a_rocks']=[far(sp(p,.8,1.6),1800,.9) for p in G(LV+'75-cc0-breaking-falling-hit-sfx/bfh1_rock_falling_*.ogg')[:3]]
A9['a_gong']=[far(sp(G(P1+'varMetal/Gong/gong_hit_mp.wav')[0],.6,3.6),700,.8)]
A9['a_bell']=[far(sp(G(E9(I_+'Tubular Bells 1')+'/*.wav')[2+q*3],.75,3.4),1600,.9) for q in range(2)]
A9['a_voices']=[far(real.mixn([real.choir(m,2.4,.5,'u',.5) for m in c]),900,1.0) for c in ((50,57),(48,55,60),(45,52))]
A9['a_wheel']=[far(sp(G(E9(I_+'Ratchet')+'/*Slow*')[0],.45,2.2),1200,.7)]
A9['a_glassy']=[far(sp(p,.5,3),4000,.7) for p in G(E9(I_+'Mark Trees')+'/Legacy/*slow*')[:2]]
# ---- and things that never stop
LP={}
def loop(x,d,g=1,f=1.2):# d seconds that run into themselves
    n=int(d*SR);k=int(f*SR)
    while len(x)<n+k+int(.3*SR):x=np.r_[x[:-k],x[-k:]*np.sqrt(np.linspace(1,0,k))+x[:k]*np.sqrt(np.linspace(0,1,k)),x[k:]] if len(x)>2*k else np.tile(x,3)
    y=x[:n].copy();w=np.linspace(0,1,k);y[:k]=y[:k]*np.sqrt(w)+x[n:n+k]*np.sqrt(1-w);y=y/np.sqrt((y**2).mean())*.11*g;return np.tanh(y*2)/2
FD=E9(LV+'bb - Fans and Drones (Jul 2021)')+'/'
L9=lambda p,r=1,a=2,d=24:np.interp(np.arange(int(d*SR/1))*r+a*SR,np.arange(len(rd(p))),rd(p)) if len(rd(p))>(d*r+a)*SR else sp(p,r)
LP['l_furnace']=loop(lp(L9(G(FD+'Furnace*')[0],.6),900)+bp(L9(G(FD+'Large*')[0],.5),40,200)*1.5,14)
LP['l_works']=loop(rv(lp(L9(G(LV+'100-cc0-sfx-2/*construction*')[0],.8,0,14),2600),1,.5)[:int(14*SR)],13)
LP['l_pump']=loop(lp(np.tile(sp(G(LV+'30-cc0-sfx-loops/machine_11*')[0],.7),3),1400),12,1,.6)
LP['l_cold']=loop(bp(L9(G(FD+'Air Vent*')[0],.45),90,700)+.35*hp(L9(G(FD+'Outside*')[0],.7),1500),14)
LP['l_hall']=loop(lp(L9(G(FD+'Bathroom*')[0],.38),420),13)
LP['l_stream']=loop(np.tile(sp(G(LV+'100-cc0-sfx-2/*loop_water_02*')[0],.9),3),12)
LP['l_boil']=loop(lp(np.tile(sp(G(LV+'30-cc0-sfx-loops/water_boiling*')[0],.7),4),2400),12)
# the hum. it comes from his side of the wall
def hum9():
    d=17;y=np.zeros(int(d*SR))
    for m,g,p in ((36,1,0),(43,.6,1.3),(48,.7,2.1),(55,.4,.7),(60,.3,3)):
        x=np.r_[real.organ(m,d,.6)[:int(d*SR)]];x=np.pad(x,(0,max(0,len(y)-len(x))))[:len(y)];y+=x*g*(1+.35*np.sin(2*np.pi*np.arange(len(y))/SR*(2/14)+p))
    for m in (48,55,60):
        x=real.choir(m,d,.6,'u',.8);x=np.pad(x,(0,max(0,len(y)-len(x))))[:len(y)];y+=.7*x
    return rv(lp(y,1800),1.4,.5)
LP['l_hum']=loop(hum9(),14,1.2)
# a heart, the size of a street
def hb():
    y=np.zeros(int(14*SR));
    for i in range(7):
        for at,g in ((0,1),(.34,.62)):put(y,i*2+at,lp(sp(BD[1],.42 if at==0 else .5,1.3),150),g)
    return y
z=hb();z=z/np.abs(z).max()*.62;LP['l_heart']=z
out={}
for k,L in S.items():
    out[k]=[]
    for i,y in enumerate(L):
        y=y/np.abs(y).max()*.82;m=int(.004*SR);y[-m*8:]*=np.linspace(1,0,m*8);wavfile.write('s.wav',SR,(y*32000).astype(np.int16));subprocess.run(['ffmpeg','-v','error','-y','-i','s.wav','-ac','1','-b:a','64k' if k[:2]!='a_' else '48k','-map_metadata','-1','s.mp3'],check=True);out[k].append(base64.b64encode(open('s.mp3','rb').read()).decode())
    print(k,len(L),sum(map(len,out[k]))//1000,'KB')
lo={}
for k,y in LP.items():# .2 of the end before it and .3 of the start after it, so the join is never at an edge
    n=len(y);z=np.r_[y[-int(.2*SR):],y,y[:int(.4*SR)]];wavfile.write('s.wav',SR,(np.clip(z,-.99,.99)*32000).astype(np.int16));subprocess.run(['ffmpeg','-v','error','-y','-i','s.wav','-ac','1','-b:a','48k','-map_metadata','-1','s.mp3'],check=True);lo[k]=[base64.b64encode(open('s.mp3','rb').read()).decode(),round(n/SR,4)]
print('loops',{k:len(v[0])//1000 for k,v in lo.items()},'all sounds',sum(len(b) for v in out.values() for b in v)//1000,'KB')
LEN={'k_over':96.0,'k_range':40*4*60/132,'k_mask':48*4*60/148,'k_mask2':48*4*60/148,'k_giant':28*4*60/76,'k_mini':48*4*60/152,
 'k_a_crown':28*4*60/66,'k_a_mine':24*4*60/60,'k_a_works':40*4*60/92,'k_a_high':24*4*60/56,'k_a_snow':24*4*60/54,'k_a_wood':48*3*60/84,'k_a_under':32*4*60/72,
 'k_first0':16*4*60/58,'k_first':48*4*60/148,'k_first1':48*4*60/148,'k_first2':48*4*60/148}
mu={k:[base64.b64encode(open(k+'.mp3','rb').read()).decode(),round(v,5)] for k,v in LEN.items()}
w=open(os.environ.get('SCARS_OUT','../part5_scars_songs.js'),'w');w.write('// songs and sounds written for Scars. made by tools/scars_audio. don’t read this file, it’s all sound\nif(typeof P5MUS_DATA!=="undefined")Object.assign(P5MUS_DATA,'+json.dumps(mu)+');\nif(typeof P5SND_DATA!=="undefined"&&P5SND_DATA.s)Object.assign(P5SND_DATA.s,'+json.dumps(out)+');\nif(typeof P5SND_DATA!=="undefined"&&P5SND_DATA.l)Object.assign(P5SND_DATA.l,'+json.dumps(lo)+');\n');w.close()
