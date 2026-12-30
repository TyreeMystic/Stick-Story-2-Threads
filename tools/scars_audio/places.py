# five more, for the places nobody goes. one each
import areas
from areas import *
globals().update({k:v for k,v in areas.__dict__.items() if not k.startswith('__')})
def orph():# G minor, in three. a music box somebody won't let stop
    t=Trk(84,40,3,3.2,.36);P=[(43,(55,58,62)),(43,(55,58,62)),(39,(55,58,63)),(38,(54,57,62)),(43,(55,58,62)),(36,(55,60,63)),(38,(54,57,60)),(43,(55,58,62))]
    m1=seq('D6:2 Bb5:1 A5:1 G5:2 C6:2 Bb5:1 A5:3 D6:1 Eb6:1 D6:1 C6:2 G5:1 A5:2 F#5:1 G5:3');m2=seq('G4:2 A4:1 Bb4:3 Eb5:2 D5:1 C5:3 Bb4:2 D5:1 C5:1 Bb4:1 A4:1 F#4:3 G4:3')
    for bar in range(40):
        b=bar*3;s=bar//8;r,q=P[bar%8]
        # the box: an octave up, plucked, a bit out with itself
        for i in range(3):t.at(b+i,harp(q[i]+24,2.2*t.b,.42),-.35+.3*i,.55,.85)
        if bar%2==0:t.at(b+.5,harp(q[2]+36,1.4*t.b,.22),.5,.4,.95)
        if s>=1:
            t.at(b,pluck(r if r>=38 else r+12,2.6*t.b,.55),0,.75,.5)
            for i in (1,2):t.at(b+i,strg(q[1],.5*t.b,.35,1700,.02),.25,.45,.6)
        if s in(2,4):pad(t,b,[m+12 for m in q],2.95,.4,2000,.42)
        if s>=3:
            for m in q[:2]:t.at(b,choir(m+12,2.9*t.b,.66,'u',.35),-.2 if m==q[0] else .2,.6,.95)
        if bar%8==0:t.at(b,bell(67,5*t.b,.42,1),.1,.4,1)
        if s==4 and bar%2==0:t.at(b,taiko(.55,42),0,.8,.8)
    play(t,harp,m1,0,.6,.1,.9);play(t,harp,m1,24,.6,.1,.9);play(t,vln,m2,48,.62,-.1,.95);play(t,flute,[(b,d,m-12) for b,d,m in m1],72,.7,.15,.9);play(t,harp,m1,72,.5,-.1,.9);play(t,strg,m2,96,.8,-.1,.8,cut=2600,a=.12);play(t,vln,[(b,d,m) for b,d,m in m1],96,.4,.2,1);return t
def drown():# C sharp minor. it's very quiet, and then it isn't very far away
    t=Trk(50,24,4,5,.46);P=[(37,(49,52,56)),(33,(45,52,56)),(40,(47,52,56)),(35,(47,51,54)),(37,(49,52,56)),(42,(49,54,57)),(33,(45,49,52)),(44,(48,51,56))]
    m1=seq('G#4:3 E4:1 C#4:4 B4:3 G#4:1 F#4:4 E5:3 C#5:1 A4:4 G#4:2 C#5:2 C5:4');m2=seq('C#5:4 E5:2 D#5:2 B4:4 F#5:3 E5:1 C#5:4 A4:3 B4:1 C#5:4 D#5:4')
    for bar in range(24):
        b=bar*4;s=bar//8;r,q=P[bar%8]
        t.at(b,strg(r,3.95*t.b,.55,600,.6),0,.7,.6);arp(t,b,[m+12 for m in q],(0,2,1,3,2,4,3,5),.5,harp,.36,.5,-.35,4)
        for m in q:t.at(b,choir(m,3.9*t.b,.5 if s==0 else .7,'u',.6),-.25+.25*(m%3),.6,1)
        if s>=1:pad(t,b,[m+12 for m in q],3.95,.34,1500,.42,.9)
        if bar%2==0:t.at(b,bell(r+24,7*t.b,.36,1),.3,.4,1)
        if bar%4==3:t.at(b+2,strg(28,2.4*t.b,.8,500,.7),0,.8,.7);t.at(b+2.2,taiko(.5,36),0,.9,.95)
        if s==2:t.at(b,taiko(.6,40),0,.9,.9)
    play(t,flute,m1,0,.62,.1,1);play(t,vln,m1,32,.55,-.1,1);play(t,hrn,[(b,d,m-12) for b,d,m in m1],32,.4,.25,1);play(t,vln,m2,64,.65,.1,1);play(t,strg,[(b,d,m-12) for b,d,m in m2],64,.7,-.15,.9,cut=2000,a=.3);return t
def ribs():# D minor, down low. two hearts, and only one of them's stopped
    t=Trk(58,24,4,4.2,.4);P=[(38,(50,53,57)),(38,(50,53,56)),(34,(46,53,58)),(33,(45,49,52)),(38,(50,53,57)),(43,(50,55,58)),(39,(51,55,58)),(33,(45,49,55))]
    m1=seq('D3:3 F3:1 E3:2 D3:2 Bb3:3 A3:1 C#3:4 D3:2 A3:2 G3:3 Bb3:1 Eb4:2 D4:2 C#4:4');m2=seq('A4:3 D5:1 C#5:2 A4:2 F5:3 D5:1 E5:4 A5:3 F5:1 D5:2 Bb4:2 G4:2 Bb4:2 A4:4')
    for bar in range(24):
        b=bar*4;s=bar//8;r,q=P[bar%8]
        for i,v in ((0,.95),(.42,.6),(2,.85),(2.42,.5)):t.at(b+i,taiko(v,38),0,1,.45)
        t.at(b,strg(r if r>=36 else r+0,3.9*t.b,.75,700,.4),0,.75,.45)
        for m in (r+12,r+19):t.at(b,choir(m,3.85*t.b,.8,'o',.3),-.2 if m==r+12 else .2,.66,.95)
        if s>=1:
            for m in q:t.at(b,trem(m+12,3.8*t.b,.42),(m%3-1)*.35,.42,.8)
        if bar%4==0:t.at(b,bell(r+12,8*t.b,.5,1),0,.5,1)
        if s==2:t.at(b,brass(r+12,3.6*t.b,.5,.2),.2,.4,.7)
    play(t,bsn,m1,0,.7,.1,.8);play(t,strg,m1,32,.95,-.1,.7,cut=1800,a=.15);play(t,brass,m1,64,.7,.15,.7,a=.12);play(t,strg,m2,64,.85,-.1,.8,cut=3000,a=.18);play(t,vln,m2,32,.35,.25,1);t.at(64,crash(.5,3),.2,.5,.9);return t
def war():# B flat minor. a march for people who've forgotten what it's for
    t=Trk(76,32,4,2.6,.3);P=[(34,(46,49,53)),(34,(46,49,53)),(42,(49,54,58)),(41,(48,53,57)),(34,(46,49,53)),(39,(51,54,58)),(42,(49,54,58)),(41,(48,51,57))]
    m1=seq('F4:2 Bb4:1 C5:1 Db5:3 Bb4:1 Gb4:2 Bb4:2 A4:4 Db5:2 C5:1 Bb4:1 Eb5:3 Db5:1 Bb4:2 Gb4:2 F4:4');m2=seq('Bb4:3 Db5:1 F5:4 Gb5:3 F5:1 C5:4 F5:3 Db5:1 Eb5:2 Gb5:2 Db5:3 Bb4:1 A4:4')
    for bar in range(32):
        b=bar*4;s=bar//8;r,q=P[bar%8];lo=r if r>=36 else r+12
        for i,v in ((0,.5),(1,.26),(1.5,.2),(2,.42),(3,.26),(3.25,.18),(3.5,.24),(3.75,.2)):t.at(b+i,snare(v*(.6 if s in(0,2) else 1)),.12,.42,.6)
        t.at(b,taiko(.7,44),0,.9,.5);t.at(b+2,taiko(.5,48),0,.85,.5)
        for i in (0,2):t.at(b+i,strg(lo,.8*t.b,.8,1500,.02),-.2,.66,.35)
        for i in (1,3):
            for m in q:t.at(b+i,strg(m,.35*t.b,.45,2200,.01),.25,.4,.4)
        if s>=1:pad(t,b,q,3.9,.42,1700,.4,.3)
        if s==3:
            for m in (r+12,r+19):t.at(b,choir(m+12,3.85*t.b,.85,'o',.2),.1,.62,.9)
        if s==2:arp(t,b,[m+12 for m in q],(0,1,2,1,0,1,2,1),.5,harp,.35,.4,-.4,2)
    play(t,hrn,m1,0,.6,.1,.9);play(t,brass,m1,32,.72,.1,.6,a=.06);play(t,flute,[(b,d,m+12) for b,d,m in m1],32,.35,-.2,.8);play(t,vln,m2,64,.75,0,1);play(t,brass,m1,96,.8,.15,.6,a=.05);play(t,strg,m2,96,.95,-.15,.7,cut=3400,a=.08);t.at(96,crash(.6,3),.2,.5,.8);t.at(32,crash(.4,3),.2,.5,.8);return t
def home9():# A minor. it's nearly a nice tune
    t=Trk(62,24,4,3.8,.38);P=[(33,(45,52,57)),(41,(48,53,57)),(36,(48,52,55)),(43,(47,50,55)),(33,(45,52,57)),(38,(50,53,57)),(40,(47,52,56)),(33,(45,52,57))]
    m1=seq('E4:2 A4:1 B4:1 C5:3 A4:1 G4:2 E4:2 D4:4 E4:2 A4:1 C5:1 D5:3 C5:1 B4:2 G#4:2 A4:4')
    for bar in range(24):
        b=bar*4;s=bar//8;r,q=P[bar%8];t.at(b,pluck(r if r>=38 else r+12,3*t.b,.7),0,.75,.5);arp(t,b,q+(q[0]+12,),(0,1,2,3,2,1,2,1),.5,lambda m,d,v:pluck(m,d,v),.44,.5,-.25,2)
        if s>=1:pad(t,b,[m+12 for m in q],3.9,.34,1700,.42,.6)
        if s==2:
            t.at(b,taiko(.6,42),0,.9,.8)
            for m in (r+24,r+31):t.at(b,choir(m,3.8*t.b,.6,'u',.4),.1,.55,1)
        if bar%8==0:t.at(b,bell(57,7*t.b,.4,1),.2,.4,1)
    play(t,vln,m1,0,.6,.1,.95);play(t,hrn,[(b,d,m-12) for b,d,m in m1],32,.6,.2,.9);play(t,flute,[(b,d,m) for b,d,m in m1],32,.5,-.1,.9);play(t,strg,m1,64,.9,-.1,.8,cut=3000,a=.12);play(t,vln,[(b,d,m+12) for b,d,m in m1],64,.4,.2,1);return t
AR={'k_a_orph':(orph,40*3*60/84),'k_a_drown':(drown,24*4*60/50),'k_a_ribs':(ribs,24*4*60/58),'k_a_war':(war,32*4*60/76),'k_a_home9':(home9,24*4*60/62)}
if __name__=='__main__':
    from scipy.io import wavfile;import subprocess
    for k in sys.argv[1:] or AR:
        real.SONG=k[4:];f,l=AR[k];t=f();assert abs(t.len-l)<1e-6;x=t.out(drive=1.1,rms=.13,air=.35);n=len(x);y=np.concatenate([x[-int(.3*SR):],x,x[:int(.6*SR)]]);wavfile.write(k+'.wav',SR,(y*32000).astype(np.int16));subprocess.run(['ffmpeg','-v','error','-y','-i',k+'.wav','-b:a','56k','-map_metadata','-1',k+'.mp3'],check=True)
        print(k,round(t.len,2),'peak',round(float(np.abs(x).max()),2),'quarters',[round(float(np.sqrt((x[i*n//8:(i+1)*n//8]**2).mean())),3) for i in range(8)],flush=True)
