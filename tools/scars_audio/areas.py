# a song for each of the places. slow, played by people, and none of them are joking
from songs import *
import songs,real
globals().update(real.ALL);songs.__dict__.update(real.ALL)
ins=real.ins;VS,VC,S_=real.VS,real.VC,real.S_
harp=lambda m,d,v=1:ins('harp',S_+'Harp',0).note(m,max(d,.6),v,.5,0,False)*1.3
mar=lambda m,d,v=1:ins('mar',VS+'Percussion/Marimba').note(m,max(d,.4),v,.3,0,False)*1.4
bsn=lambda m,d,v=1:ins('bsn',VS+'Woodwinds/Bassoon/vib' if d>.6 else VS+'Woodwinds/Bassoon/stac').note(m,d,v,.14)*1.5
vln=lambda m,d,v=1:ins('svl',S_+'Solo Violin/Arco Vib',0).note(m,d,v,.22,.05)*1.5
trem=lambda m,d,v=1:(ins('cet',S_+'Cello Section/trem') if m<55 else ins('vat',S_+'Viola Section/trem') if m<64 else ins('vlt',S_+'Violin Section/Trem')).note(m,d,v,.3,.25)*1.3
stk=lambda m,d,v=1:ins('stk',VC+'Chordophones/Composite Chordophones/Strumstick/Finger').note(m,max(d,.5),v,.3,0,False)*1.2
hrn=lambda m,d,v=1:ins('hn',VS+'Brass/F Horn/sus').note(m,d,v,.25,.06)*1.5
def pad(t,b,L,d,v=.4,cut=1700,g=.5,a=.7):
    for i,m in enumerate(L):t.at(b,strg(m,d*t.b,v,cut,a),-.5+i*(1/max(1,len(L)-1)),g,.8)
def arp(t,b,L,pat,step,f,v=.5,g=.5,pan=-.3,ring=2.0):
    for i,k in enumerate(pat):
        if k is None:continue
        m=L[k%len(L)]+12*(k//len(L));t.at(b+i*step,f(m,ring*t.b*step,v*(1 if i%4==0 else .72)),pan+(.18 if i%2 else 0),g,.6)
def crown():# D dorian. wind, and the tops of clouds, and somewhere a wall used to be
    t=Trk(66,28,4,3.4,.34);P=[(38,(50,57,60,65)),(36,(48,55,60,64)),(43,(50,55,59,62)),(38,(50,57,62,65)),(34,(46,53,58,62)),(36,(48,55,60,64)),(41,(48,53,57,60)),(45,(52,57,60,64))]
    m1=seq('A4:3 C5:1 C5:2 G4:2 A4:1 B4:1 D5:2 A4:4 F5:3 D5:1 E5:2 C5:2 A4:1 C5:1 F5:2 E5:4');m2=seq('D5:2 F5:2 E5:3 G5:1 B4:2 D5:2 A5:4 Bb4:2 D5:2 C5:2 E5:2 C5:3 A4:1 E4:4')
    for bar in range(28):
        b=bar*4;s=bar//4;r,q=P[bar%8];pad(t,b,q[:3],3.95,.34 if bar<8 else .45,1500 if bar<8 else 2300,.5)
        t.at(b,strg(r,3.9*t.b,.45,900,.5),0,.6,.5)
        if bar>=2:arp(t,b,q,(0,2,1,3,2,4,3,1),.5,harp,.42,.5,-.35,3)
        if bar%4==0 and bar>=4:t.at(b,taiko(.45,44),0,.8,.8);t.at(b+2.5,taiko(.25,50),.2,.7,.8)
        if bar>=20:
            for m in (r+12,r+19):t.at(b,choir(m,3.8*t.b,.7,'u',.4),.1,.6,.9)
    play(t,flute,m1,16,.7,.15,.9);play(t,vln,m1,16,.35,-.2,.9);play(t,vln,m2,48,.75,-.1,.9);play(t,hrn,[(b,d,m-12) for b,d,m in m2 if d>=2],48,.5,.3,.9)
    play(t,strg,[(b,d,m-12) for b,d,m in m1],80,.7,0,.8,cut=2600,a=.2);play(t,vln,[(b,d,m) for b,d,m in m1],80,.6,.15,.9);t.at(80,crash(.4,3),.2,.5,.9);return t
def minea():# E minor. a hammer, a very long way down, and the men who've stopped listening to it
    t=Trk(60,24,4,3.6,.36);P=[(40,(47,52,55)),(40,(47,52,54)),(36,(48,52,55)),(35,(47,51,54)),(40,(47,52,55)),(43,(47,50,55)),(45,(48,52,57)),(35,(47,51,54))]
    m1=seq('E3:3 G3:1 F#3:2 E3:2 C4:3 B3:1 F#3:4 E3:2 G3:2 B3:3 D4:1 C4:2 A3:2 B3:4');m2=seq('B4:3 E5:1 D#5:0 E5:2 B4:2 G4:3 E4:1 F#4:4 B4:2 E5:2 D5:3 B4:1 C5:2 E5:2 D#5:4'.replace('D#5:0 ',''))
    for bar in range(24):
        b=bar*4;r,q=P[bar%8];t.at(b,strg(r,3.9*t.b,.6,800,.4),0,.75,.4)
        for i,v in ((0,.8),(1.5,.45),(3,.6)):t.at(b+i,pluck(r if r>=38 else r+12,1.2*t.b,v),.1,.9,.4)
        for i,f,v in ((1,430,.34),(3,470,.26)):t.at(b+i,clank(v*(1 if bar%2 else .75),f),.5 if i>1 else -.5,.5,1)
        if bar%2==0:t.at(b,taiko(.7,42),0,1,.7)
        if bar>=4:
            for m in q:t.at(b,choir(m,3.8*t.b,.62 if bar<16 else .8,'u' if bar<16 else 'o',.35),-.25+.25*(m%3),.62,.9)
        if bar>=8:pad(t,b,[m+12 for m in q],3.9,.36,1700,.42)
        if bar%8==7:t.at(b,ratch(.4,9,.09),-.6,.5,.8);t.at(b,bell(r+12,6*t.b,.5,1),0,.5,1)
    play(t,bsn,[(b,d,m) for b,d,m in m1],0,.55,.15,.7);play(t,strg,m1,32,.85,-.1,.7,cut=1900,a=.12);play(t,vln,m2,32,.6,.2,.9);play(t,brass,m1,64,.7,.1,.7,a=.1);play(t,strg,m2,64,.8,-.15,.8,cut=3000,a=.15);t.at(64,crash(.45,3),.2,.5,.9);return t
def worksa():# A minor. it runs all night and it doesn't need you
    t=Trk(92,40,4,1.9,.26);P=[(33,(45,52,57,60)),(33,(45,52,57,60)),(41,(48,53,57)),(40,(47,52,56)),(33,(45,52,57,60)),(36,(48,52,55)),(38,(50,53,57)),(40,(47,52,56))]
    m1=seq('A3:3 B3:1 C4:2 E4:2 F4:3 E4:1 G#3:4 A3:2 C4:2 G4:3 E4:1 F4:2 D4:2 E4:4');m2=seq('E5:2 C5:1 D5:1 E5:3 B4:1 C5:2 A4:2 B4:3 G#4:1 A4:2 E5:2 G5:2 E5:2 F5:1 E5:1 D5:2 B4:4')
    for bar in range(40):
        b=bar*4;s=bar//8;r,q=P[bar%8];full=s in(1,2,4)
        for i,v in enumerate((1,.4,.6,.4,.85,.4,.65,.5)):t.at(b+i*.5,strg(r+12 if r<36 else r,.4*t.b,v*.8,1900,.01),-.25,.7,.25)
        for i,f,v in ((1,300,.5),(2.5,360,.3),(3,300,.55)):t.at(b+i,clank(v*(.6 if s==0 else 1),f),.45 if i%2 else -.4,.5,.6)
        if bar%2==1:t.at(b+3.25,ratch(.4,4,.07),-.55,.45,.6)
        t.at(b,taiko(.85 if full else .55,48),0,.95,.45)
        if full:t.at(b+2.5,taiko(.5,56),.15,.85,.45);t.at(b+1.5,kick(.6),0,.8,.2)
        if s>=1:pad(t,b,q[:3],3.9,.42,1700,.42,.3)
        if s>=2:arp(t,b,q,(0,1,2,1,0,2,1,2),.5,lambda m,d,v:strg(m,.35*t.b,v,3000,.01),.55,.45,.35)
        if full:
            for m in q:t.at(b,brass(m,.6*t.b,.55,.02),.35,.34,.5)
        if s==3:
            for m in (r+24,r+31):t.at(b,choir(m,3.8*t.b,.7,'o',.3),.1,.6,.9)
    play(t,brass,m1,32,.65,.05,.5,a=.06);play(t,strg,m2,64,.8,-.15,.6,cut=3400,a=.1);play(t,brass,m1,64,.6,.2,.5,a=.06);play(t,vln,m2,96,.6,0,.9);play(t,strg,m2,128,.85,-.15,.6,cut=3800,a=.1);play(t,brass,[(b,d,m-12) for b,d,m in m2],128,.7,.15,.5,a=.06)
    for s in (2,4):t.at(s*32,crash(.55,3),.2,.5,.7)
    return t
def higha():# F sharp minor. a very big room with nobody kind in it
    t=Trk(56,24,4,4.0,.4);P=[(42,(49,54,57)),(38,(50,54,57)),(35,(47,50,54)),(37,(49,53,56)),(42,(49,54,57)),(45,(49,52,57)),(38,(50,54,57)),(37,(49,53,56))]
    m1=seq('C#5:3 A4:1 F#4:2 D5:2 B4:3 D5:1 C#5:4 F#5:2 E5:1 C#5:1 A4:2 C#5:2 D5:2 B4:2 G#4:4'.replace('B4:2 G#4:4','A4:2 G#4:4'));m2=seq('F#4:2 A4:2 F#4:3 E4:1 D4:2 F#4:2 F4:4 A4:2 C#5:2 E5:2 C#5:2 F#5:3 D5:1 C#5:4')
    for bar in range(24):
        b=bar*4;r,q=P[bar%8]
        for m in (r,)+q:t.at(b,organ(m,3.95*t.b,.5 if bar<8 else .7),.1,.36 if bar<8 else .42,.9)
        t.at(b,strg(r,3.9*t.b,.5,800,.4),0,.55,.5)
        if bar>=4:arp(t,b,q,(0,None,1,2,None,1,3,2),.5,lambda m,d,v:pluck(m,.8,v,.6,.99,0),.5,.42,-.4)
        if bar>=8:pad(t,b,[m+12 for m in q],3.9,.4,2100,.4)
        if bar%4==0:t.at(b,bell(r+12,7*t.b,.6,1),0,.6,1)
        if bar>=16:
            t.at(b,taiko(.8,42),0,1,.7);t.at(b+2.5,taiko(.45,48),.1,.85,.7)
            for m in (r+12,r+19):t.at(b,choir(m,3.8*t.b,.85,'o',.25),-.1,.7,.9)
    play(t,vln,m1,32,.72,.1,.9);play(t,strg,m2,32,.4,-.2,.8,cut=1800,a=.25);play(t,strg,m1,64,.85,-.1,.8,cut=3200,a=.15);play(t,brass,[(b,d,m-12) for b,d,m in m1],64,.6,.2,.7,a=.12);play(t,vln,m2,64,.4,.3,.9);t.at(64,crash(.5,3),.2,.5,.9);return t
def snowa():# B minor. everything's a long way off and it's getting dark
    t=Trk(54,24,4,4.2,.42);P=[(35,(47,50,54)),(43,(47,50,55)),(38,(50,54,57)),(45,(49,52,57)),(35,(47,50,54)),(40,(47,52,55)),(43,(47,50,55)),(42,(46,49,54))]
    m1=seq('F#5:3 D5:1 B4:4 A4:2 D5:2 E5:4 F#5:2 G5:1 F#5:1 E5:3 G5:1 D5:2 B4:2 C#5:4');m2=seq('B4:2 D5:2 G5:3 F#5:1 F#5:2 A5:2 E5:4 D5:3 F#5:1 B5:2 G5:2 G5:1 F#5:1 D5:2 F#5:4')
    for bar in range(24):
        b=bar*4;r,q=P[bar%8];pad(t,b,[m+12 for m in q],3.95,.36,2600,.44,1.0);t.at(b,strg(r+(12 if r<38 else 0),3.9*t.b,.4,900,.7),0,.5,.6)
        for i in range(3):t.at(b+(.5,1.75,3.25)[i],bell(q[(bar+i)%3]+(24 if i!=1 else 36),1.6,.32),(-.6,.5,.1)[i],.5,1)
        if bar>=8 and bar%2==0:t.at(b,trem(q[2]+12,7.5*t.b,.35),.4,.35,.9)
        if bar>=16:
            t.at(b,taiko(.5,42),0,.9,.9)
            for m in (q[0]+12,q[2]+12):t.at(b,choir(m,3.8*t.b,.6,'a',.5),-.15,.5,1)
    play(t,vln,m1,16,.6,0,1.0);play(t,vln,m2,48,.75,-.05,1.0);play(t,strg,[(b,d,m-12) for b,d,m in m2],48,.45,.25,.9,cut=2000,a=.3);play(t,hrn,[(b,d,m-24) for b,d,m in m1],16,.35,.3,.9);play(t,strg,m1[:6],80,.5,-.1,.9,cut=2600,a=.3);return t
def wooda():# C minor, in three. the trees know the tune and they won't say where from
    t=Trk(84,48,3,2.8,.32);P=[(36,(48,51,55)),(36,(48,51,55)),(44,(48,51,56)),(43,(47,50,55)),(41,(48,53,56)),(36,(48,51,55)),(38,(50,53,56)),(43,(47,50,55))]
    m1=seq('G4:2 Eb4:1 C5:2 G4:1 Ab4:2 C5:1 B4:3 C5:2 Ab4:1 G4:2 Eb4:1 F4:1 Ab4:1 D5:1 B4:3');m2=seq('Eb5:2 D5:1 C5:3 Ab4:1 C5:1 Eb5:1 D5:3 F5:2 C5:1 Eb5:2 G4:1 Ab4:1 F5:1 D5:1 G5:3')
    for bar in range(48):
        b=bar*3;s=bar//8;r,q=P[bar%8];t.at(b,pluck(r if r>=38 else r+12,1.6*t.b,.7),0,.9,.35)
        if s>=1:
            for i in (1,2):
                for m in q[1:]:t.at(b+i,strg(m,.5*t.b,.45,1900,.02),.3,.4,.5)
        for i,k in enumerate((0,2,1,2,None,1)):
            if k is not None:t.at(b+i*.5,mar(q[k]+12,.6,.4 if i else .55),-.45,.5,.6)
        if s>=2:pad(t,b,[m+12 for m in q],2.95,.34,1900,.36,.4)
        if bar%4==0:t.at(b,taiko(.4 if s<4 else .75,46),0,.85,.7)
        if s in(4,5):
            t.at(b,choir(r+(24 if r<40 else 12),2.8*t.b,.65,'u',.3),.1,.6,.9)
            arp(t,b,q,(0,1,2,3,2,1),.5,harp,.4,.4,.45)
    play(t,clar,m1,24,.7,.1,.7);play(t,flute,m1,48,.55,.15,.9);play(t,bsn,[(b,d,m-12) for b,d,m in m1],48,.4,-.2,.7);play(t,vln,m2,72,.6,0,.9);play(t,strg,m2,96,.75,-.1,.8,cut=2900,a=.15);play(t,clar,[(b,d,m-12) for b,d,m in m1],96,.5,.25,.7);play(t,vln,m1,120,.6,.05,.9);return t
def undera():# G minor. people live here. that's what makes it hard to leave
    t=Trk(72,32,4,2.6,.3);P=[(43,(50,55,58)),(39,(51,55,58)),(46,(50,53,58)),(41,(48,53,57)),(43,(50,55,58)),(36,(48,51,55)),(39,(51,55,58)),(38,(50,54,57))]
    m1=seq('D5:2 Bb4:1 C5:1 Bb4:3 G4:1 F4:2 D5:2 C5:4 D5:1 G5:1 F5:1 D5:1 Eb5:2 C5:2 Bb4:1 G4:1 Bb4:2 A4:4');m2=seq('G5:3 F5:1 Eb5:2 Bb4:2 D5:3 F5:1 C5:4 Bb4:2 D5:2 Eb5:3 G5:1 G5:2 Bb4:2 D5:2 F#4:2')
    for bar in range(32):
        b=bar*4;s=bar//8;r,q=P[bar%8];t.at(b,pluck(r,1.8*t.b,.75),0,.95,.3);t.at(b+2.5,pluck(r+7 if r<44 else r-5,1.2*t.b,.5),0,.85,.3)
        arp(t,b,q,(0,1,2,1,3,2,1,2),.5,stk if s in(0,1) else harp,.5,.5,-.35,2.6)
        if s>=1:pad(t,b,[m+12 for m in q],3.9,.36,1900,.42,.5)
        if s>=2:
            t.at(b,taiko(.55,50),0,.85,.5);t.at(b+2,taiko(.3,60),.15,.75,.5)
            t.at(b,strg(r,3.8*t.b,.5,900,.3),0,.55,.4)
        if s==3:
            for m in (q[0],q[2]):t.at(b,choir(m+12,3.8*t.b,.65,'a',.35),-.1,.5,.9)
    play(t,clar,m1,0,.5,.1,.7);play(t,vln,m1,32,.65,0,.8);play(t,bsn,[(b,d,m-12) for b,d,m in m2],32,.35,.25,.7);play(t,strg,m2,64,.75,-.1,.7,cut=2900,a=.12);play(t,hrn,[(b,d,m-12) for b,d,m in m1],64,.45,.25,.8);play(t,vln,m1,96,.65,.05,.9);play(t,strg,m2,96,.55,-.2,.8,cut=2600,a=.15);return t
# ---- the First. C minor, and he's always on time
FP=[(36,(48,51,55)),(44,(48,51,56)),(41,(48,53,56)),(43,(47,50,55)),(36,(48,51,55)),(39,(46,51,55)),(44,(48,51,56)),(43,(47,50,55))]
T1='G4:1.5 C5:.5 Eb5:1 D5:1 C5:3 G4:1 Ab4:1.5 C5:.5 F5:1 Eb5:1 D5:4 Eb5:1.5 G5:.5 C5:1 Eb5:1 Bb4:3 G4:1 Ab4:1 C5:1 Eb5:1 C5:1 B4:4'
T2='C5:2 G5:2 Ab5:3 G5:1 F5:2 C5:2 D5:4 G5:2 Eb5:2 G5:1 F5:1 Eb5:1 Bb4:1 C5:2 Eb5:2 D5:2 B4:2'
def f0():# his place. it's very big and there's nobody else in it
    t=Trk(58,16,4,4.6,.46);P=FP
    for bar in range(16):
        b=bar*4;r,q=P[bar%8]
        for m in (r+12 if r<40 else r,)+q:t.at(b,organ(m,3.95*t.b,.45),.1,.34,1)
        t.at(b,strg(r,3.9*t.b,.5,700,.6),0,.6,.6);pad(t,b,[m+12 for m in q],3.95,.36,2400,.42,1.1)
        for m in (q[0]+12,q[2]+12):t.at(b,choir(m,3.9*t.b,.7 if bar>7 else .5,'a' if bar>7 else 'u',.6),-.2 if m==q[0]+12 else .2,.62,1)
        arp(t,b,q,(0,2,1,3,2,4,3,5),.5,harp,.36,.42,-.4,3)
        if bar%2==0:t.at(b,bell(q[1]+24,5*t.b,.35),.5,.4,1)
        if bar%4==0:t.at(b,taiko(.6,40),0,1,.9)
    play(t,vln,[(b*2,d*2,m) for b,d,m in seq('G5:2 C5:2 Eb5:3 D5:1 C5:2 F5:2 D5:4 G5:2 Eb5:2 Bb4:3 G4:1 C5:2 Ab4:2 B4:4')],0,.55,0,1);return t
def fight(lv):# lv 0 polite. lv 1 not. lv 2 nothing like it
    t=Trk(148,48,4,1.7 if lv<2 else 1.4,.24);P=FP;m1=seq(T1);m2=seq(T2)
    for bar in range(48):
        b=bar*4;s=bar//8;r,q=P[bar%8];rr=r if r>=38 else r+12;hot=lv>0 or s in(3,5);B9=s in(2,)and lv<2
        # the clock in him
        for i in range(8):
            v=(1,.45,.6,.45,.8,.45,.65,.55)[i]
            if lv==0 and not hot:t.at(b+i*.5,pluck(q[(0,1,2,1,0,2,1,2)[i]]+(12 if i%2 else 0),.5,.55*v),-.35 if i%2 else .1,.62,.4)
            else:
                t.at(b+i*.5,strg(rr,.34*t.b,v*.85,2100,.01),-.2,.72,.25)
                if lv==2:t.at(b+i*.5+.25,strg(rr,.2*t.b,v*.55,2300,.01),-.2,.55,.2)
        if lv==0 and not hot:
            t.at(b,strg(rr,1.8*t.b,.6,900,.1),0,.7,.3);t.at(b+2,pluck(rr+12,.8,.6),.2,.7,.3)
            for i in (1,3):t.at(b+i,ratch(.2,2,.03),.5,.22,.5)
        else:
            for m in (r,r+12):t.at(b,strg(m,.5*t.b,.8,1500,.01),0,.6,.2)
            t.at(b,kick(.95),0,.95,.12);t.at(b+2,snare(.8),0,.72,.3)
            if lv or bar%2:t.at(b+1.5,kick(.7),0,.85,.1)
            for i in range(8):t.at(b+i*.5,hat(.3 if i%2 else .45),.3,.35,.1)
            if lv==2:
                for i in (.5,1,2.5,3,3.25,3.5):t.at(b+i,kick(.62),0,.75,.1)
                t.at(b+3.5,snare(.5),.1,.5,.3)
            t.at(b,taiko(.9,46),0,.95,.4);t.at(b+2.5,taiko(.55,54),.15,.85,.4)
            for m in q:t.at(b,brass(m,(.6 if bar%2 else 1.4)*t.b,.62,.02),.3,.36,.45);t.at(b+3,brass(m,.4*t.b,.5,.02),.3,.3,.4)
        if s>=1:pad(t,b,[m+12 for m in q],3.9,.42 if lv<2 else .55,2300,.4,.25)
        if lv or s>=3:
            for m in (q[0]+12,q[2]+12):t.at(b,choir(m,3.8*t.b,.75+.1*lv,'o' if lv else 'u',.2),-.25 if m==q[0]+12 else .25,.55,.8)
        if lv==2:
            for m in (rr,)+q:t.at(b,organ(m,3.9*t.b,.75),.05,.36,.6)
            for i in range(16):t.at(b+i*.25,strg(q[(0,1,2,1)[i%4]]+24,.22*t.b,.5*(1 if i%4==0 else .7),4200,.008),.45,.36,.4)
        elif lv==1 and s%2:
            for i in range(8):t.at(b+i*.5,strg(q[(0,1,2,1,0,2,1,2)[i]]+24,.36*t.b,.5,3600,.01),.45,.36,.4)
        if bar%8==7 and hot:
            for i in range(6):t.at(b+2.5+i*.25,taiko(.5+.08*i,50+i),(-.3,.3)[i%2],.8,.4)
    lead=[(harp if 0 else vln),strg,strg][lv];g=[.72,.95,1][lv]
    play(t,vln,m1,0,.62 if lv==0 else .5,.1,.6);play(t,lead,m1,32,g*.8,0,.6,**({} if lead is vln else dict(cut=3600,a=.04)))
    play(t,clar if lv==0 else brass,[(b,d,m-12) for b,d,m in m1],64,.5 if lv==0 else .7,.2,.5);play(t,strg,m2,64,.8,-.1,.6,cut=3400,a=.05);play(t,strg,m2,96,.95,-.1,.6,cut=4000,a=.04)
    if lv:play(t,brass,[(b,d,m-12) for b,d,m in m2],96,.8,.2,.5);play(t,strg,m1,128,.95,-.1,.6,cut=4000,a=.04);play(t,brass,[(b,d,m-12) for b,d,m in m1],128,.8,.2,.5)
    else:play(t,vln,m1,128,.6,0,.6);play(t,strg,[(b,d,m-12) for b,d,m in m1],160,.6,-.1,.6,cut=2600,a=.08)
    play(t,vln if lv==0 else strg,m2,160,.7 if lv==0 else 1,.05,.6,**({} if lv==0 else dict(cut=4200,a=.03)))
    if lv==2:play(t,choir,[(b,d,m) for b,d,m in m2 if d>=1],160,.9,0,.8,vow='a') if 0 else [t.at(160+b,choir(m,d*t.b*.95,.95,'a',.08),0,.75,.8) for b,d,m in m2]
    for s in range(6):
        if hot or lv or s in(3,5):t.at(s*32,crash(.6,3),.2,.5,.6)
    if lv==2:
        for s in range(0,48,8):t.at(s*4,bell(48,3,.9),0,.6,.8)
    return t
# ---- under it all. D minor, and everything in it comes in threes
TP=[(38,(50,53,57)),(33,(48,52,57)),(43,(50,55,58)),(45,(49,52,57)),(38,(50,53,57)),(36,(48,52,55)),(34,(46,50,53)),(45,(49,52,57))]
TT='D4:1 A4:1 F5:2 E5:1 C5:1 A4:2 Bb4:1 D5:1 G5:2 F5:1 E5:1 C#5:2 D5:1 F5:1 A5:2 G5:1 E5:1 C5:2 Bb4:1 F5:1 D5:2 E5:2 C#5:2'
def cave():# it's been shut in there a very long time, and it's heard her
    t=Trk(60,24,4,4.4,.42);m1=seq(TT)
    for bar in range(24):
        b=bar*4;s=bar//8;r,q=TP[bar%8];lo=r if r>=36 else r+12
        t.at(b,organ(lo,3.95*t.b,.5+.12*s),0,.5,.9);t.at(b,strg(lo,3.9*t.b,.55,800,.5),0,.7,.5)
        for i,m in enumerate(q):t.at(b,trem(m,3.95*t.b,.3+.13*s),-.5+.5*i,.62,.8)
        for m in (q[0]+12,q[2]+12):t.at(b,choir(m,3.9*t.b,(.5,.7,.95)[s],'u' if s<2 else 'a',.5),-.25 if m==q[0]+12 else .25,.75,1)
        # a heart
        t.at(b,taiko(.7+.1*s,42),0,1,.7);t.at(b+.42,taiko(.45+.1*s,46),0,.9,.7)
        if s>0:t.at(b+2,taiko(.5+.1*s,42),0,.9,.7);t.at(b+2.42,taiko(.35,46),0,.8,.7)
        arp(t,b,q,(0,1,2,3,4,5,4,3,2,3,4,5),1/3,harp,.34+.06*s,.45,-.35,4)
        if bar%2==0:t.at(b,bell(q[2]+24,5*t.b,.3+.1*s),.5,.42,1)
        if s==2:
            for m in q:t.at(b,brass(m,3.7*t.b,.5,.35),.25,.34,.8)
            for i in range(12):t.at(b+i/3,strg(q[(0,1,2)[i%3]]+12,.3*t.b,.5*(1 if i%3==0 else .7),2600,.01),-.3,.42,.4)
    play(t,vln,m1,0,.6,.05,1);play(t,hrn,[(b,d,m-12) for b,d,m in m1],32,.75,.2,.9);play(t,vln,[(b,d,m) for b,d,m in m1],32,.45,-.15,.9)
    play(t,strg,m1,64,.95,-.1,.8,cut=3400,a=.08);play(t,brass,[(b,d,m-12) for b,d,m in m1],64,.7,.2,.7);t.at(64,crash(.6,3),.2,.6,.8);t.at(32,crash(.35,3),.2,.5,.8);return t
def cave2():# it's hers
    t=Trk(92,40,4,2.6,.3);m1=seq(TT);m2=seq('A5:3 F5:1 G5:2 E5:2 F5:3 D5:1 E5:2 C#5:2 D5:2 A5:2 C6:3 Bb5:1 A5:2 F5:2 G5:2 E5:2')
    for bar in range(40):
        b=bar*4;s=bar//8;r,q=TP[bar%8];lo=r if r>=36 else r+12;soft=s==3
        for i in range(8):
            v=(1,.5,.5,.85,.5,.5,.85,.5)[i];t.at(b+i*.5,strg(lo+(12 if i in(3,6) else 0),.36*t.b,v*(.6 if soft else .9),2000,.01),-.2,.72,.25)
        if not soft:
            t.at(b,taiko(1,44),0,1,.45);t.at(b+1.5,taiko(.7,52),-.25,.9,.45);t.at(b+3,taiko(.75,48),.25,.9,.45);t.at(b,kick(.9),0,.8,.15);t.at(b+2,snare(.6),0,.5,.45)
            if s in(2,4):
                for i in (.75,1,2.25,2.5,3.5,3.75):t.at(b+i,taiko(.42,60),(-.4,.4)[int(i*4)%2],.7,.4)
        else:t.at(b,taiko(.6,42),0,1,.7)
        for i in range(12):t.at(b+i/3,(harp if soft else strg)(q[(0,1,2)[i%3]]+24,.3*t.b,.42*(1 if i%3==0 else .7),*(() if soft else (3800,.01))),.4,.4,.5)
        for m in q:t.at(b,brass(m,(3.6 if s in(2,4) else 1.3)*t.b,.4 if soft else .62,.03),.3,.34,.5)
        pad(t,b,[m+12 for m in q],3.9,.5,2600,.42,.2)
        for m in (q[0]+12,q[2]+12):t.at(b,choir(m,3.85*t.b,(.7,.8,.95,.8,1)[s],'a' if s in(2,4) else 'o',.15),-.25 if m==q[0]+12 else .25,.72,.85)
        if s==4:t.at(b,organ(lo,3.9*t.b,.7),0,.45,.7)
        if bar%8==7:
            for i in range(6):t.at(b+2+i/3,taiko(.5+.09*i,48+i),(-.3,.3)[i%2],.9,.4)
        if bar%8==0:t.at(b,crash(.7,3),.2,.6,.6);t.at(b,bell(50,3,.8),0,.55,.8)
    play(t,hrn,[(b,d,m-12) for b,d,m in m1],0,.95,.15,.7);play(t,strg,m1,32,.95,-.1,.6,cut=3800,a=.04);play(t,brass,[(b,d,m-12) for b,d,m in m1],32,.7,.2,.5)
    play(t,strg,m2,64,1,-.1,.6,cut=4200,a=.04);play(t,choir,m2,64,.75,.1,.9,vow='a',a=.08);play(t,vln,m2,96,.75,0,.9)
    play(t,strg,m2,128,1,-.1,.6,cut=4400,a=.03);play(t,brass,[(b,d,m-12) for b,d,m in m1],128,.95,.2,.5);play(t,choir,m2,128,.8,.1,.9,vow='a',a=.08);return t
AR={'k_cave':(cave,24*4*60/60),'k_cave2':(cave2,40*4*60/92),'k_first0':(f0,16*4*60/58),'k_first':(lambda:fight(0),48*4*60/148),'k_first1':(lambda:fight(1),48*4*60/148),'k_first2':(lambda:fight(2),48*4*60/148),'k_a_crown':(crown,28*4*60/66),'k_a_mine':(minea,24*4*60/60),'k_a_works':(worksa,40*4*60/92),'k_a_high':(higha,24*4*60/56),'k_a_snow':(snowa,24*4*60/54),'k_a_wood':(wooda,48*3*60/84),'k_a_under':(undera,32*4*60/72)}
if __name__=='__main__':
    from scipy.io import wavfile;import subprocess
    for k in sys.argv[1:] or AR:
        real.SONG=k[4:];f,l=AR[k];t=f();assert abs(t.len-l)<1e-6;x=t.out(drive=1.1 if k!='k_first2' else 1.5,rms=.2 if k in('k_first','k_first1','k_first2','k_cave2') else .13,air=.35);n=len(x);y=np.concatenate([x[-int(.3*SR):],x,x[:int(.6*SR)]]);wavfile.write(k+'.wav',SR,(y*32000).astype(np.int16));subprocess.run(['ffmpeg','-v','error','-y','-i',k+'.wav','-b:a','56k','-map_metadata','-1',k+'.mp3'],check=True)
        print(k,round(t.len,2),'peak',round(float(np.abs(x).max()),2),'quarters',[round(float(np.sqrt((x[i*n//8:(i+1)*n//8]**2).mean())),3) for i in range(8)],flush=True)
