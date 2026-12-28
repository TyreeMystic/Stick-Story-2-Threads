// ================= Above =================
const depth=y=>Math.max(0,Math.round((y/T+202)*4));
// what's left of the cabin, one thing at a time
const LEFT=[[-345,44,110,'The workshop',[['y','My workshop. I had a whole wall of notes on how to copy things.'],['y','Can’t copy this.']]],
 [-180,40,90,'A photo',[['y','That’s us. Glass is cracked right down the middle.'],['y','…I’m leaving it here. It’ll only get wet down there.']],['glass',{v:.25,r:1.6}]],
 [-98,44,100,'The sofa',[['y','She’d fall asleep on this. Every film. Ten minutes in.'],['y','I never told her how they ended.']],['cloth',{v:.6}]],
 [8,40,226,'The fireplace',[['y','Still standing. She’d sit that side, I’d sit this side.'],['y','It’s cold. I’ve never felt it cold.']]],
 [72,24,70,'The kettle',[['y','She put this on every night. I never drank it.'],['y','I should’ve drunk it, Vi.']],['clang',{v:.18,r:1.5}]],
 [145,40,160,'The door frame',[['y','Four marks. We measured the plant. She said it needed encouraging.']]],
 [262,50,90,'The bed',[['n','Under the bed that fell through the ceiling, her plant is still growing.'],['y','Look at you. Still going.']],['leaves',{v:.5}]],
 [362,40,100,'The guitar',[['y','One string left.'],['n','You pluck it. It’s still in tune.']],['chimes',{v:.8,r:.6}]]];
const HOME=[['y','The mugs are gone… Our tea.'],['y','I’m so sorry, Vi. I couldn’t protect our house.'],['y','Door frame’s still up. Of all the things.'],['y','I could just go. The road’s right there. Nobody would blame me.'],['y','…No. I’m going back down.'],['y','I won’t let them get away with this.']];
// her flower came all the way down with him. it goes back where it was
function grave5(o){const p=S.p,b=p.b,sv=S.sv;if(sv.fl5){say([['n',vlHome()?'There’s a cup on it, and a ring where the last one was.':'Violet’s grave.']]);return}p.vx=0;p.f=1;const x0=p.x,X=o.x-38,Y=p.y,st=()=>b.update(p.x,p.y,1,{floor:p.y,wind:S.wind*.3});S.fl8=0;
 shots([{d:40,keep:1,cam:[o.x-6,o.y-60,2.4],to:[o.x-4,o.y-52,3],on:()=>b.play('walk'),each:(k,n)=>{p.x=lerpn(x0,X,k*k*(3-2*k));if(Math.abs(x0-X)<8)b.play('idle');st();S.fl8=1}},
 {d:80,keep:1,cam:[o.x-4,o.y-50,3.2],to:[o.x-2,o.y-46,3.8],on:()=>b.play('kneel'),each:(k,n)=>{st();S.fl8=n<54?1+k:0;if(n===54){S.fl9=1;S.fl8=0;snd('soft',{v:.4,r:1.3});snd('chimes',{v:.7,r:1.1});snd('leaves',{v:.6});for(let i=0;i<26;i++)S.fx.push({k:'d',x:o.x+5+R(-8,8),y:o.y-44+R(-6,6),vx:R(-2.4,2.4),vy:R(-2.6,-.4),l:R(60,120)|0,m:120,c:i%3?'#c79bff':'#fff0c0',s:R(1.4,3),g:-.004})}}},
 {d:110,keep:1,cam:[o.x-2,o.y-46,3.8],to:[o.x-10,o.y-70,2.6],each:(k,n)=>{st();if(n%7===0)S.fx.push({k:'d',x:o.x+5+R(-14,14),y:o.y-40,vx:R(-.4,.4),vy:R(-1.2,-.5),l:90,m:90,c:'#d9b8ff',s:R(1.2,2.4),g:0});if(n===50){sv.fl5=1;sv.talk.stone=1;hpFix(1);b.heal();sfx('heal');note('Violet’s grave','One more health');saveGame()}}}
 ],()=>{S.fl9=0;S.fl8=0;b.play('idle')})}
function pipe(){const p=S.p,b=p.b;shots([{d:50,keep:1,cam:[p.x,p.y-70,1.8],to:[p.x,p.y-60,2.4],on:()=>b.play('idle'),each:()=>b.update(p.x,p.y,p.f,{floor:p.y,wind:S.wind*.4})},{d:34,keep:1,cam:[p.x,p.y-40,2.4],to:[p.x,p.y+90,2.8],on:()=>{b.play('air');sfx('dash')},each:(k,n)=>{p.y+=3+n*.5;b.vy=12;b.update(p.x,p.y,p.f,{air:true});S.fade=k}}],()=>{start(null,{x:230,y:300});S.p.vy=12;S.fade=1;note('Back down','The pipe always comes out by the river')})}

