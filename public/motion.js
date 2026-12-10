export function startLanes(board){
 if(!board)return ()=>{};
 const lanes=[...board.querySelectorAll('.lane-strip')];
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 const states=lanes.map((el,i)=>({el,dir:i%2?-1:1,speed:24+i*3,pos:0,lastManual:-Infinity}));
 let frame=0,last=0; const listeners=[];
 // Begin each independent lane at a different offset; no aligned columns.
 states.forEach((s,i)=>{const card=s.el.querySelector('.event-card');const group=s.el.querySelector('.lane-group');if(card&&group){const w=card.getBoundingClientRect().width+14;const span=group.getBoundingClientRect().width+14;s.pos=(span+w*[.22,.69,.43][i%3])%span;s.el.scrollLeft=s.pos;}});
 for(const s of states){
  const mark=()=>{s.lastManual=performance.now();s.pos=s.el.scrollLeft};
  for(const ev of ['wheel','touchstart','touchmove','pointerdown','keydown']){s.el.addEventListener(ev,mark,{passive:true});listeners.push(()=>s.el.removeEventListener(ev,mark));}
 }
 function tick(now){const dt=last?Math.min(now-last,60)/1000:0;last=now;
  for(const s of states){const el=s.el,group=el.querySelector('.lane-group');if(!group)continue;const span=group.getBoundingClientRect().width+14;if(span<=0)continue;
   if(reduced.matches||board.classList.contains('paused')||el.matches(':hover,:focus-within')||now-s.lastManual<1800){s.pos=el.scrollLeft;continue;}
   if(Math.abs(el.scrollLeft-s.pos)>2)s.pos=el.scrollLeft;
   s.pos=(s.pos+s.dir*s.speed*dt+span)%span;el.scrollLeft=s.pos;
  }frame=requestAnimationFrame(tick);
 }frame=requestAnimationFrame(tick);return ()=>{cancelAnimationFrame(frame);listeners.forEach(f=>f())};
}