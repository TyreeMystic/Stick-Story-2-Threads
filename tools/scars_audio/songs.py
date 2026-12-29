from syn import *
import sys
def play(t,ins,notes,off=0,g=1,pan=0,w=.5,tr=0,**k):
    for b,d,m,*v in notes:t.at(off+b,ins(m+tr,d*t.b*.96,v[0] if v else .85,**k),pan,g,w)
def seq(s,start=0,st=1):# "D4:1 F4:.5 -:1"
    N={'C':0,'D':2,'E':4,'F':5,'G':7,'A':9,'B':11};o=[];b=start
    for x in s.split():
        n,d=x.split(':');d=float(d)*st
        if n!='-':
            m=N[n[0]]+12*(int(n[-1])+1)+(1 if '#' in n else -1 if 'b' in n[1:] else 0);o.append((b,d,m))
        b+=d
    return o
def over():# the pit. a work song with nobody singing the good bits
    t=Trk(100,40,4,1.5,.22);C=[38,38,34,33,38,43,39,33]  # D D Bb A D G Eb A
    Q={38:(50,53,57),34:(50,53,58),33:(49,52,57),43:(50,55,58),39:(51,55,58)}
    th=seq('D4:1.5 F4:.5 E4:.5 D4:.5 C#4:1 D4:1 A4:2 G#4:1 A4:1.5 Bb4:.5 A4:.5 G4:.5 F4:1 E4:3 -:1')+seq('D4:1.5 F4:.5 A4:.5 D5:.5 C5:1 Bb4:1.5 A4:.5 G4:2 G4:.5 A4:.5 Bb4:1 Eb5:1.5 D5:.5 C#5:3 -:1',16)
    for bar in range(40):
        b=bar*4;r=C[(bar)%8];q=Q[r];sec=bar//8
        for i in range(4):
            t.at(b+i,bass(r-(0 if i%2==0 else 5 if r>36 else -7),.55*t.b,.95 if i%2==0 else .7),0,.95,.15)
            if i%2:t.at(b+i,clank(.75 if i==1 else .95,470 if i==1 else 560),.25,.9,.7)
            t.at(b+i+.5,rim(.35),-.4,.7,.4)
        t.at(b,taiko(1,58),0,1.05,.4);t.at(b+2,taiko(.75,66),0,.95,.4)
        if bar%4==3:
            for i in range(4):t.at(b+3+i*.25,taiko(.4+.15*i,80+i*6),.3-.2*i,.8,.4)
        # the clock
        for i in range(16):
            if sec==0 and bar<4 and i%2:continue
            m=q[[0,1,2,1][i%4]]+12+(12 if i%8==7 else 0);t.at(b+i*.25,pluck(m,.2*t.b,.42 if i%4 else .6,.9,.99,0),-.55 if i%2 else -.35,.62,.35)
        if sec>=1:
            for m in q:t.at(b,strg(m,3.9*t.b,.42,1700),.45,.55,.6)
        if sec in(1,2,4):
            pass
        if sec>=2:
            for h in (0,2):
                for m,p in ((r+12,-.2),(r+19,.2)):t.at(b+h,choir(m,.7*t.b,.95,'o',.03),p,.95,.7)
    for s in (1,2,4):play(t,brass,th,s*32,.8 if s==1 else .95,-.1,.45)
    for s in (2,4):play(t,brass,[(b,d,m+(-12)) for b,d,m in th],s*32,.6,.3,.4)
    play(t,brass,[(b,d,m+(3 if m in(62,69,57) else 4)) for b,d,m in th if d>=1],4*32,.45,.35,.5)
    # the middle: everybody stops but the wheel
    for i,(m,d) in enumerate(((74,6),(73,2),(70,6),(69,2),(74,6),(77,2),(75,6),(73,2))):t.at(96+sum(x for _,x in ((74,6),(73,2),(70,6),(69,2),(74,6),(77,2),(75,6),(73,2))[:i]),strg(m,d*t.b,.8,3200,.3),-.2,.75,.8);
    for s in (0,1,2,3,4):t.at(s*32,crash(.7),.2,.7,.5);t.at(s*32+31,ratch(.5,7,.06),-.6,.8,.6)
    return t
def rang():# a firing squad, walking
    t=Trk(132,40,4,1.1,.18);C=[43,43,39,38,43,48,45,38];Q={43:(55,58,62),39:(55,58,63),38:(54,57,62),48:(55,60,63),45:(57,60,63)}
    th=seq('G5:1 Bb5:.5 A5:.5 G5:1 D5:1 G5:.5 A5:.5 Bb5:.5 C6:.5 D6:2 Eb6:1 D6:.5 C6:.5 Bb5:1 G5:1 F#5:1 A5:1 D5:2')+seq('G5:1 Bb5:.5 A5:.5 G5:1 D6:1 C6:.5 D6:.5 Eb6:.5 F6:.5 G6:2 Eb6:.5 D6:.5 C6:.5 A5:.5 C6:1 Bb5:1 A5:.5 F#5:.5 D5:.5 F#5:.5 G5:2',16)
    for bar in range(40):
        b=bar*4;sec=bar//8;r=C[bar%8];q=Q[r];quiet=sec==0 or sec==3 and bar%8<4
        acc=[1,.25,.3,.25,.8,.25,.55,.3,1,.25,.3,.5,.8,.4,.6,.5]
        for i in range(16):
            if quiet and i%2:continue
            t.at(b+i*.25,snare(acc[i]*(.45 if quiet else .7),.13,230),.12,.75,.25)
        if bar%4==3 and not quiet:
            for i in range(8):t.at(b+3+i*.125,snare(.3+.08*i,.1,240),.12,.75,.3)
        for i in range(4):
            t.at(b+i,(bass if not quiet else pluck)(r if i%2==0 else r-5,.5*t.b,.9),0,.95,.12)
            if i%2 and not quiet or sec==2:
                for m in q:t.at(b+i+(.5 if sec==2 and i%2==0 else 0),brass(m,.2*t.b,.6,.015),.4,.42,.4)
        if not quiet:
            t.at(b,kick(1),0,1,.1);t.at(b+2,kick(.85),0,.95,.1)
            if sec==4:t.at(b+1,kick(.7),0,.8,.1);t.at(b+3,kick(.7),0,.8,.1)
        # low strings digging in, and voices once it's got going
        for i in range(8):t.at(b+i*.5,strg(r if r>=36 else r+12,.3*t.b,.9 if i%4==0 else .55,2200,.01),-.2,.6,.2)
        if not quiet:
            t.at(b,taiko(1,50),0,.95,.45);t.at(b+2.5,taiko(.6,58),.1,.8,.45)
            for m in (r,r+7):t.at(b,choir(m+12 if m<45 else m,3.7*t.b,.85,'o',.08),.1 if m%2 else -.1,.7,.7)
        if sec in(2,4):
            for i in range(8):t.at(b+i*.5,strg(q[i%3]+12,.24*t.b,.6,3600,.01),-.35,.6,.35)
    for s in (0,1,3,4):
        play(t,strg,[(b,d,m-12) for b,d,m in th],s*32,.95 if s in(1,4) else .75,-.15,.6,cut=3800,a=.05)
        if s in(0,3):play(t,brass,[(b,d,m-24) for b,d,m in th],s*32,.6,.2,.6)
    for s in (1,2,4):play(t,brass,[(b,d,m-12) for b,d,m in th],s*32,.85,.05,.4)
    play(t,brass,[(b,d,m-24) for b,d,m in th],4*32,.55,.3,.4);play(t,lead,[(b,d,m-12) for b,d,m in th],4*32,.32,-.3,.4)
    for s in range(5):t.at(s*32,crash(.8 if s else .3),.2,.7,.4);t.at(s*32+28,ratch(.8,22,.075),.5,.75,.4)
    return t
def mask(hot):# strings, drums, and an organ that's missing its church
    t=Trk(148,48,4,2.0 if not hot else 1.3,.26 if not hot else .17);C=[40,40,41,40,40,45,41,40];Q={40:(52,59,64),41:(53,60,65),45:(52,57,64)}
    rif={40:'E4 E4 F4 E4 B3 E4 G#4 F4 E4 E4 F4 E4 D4 C4 B3 D4',41:'F4 F4 G#4 F4 C4 F4 A4 G#4 F4 F4 E4 F4 C4 B3 C4 E4',45:'A3 C4 E4 C4 A3 C4 F4 E4 A3 C4 E4 A4 G#4 F4 E4 D4'}
    R={k:[seq(x+':1')[0][2] for x in v.split()] for k,v in rif.items()}
    th=seq('E5:3 F5:.5 E5:.5 D5:1 C5:1 B4:2 -:1 C5:1 D5:.5 F5:.5 E5:1 B4:4')+seq('E5:3 G#5:.5 A5:.5 B5:2 A5:1 G#5:1 F5:1.5 E5:.5 D5:1 C5:1 B4:4',16)
    for bar in range(48):
        b=bar*4;sec=bar//8;r=C[bar%8];q=Q[r]
        thin=not hot and sec in(0,) or sec==3
        for i in range(16):
            if thin and bar%8<4 and i%4 in(1,3) and not hot:continue
            m=R[r][i];t.at(b+i*.25,shami(m,.2*t.b,.95 if i%4==0 else .6),-.35 if not hot else -.5,.72 if not hot else .55,.4)
        pat=((0,1),(1.5,.6),(2,.8),(3,.55),(3.5,.75)) if bar%2 else ((0,1),(.75,.5),(1.5,.7),(2.5,.8),(3.5,.6))
        for i,v in pat:t.at(b+i,taiko(v*(.7 if thin else 1),60 if i in(0,2) else 78),(.2 if i%1 else 0),1.0,.5)
        if bar%4==3:
            for i in range(6):t.at(b+2.5+i*.25,taiko(.35+.1*i,92+i*5),-.4+.16*i,.75,.5)
        if not hot:
            for m in q:t.at(b,organ(m,3.95*t.b,.5 if sec else .3),.25,.62,.9)
            for i in (1,3):t.at(b+i,rim(.5),.5,.7,.6)
        else:
            for i in range(8):
                mu=i not in(0,3,6);t.at(b+i*.5,gtr(r,.42*t.b if not mu else .22*t.b,.95,mu),-.55,.6,.12);t.at(b+i*.5,gtr(r,.42*t.b if not mu else .22*t.b,.95,mu),.55,.6,.12)
            for i in range(8 if sec%2 else 4):t.at(b+i*(.5 if sec%2 else 1),kick(.95),0,.95,.06)
            for i in (1,3):t.at(b+i,snare(1),.05,1.0,.35)
            for i in range(8):t.at(b+i*.5,hat(.8 if i%2 else .5),.35,.7,.1)
            t.at(b,bass(r-12+12,3.9*t.b,.9,2.4),0,.7,.05)
            for m in q:t.at(b,organ(m+12,3.95*t.b,.6),.1,.6,.6)
            if sec in(1,2,4,5):
                for m in (q[0]+12,q[2]+0):t.at(b,choir(m,3.8*t.b,.8,'a'),-.1,.6,.7)
    if not hot:
        for s in (1,2,4,5):play(t,flute,th,s*32,.95,.1,.9)
        for s in (2,5):play(t,strg,[(b,d,m-12) for b,d,m in th],s*32,.7,-.25,.7)
        for i,m in enumerate((64,65,64,59)):t.at(96+i*8,bell(m-12,7*t.b,.9,1),0,.8,1)
    else:
        for s in (1,2,4,5):play(t,lead,th,s*32,.75,.12,.45);play(t,shami,[(b,min(d,1),m) for b,d,m in th],s*32,.6,-.12,.4)
        for s in (2,5):play(t,lead,[(b,d,m-5 if m in(76,83) else m-4) for b,d,m in th],s*32,.45,-.3,.4)
        for i,m in enumerate((64,65,64,59)):t.at(96+i*8,bell(m-12,7*t.b,1,1),0,.95,1)
    for s in range(6):t.at(s*32,crash(.9 if hot else .5),.2,.8,.5)
    return t
def giant():# it's not angry. it's very big, and it hurts
    t=Trk(76,28,4,3.2,.34);C=[36,36,32,32,41,41,43,43];Q={36:(48,55,60,63),32:(48,56,60,63),41:(48,53,56,60),43:(50,55,59,62)}
    th=seq('G4:3 Eb4:1 F4:1 Eb4:1 C4:2 C5:3 Bb4:1 Ab4:1 G4:1 Eb4:2 F4:3 G4:1 Ab4:2 C5:2 B4:4 G4:4')
    for bar in range(28):
        b=bar*4;sec=bar//8;r=C[bar%8];q=Q[r]
        t.at(b,taiko(1,44,1.6),0,1.35,.6);t.at(b+2.5,taiko(.6,50,1.4),0,1.1,.6)
        if bar>=8:
            t.at(b+1.5,taiko(.45,58),.3,.9,.6);t.at(b+3.5,taiko(.6,54),-.3,.95,.6)
        for m,p in ((r,0),(r+7,-.3),(r+12,.3)):t.at(b,choir(m+12 if m<36 else m,3.9*t.b,.75,'u' if sec==0 else 'o',.4),p,.85,.8)
        for i,m in enumerate(q):t.at(b,strg(m,3.95*t.b,.4,1300 if sec==0 else 2200,.5),-.5+i*.33,.55,.7)
        if 8<=bar<16 or bar>=20:
            for i in range(8):t.at(b+i*.5,strg(q[[0,2,1,2,3,2,1,2][i]]-(12 if bar>=20 else 0),.42*t.b,.75,2600,.02),-.45,.62,.5)
        if bar>=20:
            for i in range(16):t.at(b+i*.25,strg(q[i%4]+12,.2*t.b,.45,4200,.01),.5,.4,.5)
            for m in (r,r+12):t.at(b,brass(m,1.7*t.b,.95,.12),.1,.9,.6);
            t.at(b+2,brass(r+7,1.7*t.b,.8,.12),.1,.7,.6)
        for i in range(3):t.at(b+[.5,1.75,3.25][i],bell(q[(bar+i)%4]+36,.4,.35),[-.6,.5,.1][i],.55,1)
    play(t,strg,th,0,.0,0,.7);play(t,strg,[(b,d,m-12) for b,d,m in th],32,1.0,.15,.8,cut=2400,a=.16);play(t,flute,th,32,.4,-.2,1)
    play(t,strg,[(b,d,m) for b,d,m in th if b<16],64,.85,.1,.9,cut=3000,a=.2);play(t,bell,[(b,d,m+12) for b,d,m in th if b<16],64,.4,-.3,1)
    play(t,brass,[(b,d,m-12) for b,d,m in th],80,.95,0,.6,a=.09);play(t,choir,[(b,d,m) for b,d,m in th],80,.9,.1,.8);play(t,strg,[(b,d,m+12) for b,d,m in th],80,.6,-.1,.7)
    for b in (32,80):t.at(b,crash(.9,3),.1,.8,.8)
    for i in range(8):t.at(76+i*.5,taiko(.3+.09*i,52+i*3),0,1,.6)
    return t
def mini():# it's small, it's quick, and it means it
    t=Trk(152,48,4,1.5,.22)
    C=[38,38,34,36,38,41,43,33]  # Dm Dm Bb C  Dm F Gm A
    Q={38:(50,53,57),34:(46,50,53),36:(48,52,55),41:(48,53,57),43:(46,50,55),33:(49,52,57)}
    th=seq('D5:1.5 E5:.5 F5:2 A5:1.5 G5:.5 F5:1 E5:1 D5:1.5 C5:.5 Bb4:2 C5:1.5 D5:.5 E5:1 G5:1')+seq('F5:1.5 E5:.5 D5:2 A5:1.5 Bb5:.5 C6:1 A5:1 Bb5:1.5 A5:.5 G5:1 D5:1 C#5:1.5 E5:.5 A5:2',16)
    low=seq('D3:3 F3:1 E3:2 D3:2 Bb2:3 D3:1 C3:4 D3:3 F3:1 A3:2 F3:2 G3:3 Bb3:1 A3:4')
    for bar in range(48):
        b=bar*4;sec=bar//8;r=C[bar%8];q=Q[r];full=sec in(1,2,4,5);hush=sec==3
        # the strings never stop running
        pat=(0,0,2,0,1,0,2,1,0,0,2,0,1,2,1,2)
        for i in range(16):
            if hush and bar%8<4 and i%2:continue
            m=q[pat[i]]+12;t.at(b+i*.25,strg(m,.2*t.b,(.95 if i%4==0 else .55)*(.7 if hush else 1),4200,.01),-.4,.62,.3)
            if sec>=4 or sec==2:t.at(b+i*.25,strg(q[pat[(i+3)%16]],.2*t.b,.7 if i%4==0 else .42,3200,.01),.42,.5,.3)
        for i in range(8):t.at(b+i*.5,strg(r if r>=36 else r+12,.4*t.b,.95 if i in(0,3,6) else .6,2400,.01),0,.72,.15)
        t.at(b,bass(r,3.6*t.b if hush else 1.4*t.b,.9),0,.75,.12)
        if not hush:t.at(b+1.5,bass(r,.8*t.b,.8),0,.65,.12);t.at(b+3,bass(r,.8*t.b,.85),0,.65,.12)
        # drums: three, three, two
        hits=((0,1),(.75,.5),(1.5,.85),(2.25,.45),(3,.9),(3.5,.55)) if full else ((0,.9),(1.5,.6),(3,.7)) if not hush else ((0,.8),)
        for i,v in hits:t.at(b+i,taiko(v,58 if i in(0,1.5,3) else 80),(.25 if i%1 else 0),1.0,.45)
        if full:
            for i in (1,3):t.at(b+i,snare(.8,.2,185),.05,.7,.4)
            for i in range(8):t.at(b+i*.5,hat(.55 if i%2 else .3),.4,.5,.15)
        if bar%8==7 or bar%8==3 and full:
            for i in range(8):t.at(b+2+i*.25,taiko(.35+.08*i,86+i*4),-.4+.11*i,.8,.45)
        # everybody who isn't running
        if full:
            for m in (r+12 if r<41 else r,r+19 if r<41 else r+7):t.at(b,choir(m,3.7*t.b,.9,'o',.06),-.1 if m%2 else .1,.72,.7)
            for i in (0,1.5,3):
                for m in q:t.at(b+i,brass(m,.3*t.b if i else .5*t.b,.85 if i==0 else .65,.015),.35,.4,.4)
        if sec in(2,5):t.at(b,choir(q[2]+12,3.7*t.b,.8,'a',.08),.2,.55,.8);t.at(b,choir(q[0]+24,3.7*t.b,.7,'a',.08),-.2,.45,.8)
        if hush:
            for m in q:t.at(b,strg(m,3.9*t.b,.5,1700,.4),.3,.5,.7)
            if bar%2==0:t.at(b,bell(r+24,6*t.b,.75,1),0,.6,1)
    play(t,brass,low,0,.75,.1,.5);play(t,strg,[(b,d,m+12) for b,d,m in low],0,.6,-.2,.5)
    for s in (1,2,4,5):
        play(t,strg,th,s*32,1.0,-.12,.5,cut=5200,a=.05);play(t,strg,[(b,d,m-12) for b,d,m in th],s*32,.7,.2,.5,cut=3600,a=.05)
        if s in(2,5):play(t,brass,[(b,d,m-12) for b,d,m in th],s*32,.9,.05,.5)
    play(t,lead,[(b,d,m) for b,d,m in th],3*32,.7,0,.8)
    for s in (1,2,4,5):t.at(s*32,crash(.95),.2,.75,.5)
    t.at(3*32,crash(.5),-.2,.6,.7)
    return t
if __name__=='__main__':
    from scipy.io import wavfile;import subprocess
    J={'k_over':(over,{}),'k_range':(rang,{}),'k_mask':(mask,{'hot':0}),'k_mask2':(mask,{'hot':1}),'k_giant':(giant,{}),'k_mini':(mini,{})}
    import real;globals().update(real.ALL)# played by people. take this line out and it's the machine again
    for k in sys.argv[1:] or J:
        real.SONG=k[2:]
        f,a=J[k];t=f(**a);x=t.out(air={'k_over':1.0,'k_mask':.9,'k_mask2':1.1,'k_giant':1.0,'k_range':.25,'k_mini':.8}[k]);n=len(x);y=np.concatenate([x[-int(.3*SR):],x,x[:int(.6*SR)]]);wavfile.write(k+'.wav',SR,(y*32000).astype(np.int16));subprocess.run(['ffmpeg','-v','error','-y','-i',k+'.wav','-b:a','96k','-map_metadata','-1',k+'.mp3'],check=True)
        sp=np.abs(np.fft.rfft(x[:,0]))**2;fr=np.fft.rfftfreq(n,1/SR);tot=sp.sum();bands=[round(100*sp[(fr>=a)&(fr<b)].sum()/tot) for a,b in ((0,120),(120,500),(500,2000),(2000,6000),(6000,20000))]
        print(k,'len',round(t.len,3),'peak',round(float(np.abs(x).max()),2),'rms',round(float(np.sqrt((x**2).mean())),3),'bands%',bands,'sections',[round(float(np.sqrt((x[i*n//8:(i+1)*n//8]**2).mean())),2) for i in range(8)],flush=True)
