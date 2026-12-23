// V41 · companion games. Score sharing uses a separate, opt-in public record.
// Keep identifiers from the original journal catalog, never its display order.
const companions41=(()=>{
 const key='arcade26:profile',read=()=>initPlayer(portable.read(key,{}));
 const put=p=>{portable.write(key,p);arcade.syncCorner(p)};
 const num=x=>(x||0).toLocaleString('en-CA');
 const reduced=()=>document.documentElement.dataset.motion==='off'||matchMedia('(prefers-reduced-motion:reduce)').matches;
 const btn=(act,text,cls='',attrs='')=>`<button type="button" class="${cls}" data-go="${act}" ${attrs}>${text}</button>`;
 const monster=k=>`<i class="v38-actor hero${k+4}" aria-hidden="true"></i>`;
 const bar=(n,cap)=>`<i class="hp41"><i style="width:${100*Math.max(0,n/cap)}%"></i></i>`;
 const power=(p,id)=>1+Math.min(5,Math.max(0,copies41(p,id)-1))*.05;
 const towerGifts=['Guard · +8% damage','Ranger · +18 reach','Mystic · 10% faster','Healer · longer slows'];
 const desc=['Stun all for 2s','Three shots','Hit all foes','Restore 26% HP'];
 const families=['River','Willow','Moon','Ember','Frost','Brass','Lotus','Sun','Fossil','Eternal'];
 const colors=['#7efbfb','#9cff9c','#a8a1ff','#ff865a','#7ae7ff','#ffc064','#ff96d4','#ffe782','#9feab9','#d19aff'];
 const element=id=>id===ETERNAL?9:id===0?0:journalIndex(id)+1;
 const role=id=>id===ETERNAL?2:id===0?0:([1,3,2,0,1,2][companionTier(id)]+journalIndex(id))%4;
 const skill=id=>id===ETERNAL?'Violet eclipse':id===0?'Tail crash':families[element(id)]+' '+['slam','volley','nova','bloom'][role(id)];
 const color=id=>colors[element(id)];
 const roster=p=>[...new Set([p.wear,...p.owned,1,2,3])].filter(id=>crew[id]&&(p.owned.includes(id)||[1,2,3].includes(id)));
 function lineup(p,ids){
   const pool=roster(p);
   return [...new Set([...(Array.isArray(ids)?ids:[]),p.wear,...pool])].filter(id=>pool.includes(id)).slice(0,3);
 }
 function fighter(id){
   return `<span class="hero41" style="--light:${color(id)}"><span class="ring41"></span>${companion(id)}</span>`;
 }
 function card(p,id){
   const n=copies41(p,id);
   return fighter(id)+`<b>${crew[id][0]}</b><span>${skill(id)}</span><small>${desc[role(id)]}</small><small>${n?companionRarity(id)+(n>1?' ×'+n:''):'On loan'}</small>`;
 }
 function modal(title,css){
   const d=document.createElement('dialog');
   d.className='game41 '+css;d.setAttribute('aria-label',title);document.body.append(d);
   const sel=q=>d.querySelector(q);
   let onClose=()=>{},onPause=()=>close();
   function close(force=false){
     if(!d.isConnected||(force!==true&&d.beforeExit?.()))return;
     onClose();window.removeEventListener('popstate',close);
     d.close();d.remove();
   }
   d.addEventListener('keydown',e=>e.stopPropagation());
   d.addEventListener('cancel',e=>{e.preventDefault();onPause()});
   window.addEventListener('popstate',close);
   d.addEventListener('click',e=>{
     const b=e.target.closest('[data-go]');if(!b||b.disabled)return;
     const cmd=b.dataset.go;
     if(cmd==='exit')close();else d.action?.(cmd);
   });
   d.showModal();
   return {d,sel,close,cleanup:fn=>{const prev=onClose;onClose=()=>{prev();fn()}},escape:fn=>onPause=fn};
 }
 const closeBtn=()=>btn('exit','×','close41','aria-label="Close"');
 // Best never creates a row. Only Join can list the signed-in player.
 let listed;
 async function progress(cleared){
   if(!portable.active||!cleared)return;
   try{
     if(listed===undefined)listed=!!(await portable.campaign('List')).mine;
     if(listed)listed=(await portable.campaign('Best',{cleared})).listed;
   }catch{listed=undefined}
 }
 function board(){
   const {d,sel,close}=modal('Crown of Dawn leaderboard','board41');
   let offset=0,busy=false,prev=null;
   const best=()=>read().bestBattle40||0;
   function paint(data,error=''){
     const me=data?.mine,local=best(),isListed=!!me;
     const sharing=portable.active?(isListed?
       `<div><b>${esc(me.alias)} · Rank #${num(me.place)}</b><small>${local>me.cleared?'A higher local score is waiting. Refresh to retry.':'Your best updates after each new record.'}</small></div>${!me.alias.startsWith('@')&&portable.handle?btn('join','Show @'+esc(portable.handle),'gold41'):''}${btn('leave','Unlist')}`:
       `<div><b>Share your personal best</b><small>${local?'Publish your best and future records under @'+esc(portable.handle||'your username')+'. You can unlist anytime.':'Clear a battle in Crown of Dawn to join.'}</small></div>${btn('join','Join board','gold41',local?'':'disabled')}`):
       `<div><b>You’re playing as a guest</b><small>Log in to share a score under your username.</small></div>${btn('login','Log in')}`;
     const panel=data?`<section class="join41">${sharing}</section>
       <div class="head41"><b>All time · ${num(data.total)} ${data.total===1?'player':'players'}</b>${btn('refresh','Refresh')}</div>
       ${data.items.length?`<table><thead><tr><th>Rank</th><th>Player</th><th>Cleared</th></tr></thead><tbody>${data.items.map(row=>`<tr class="${row.mine?'mine41':''}"><td>${row.place<=3?['🥇','🥈','🥉'][row.place-1]:'#'+num(row.place)}</td><td>${esc(row.alias)}${row.mine?' (you)':''}</td><td>${num(row.cleared)}</td></tr>`).join('')}</tbody></table>`:'<p class="hint41">No scores shared yet. Be the first to clear a guardian and post a record.</p>'}
       ${data.total>20?`<div class="head41">${btn('prev','Previous','',offset?'':'disabled')}<span>${offset+1}–${Math.min(offset+20,data.total)}</span>${btn('next','Next','',offset+20<data.total?'':'disabled')}</div>`:''}`:'';
     d.innerHTML=`<header><h2>Leaderboard</h2>${closeBtn()}</header>
        <div class="banner41"><small>Crown of Dawn · Endless campaign</small><h3>${num(local)} ${local===1?'battle':'battles'}</h3><b>Your personal best</b></div>
        ${error?`<div class="join41"><span role="alert">${esc(error)}</span>${btn('refresh','Retry')}</div>`:''}
        ${panel||(!error?'<p class="hint41" role="status">Loading records…</p>':'')}
        <p class="hint41">Most battles cleared in a single run. Ties share a rank. Scores are reported by players’ devices.</p>`;
   }
   async function loadPage(op=''){
     if(busy)return;
     busy=true;d.setAttribute('aria-busy','true');
     if(!prev)paint();
     for(const x of d.querySelectorAll('button:not(.close41)'))x.disabled=true;
     try{
       if(op==='join'||op==='leave'){
         await portable.campaign(op==='join'?'Join':'Leave',op==='join'?{cleared:Math.max(best(),prev?.mine?.cleared||0),publishUsername:true}:{});
         prev=null;offset=0;
       }
       let data=await portable.campaign('List',{offset});
       listed=!!data.mine;
       if(data.mine&&best()>data.mine.cleared){
         await portable.campaign('Best',{cleared:best()});
         data=await portable.campaign('List',{offset});
       }
       if(offset&&!data.items.length){offset=0;data=await portable.campaign('List',{offset})}
       if(d.open){prev=data;paint(data);d.scrollTop=0}
     }catch(e){if(d.open){offset=prev?.items[0]?.position-1||0;paint(prev,e.message)}}
     finally{d.removeAttribute('aria-busy');busy=false}
   }
   d.action=cmd=>{
     if(cmd==='login'){close();home38.open('login');return}
     if(cmd==='next')offset+=20;if(cmd==='prev')offset=Math.max(0,offset-20);
     loadPage(cmd);
   };
   loadPage();
 }

 // Original elemental marks for the river starter, eight journals and Eternal.
 const marks=[
   'M18 2Q10 12 7 21A11 11 0 1 0 29 21Q27 12 18 2M12 22Q12 28 19 29',
   'M4 32Q-1 8 31 3Q33 35 4 32L23 12',
   'M27 4A16 16 0 1 0 32 26A14 14 0 0 1 27 4',
   'M17 1Q36 16 29 28Q20 40 7 29Q-1 20 11 10L13 18Q20 11 17 1',
   'M18 1V35M3 10L33 26M3 26L33 10M11 5L18 10L25 5M11 31L18 26L25 31M3 17L10 14L9 7M33 17L26 14L27 7M9 29L10 22L3 19M27 29L26 22L33 19',
   'M13 3H23L25 9L32 11L32 23L26 26L23 33H13L11 27L4 24V12L11 9ZM12 18A6 6 0 1 0 24 18A6 6 0 1 0 12 18',
   'M18 13C8 -3 28 -3 18 13C33 0 43 20 23 19C41 28 22 41 18 23C14 41 -5 28 13 19C-7 20 3 0 18 13',
   'M18 1L23 10L34 9L28 18L34 28L23 26L18 35L13 26L2 28L8 18L2 9L13 10Z',
   'M1 19L11 2H25L35 19L18 35ZM1 19H35M11 2L18 35L25 2',
   'M18 0L22 12L35 7L27 20L35 26L22 25L18 36L14 25L1 26L9 20L1 7L14 12Z'
 ];
 function burst(layer,id,style,x,y,tx,ty,delay=0){
   if(!layer||reduced()||!layer.animate)return;
   const el=element(id),tone=style==='hurt'?'#ff805b':style==='heal'?'#70ffc2':color(id);
   const stamp=`<path d="${marks[el]}" fill="${tone}" fill-rule="evenodd" stroke="#fff" stroke-linejoin="round" stroke-width="2"/>`;
   const dx=tx-x,dy=ty-y,angle=Math.atan2(dy,dx)*180/Math.PI;
   const magic=['magic','nova','blast'].includes(style),leaf=style==='leaf'||style==='heal',size=Math.min(78,Math.max(35,layer.clientWidth*.083));
   const emit=(px,py,dim,shape,frames,ms,wait=0)=>{
     const node=document.createElement('span');
     node.className='spark41';node.style.cssText=`color:${tone};left:${px}px;top:${py}px;width:${dim}px;height:${dim}px`;
     node.innerHTML=`<svg viewBox="0 0 36 36" aria-hidden="true">${shape}</svg>`;
     layer.append(node);
     const fx=node.animate(frames,{duration:ms,delay:wait+delay,easing:'ease-out',fill:'both'});
     fx.onfinish=fx.oncancel=()=>node.remove();
   };
   const ring=`<circle cx="18" cy="18" r="14" fill="none" stroke="${tone}" stroke-width="1.8" stroke-dasharray="10 4"/><circle cx="18" cy="18" r="11" fill="none" stroke="#fff" stroke-width=".7"/>`;
   if(style==='heal'){
     for(let i=0;i<4;i++)emit(tx+size*(i-1.5)*.75,ty,size*.55,'<path fill="#89ffd3" stroke="white" d="M14 3H22V14H33V22H22V33H14V22H3V14H14Z"/>',
       [{opacity:0,transform:'translateY(20px) scale(.3)'},{opacity:1,offset:.3},{opacity:0,transform:'translateY(-67px)'}],670,75*i);
     emit(tx,ty,size*1.9,ring,[{transform:'scale(.25) rotate(-80deg)'},{transform:'scale(1.35)',opacity:0}],710);
     return;
   }
   if(style==='bash'||style==='sword'||style==='counter'||style==='hurt'){
     const slam=style==='bash';
     const arc='<path fill="currentColor" stroke="white" stroke-width="1.6" d="M1 29Q9 1 34 6Q15 10 1 29"/><path d="M9 31Q18 14 34 13" stroke="white" fill="none"/>';
     emit(tx,ty,size*(slam?2.5:1.55),arc,[{transform:'rotate(-88deg) scale(.3)'},{transform:'rotate(30deg)',offset:.5},{transform:'rotate(116deg)',opacity:0}],385,72);
     if(slam)emit(tx,ty+size*.3,size*1.7,ring,[{transform:'scale(.1)'},{transform:'scale(1.7,.6)',opacity:0}],390,126);
   }else{
     const arrow=style==='arrow'||style==='volley',shape=arrow?'<path fill="currentColor" stroke="white" stroke-width="1.4" d="M35 18L18 10L22 16L1 18L22 20L18 26Z"/>':stamp;
          const curve=magic?-size*.85:leaf?-size*.4:-size*.14;
     const tail='<path stroke="currentColor" fill="none" stroke-linecap="round" stroke-width="4.5" d="M2 18H33"/><path stroke="white" stroke-width="2" d="M8 18H33"/>';
     for(let j=0;j<3;j++){
       const line=t=>`translate(${dx*t}px,${dy*t+4*t*(1-t)*curve}px) rotate(${Math.atan2(dy+4*(1-2*t)*curve,dx)*180/Math.PI}deg) scale(${1-j*.18})`;
       emit(x,y,size*.68,tail,[{transform:line(0),opacity:0},{transform:line(.25),opacity:.89-j*.2,offset:.21},{transform:line(.5),offset:.49},{transform:line(.75),offset:.74},{transform:line(1),opacity:0}],230,j*24);
     }
     emit(x,y,arrow?size*.86:size*.58,shape,[{transform:'rotate('+angle+'deg) scale(.6)'},{transform:`translate(${dx*.51}px,${dy*.5+curve}px) rotate(${angle+(arrow?0:130)}deg)`,offset:.48},{transform:`translate(${dx}px,${dy}px) rotate(${angle+(arrow?0:280)}deg)`}],233);
     if(magic)emit(tx,ty,size*1.55,ring,[{transform:'rotate(-144deg) scale(.2)'},{transform:'rotate(0deg) scale(1.22)',opacity:0}],490,182);
   }
   if(id===ETERNAL&&magic){
     const crescent='<circle cx="18" cy="18" r="14" fill="#281744" stroke="#f4cfff" stroke-width="1"/><path d="M24 5A14 14 0 0 0 15 31A14 14 0 0 1 24 5" fill="#ffde80"/>';
     emit(tx,ty,size*1.42,crescent,[{transform:'scale(.05) rotate(-140deg)'},{transform:'scale(1.22) rotate(25deg)',opacity:.94,offset:.5},{transform:'scale(.18) rotate(115deg)',opacity:0}],555,135);
   }
   const total=style==='nova'?17:magic||style==='bash'?10:5;
   const scale=style==='nova'?1.8:style==='bash'?1.42:1;
   // Staggered, uneven, outward spray around the impact, with a short gravity arc.
   for(let i=0;i<total;i++){
     const a=i*2.39996+id*.3+tx*.012;
     const rad=scale*size*(.41+((i*37+13)%89)/92),xx=Math.cos(a)*rad,yy=Math.sin(a)*rad*.85;
     const ray='<path d="M17 2L21 14L32 18L21 21L17 34L14 21L2 18L14 14Z" fill="#fffad8" stroke="currentColor" stroke-width="2"/>';
     emit(tx,ty,size*(i%3===0?.39:.21),i%3===0?stamp:ray,
       [{transform:'scale(.08)',opacity:.2},{opacity:1,transform:`translate(${xx*.62}px,${yy*.62-5}px) rotate(60deg) scale(1.12)`,offset:.34},
        {transform:`translate(${xx}px,${yy+size*.36}px) rotate(195deg) scale(.1)`,opacity:0}],465+((i*43)%244),(style==='bash'||style==='hurt'?106:183)+i%4*16);
   }
 }

 // Rune Rally · one answer powers one autonomous fight. Surviving HP carries
 // across the run. Commands change the simulation, not just the score.
 const beasts=['Moss drop','Duskwing','Root giant','Ember drake'];
 const waves=[[0,0],[1,0],[2,1],[1,0,1],[3,2]];
 const runes=[['Flare','Double damage'],['Aegis','Block 75% of damage'],['Spring','Heal 45% and attack']];
 function duel(p,party,wave,hp,spell,notify=()=>{}){
   const squad=party.map((id,i)=>({id,i,cd:.28+i*.19,attacks:0,job:role(id)}));
   const foes=waves[wave].map((k,i)=>{
     const max=[43,52,96,175][k]+5*wave;
     return {k,max,hp:max,cd:1.02+i*.46,i};
   });
   const s={hp:Math.min(180,hp+(spell===2?81:0)),foes,squad,seconds:0,over:''};
   const live=()=>foes.filter(f=>f.hp>0);
   function step(dt){
     if(s.over)return;
     s.seconds+=dt;
     for(const c of squad){
       c.cd-=dt;if(c.cd>0)continue;
       const list=live();if(!list.length)break;
       c.attacks++;c.cd=[1.32,1.13,1.65,1.26][c.job];
       const critical=c.attacks%3===0;
       if(c.job===3&&critical){s.hp=Math.min(180,s.hp+10);notify('heal',c,null,10)}
       const targets=c.job===2?list:[list[0]];
       for(const m of targets){
         const amount=Math.round([13,14,12,10][c.job]*power(p,c.id)*(critical?1.5:1)*(spell===0?2:1));
         m.hp=Math.max(0,m.hp-amount);
         if(c.job===0&&critical)m.cd+=.52;
         notify(['bash','arrow','magic','leaf'][c.job],c,m,amount);
       }
     }
     if(!live().length){s.over='win';return}
     for(const m of live()){
       m.cd-=dt;
       if(m.cd>0)continue;
       m.cd=[1.75,1.36,2.2,1.82][m.k];
       const dmg=Math.ceil(([9,9,19,25][m.k]+wave)*(spell===1?.25:1));
       s.hp=Math.max(0,s.hp-dmg);
       notify('hurt',squad[Math.floor(s.seconds*3)%3],m,dmg);
       if(!s.hp){s.over='loss';break}
     }
   }
   return {s,step};
 }
 // Shared fixed-step clock. No AFK combat in a background tab.
 function clock(ui,advance,draw){
   let last=0,lag=0,frame=0,paused=false,running=false,speed=1;
   const stop=()=>{running=false;cancelAnimationFrame(frame);lag=last=0};
   function tick(t){
     if(!running||paused)return;
     lag+=Math.min(.18,(t-(last||t))/1000)*speed;last=t;
     while(lag>=1/60&&running){lag-=1/60;advance(1/60)}
     if(!running)return;
     draw();
     frame=requestAnimationFrame(tick);
   }
   function start(){stop();paused=false;running=true;frame=requestAnimationFrame(tick)}
   function pause(){
     if(!running)return;
     paused=!paused;ui.d.classList.toggle('paused41',paused);
     const cover=ui.sel('.veil41');cover.hidden=!paused;
     if(paused){cancelAnimationFrame(frame);cover.querySelector('button').focus({preventScroll:true})}
     else{last=0;frame=requestAnimationFrame(tick)}
   }
   const hide=()=>{if(document.hidden&&!paused)pause()};
   document.addEventListener('visibilitychange',hide);
   ui.cleanup(()=>{stop();document.removeEventListener('visibilitychange',hide)});
   ui.escape(()=>running?pause():ui.close());
   ui.d.addEventListener('keydown',e=>{
     if(e.key.toLowerCase()==='p'&&!e.repeat&&!e.ctrlKey&&!e.metaKey&&e.target.tagName!=='SELECT'){e.preventDefault();pause()}
   });
   const act=cmd=>{
     if(cmd==='pause'){pause();return true}
     if(paused)return true;
     if(cmd==='speed'){speed=3-speed;ui.sel('.speed41').textContent=speed+'×';return true}
     return false;
   };
   const tools=()=>btn('speed',speed+'×','speed41','aria-label="Toggle speed"')+btn('pause',icon('pause',15)+' Pause');
   const cover=()=>`<div class="veil41" hidden><div><h2>Paused</h2>${btn('pause','Resume','gold41')}${btn('exit','Leave game')}</div></div>`;
   return {start,stop,act,tools,cover,pause,paused:()=>paused,speed:()=>speed,setSpeed:n=>{speed=n===2?2:1}};
 }
 function showHit(layer,source,target,kind,id,n){
   if(!layer||!source||!target||reduced())return;
   const b=layer.getBoundingClientRect();
   const point=e=>{const r=e.getBoundingClientRect();return [r.left+r.width/2-b.left,r.top+r.height*.5-b.top]};
   const [sx,sy]=point(source),[tx,ty]=point(target);
   burst(layer,id,kind,sx,sy,tx,ty);
      const dir=Math.sign(tx-sx)||1,close=['bash','counter','hurt','sword'].includes(kind);
   source.animate([{translate:'0'},{translate:-dir*6+'px 2px',rotate:-dir*7+'deg',offset:.23},{translate:dir*(close?29:12)+'px -9px',rotate:dir*9+'deg',offset:.49},{translate:'0',rotate:'0deg'}],{duration:405,easing:'ease-in-out'});
   if(kind!=='heal'&&target!==source)target.animate([{translate:'0'},{translate:dir*9+'px -3px',filter:'brightness(1.55)'},{translate:'0'}],{duration:216,delay:close?121:221});
   const m=document.createElement('b');m.className='hit41';
   m.textContent=(kind==='heal'?'+':'−')+n;m.style.cssText=`left:${tx}px;top:${ty-10}px;color:${kind==='heal'?'#8effbf':kind==='hurt'?'#ffac95':'#ffeabc'}`;
   layer.append(m);
   m.animate([{transform:'translate(-50%,0)',opacity:0},{opacity:1,offset:.25},{transform:'translate(-50%,-48px)',opacity:0}],{duration:830,fill:'both'}).onfinish=()=>m.remove();
 }
 function rally(deck,level,title){
   if(!deck.length)return;
   const ui=modal('Rune Rally · Quiz autobattler','rallyGame41'),{d,sel}=ui;
   let party=lineup(read(),read().rallyParty41),phase,wave,hp,q,result,fight,coins,right,combo,stack=[],answers,receipt;
   const c=clock(ui,dt=>{fight.step(dt);if(fight.s.over)finishFight()},draw);
   const team=()=>party.map((id,i)=>`<div id="a41-${i}">${fighter(id)}</div>`).join('');
   function select(){
     const p=read();phase='team';
     d.innerHTML=`<header><h2>Rune Rally</h2>${closeBtn()}</header>
       <div class="banner41"><small>Quiz autobattler · 5 waves</small><h3>Build your team</h3><p>Answer before each wave. A correct answer unlocks a battle spell. Your team fights automatically and carries its health forward.</p></div>
       <section class="pad41"><div class="head41"><div><b>${esc(title)}</b><small>${esc(studyLevels.labels[level])}</small></div>${btn('begin','Begin run','gold41',party.length===3?'':'disabled')}</div>
       <p>Tap a selected companion to swap it. Loaned allies are free for battles.</p>
       <div class="cards41">${roster(p).map(id=>btn('pick-'+id,card(p,id),'',`aria-pressed="${party.includes(id)}"`)).join('')}</div></section>`;
   }
   function next(){
     if(!stack.length){
       const groups=new Map();
       for(const card of deck){
         const distance=Math.abs((studyLevels.band(card)??level)-level);
         if(!groups.has(distance))groups.set(distance,[]);
         groups.get(distance).push(card);
       }
       stack=[...groups.keys()].sort((a,b)=>b-a).flatMap(k=>shuffle(groups.get(k)));
     }
     const card=stack.pop();
     q=card.road?.block===2?roadPosts.draw(card):{...card,options:shuffle(card.place?window.etudeGeographyOptions(card,level):card.options)};
     phase='ask';result=null;quiz();d.scrollTop=0;
   }
   function quiz(){
     const flags=q.id.startsWith('pickflag-'),answered=phase==='cast';
     const opt=q.options.map((x,i)=>btn('ans-'+i,`<span>${i+1}</span>${flags?flagGraphic({flag:flagCodes.get(x),description:x},true):esc(x)}`,
       answered?(x===q.answer?'right41':result===i?'wrong41':''):'',answered?'disabled':'')).join('');
     d.innerHTML=`<header><h2>Rune Rally</h2><div><b>Wave ${wave+1} / 5</b>${closeBtn()}</div></header>
       <div class="clash41 miniFight41"><div class="team41">${team()}</div><b>${hp} / 180 HP</b><div class="enemy41">${waves[wave].map(monster).join('')}</div></div>
       <section class="pad41"><small>${esc(q.topic||title)}</small><h3>${esc(q.caption||q.prompt)}</h3>
       ${q.flag?flagGraphic(q):roadPosts.show(q)}
       <div class="answers41">${opt}</div>
       ${answered?`<div class="answer41" role="status"><b>${q.options[result]===q.answer?'Correct! Choose a spell.':'Answer · '+esc(q.answer)+' — no spell this wave.'}</b>
       ${q.explanation?`<p>${esc(q.explanation)}</p>`:''}
       <div class="spells41">${q.options[result]===q.answer?runes.map(([name,help],i)=>btn('cast-'+i,'<b>'+name+'</b><small>'+help+'</small>','spell41 s'+i)).join(''):btn('normal','Fight without a spell','gold41')}</div></div>`:'<p class="hint41">Use the number keys or tap an answer.</p>'}</section>`;
     if(answered)sel('.answer41').scrollIntoView({block:'nearest'});
   }
   function answer(i){
     if(phase!=='ask'||q.options[i]===undefined)return;
     result=i;phase='cast';answers++;
     const good=q.options[i]===q.answer;
     rememberGrade(q,good);
     const p=read();p.total++;combo=good?combo+1:0;
     p.best=Math.max(p.best,combo);
     const date=new Date().toDateString();
     if(p.date!==date){p.date=date;p.clear=[]}
     if(good){
       right++;p.correct++;
       if(!p.clear.includes(q.id)){
         p.clear.push(q.id);const daily=p.clear.length===5;
         const n=HIT_COINS+(daily?DAILY_COINS:0);
         coins+=n;p.coins+=n;p.xp+=daily?30:10;
       }
     }
     creditGoal(p);try{put(p)}catch{receipt='Device storage unavailable.'}
     quiz();
   }
   function cast(i){
     if(phase!=='cast'||(q.options[result]===q.answer)!==(i>=0))return;
     phase='battle';
     fight=duel(read(),party,wave,hp,i,(kind,a,m,amount)=>{
       const ally=sel('#a41-'+a.i),enemy=m?sel('#m41-'+m.i):ally;
       showHit(sel('.fx41'),kind==='hurt'?enemy:ally,kind==='hurt'?ally:enemy,kind,a.id,amount);
     });
     d.innerHTML=`<header><h2>Wave ${wave+1} / 5</h2><div>${c.tools()}</div></header>
       <div class="clash41"><div class="head41"><div><b id="health41"></b>${bar(hp,180)}</div><strong>${runes[i]?.[0]||'No spell'}</strong></div>
       <div class="team41">${team()}</div><div class="enemy41">${fight.s.foes.map(m=>`<div id="m41-${m.i}">${bar(m.hp,m.max)}${monster(m.k)}</div>`).join('')}</div>
       <div class="fx41"></div></div>
       <div class="head41 pad41"><b>${wave===4?'Final wave':'Battling automatically'}</b><span>${right} / ${answers} correct · +${coins} coins</span></div>${c.cover()}`;
     d.scrollTop=0;draw();c.start();
   }
   function draw(){
     const s=fight.s;sel('#health41').textContent='Team · '+s.hp+' / 180';
     sel('.head41 .hp41 i').style.width=(100*s.hp/180)+'%';
     for(const m of s.foes){
       const el=sel('#m41-'+m.i);el.style.opacity=m.hp?1:0;
       el.querySelector('.hp41 i').style.width=100*m.hp/m.max+'%';
     }
   }
   function finishFight(){
     c.stop();phase='rest';hp=fight.s.hp;
     const pass=fight.s.over==='win';
     if(pass)wave++;
     const end=!pass||wave===waves.length;
     if(end){
       phase='done';const p=read(),prize=wave*3+(pass?15:0);
       coins+=prize;p.coins+=prize;
       logGame(p,{name:'Rune Rally',title:wave+' / 5 waves',right,total:answers,coins});
       try{put(p)}catch{receipt='Could not save progress.'}
     }
     d.innerHTML=`<header><h2>Rune Rally</h2>${closeBtn()}</header>
       <div class="banner41"><small>${wave} / 5 waves cleared</small><h3>${pass?end?'Rally won!':'Wave cleared!':'Party defeated'}</h3>
       <p>${receipt||right+' / '+answers+' correct · '+hp+' HP left · +'+coins+' coins'}</p>
       ${end?btn('again','Play again','gold41'):btn('next','Next question','gold41')} ${btn('exit','Back to games')}</div>`;
   }
   d.action=cmd=>{
     if(c.act(cmd))return;
     const [a,x]=cmd.split('-'),i=+x;
     if(a==='pick'&&phase==='team'){
       const scroll=d.scrollTop;
       if(party.includes(i))party=party.filter(id=>id!==i);
       else if(party.length<3)party.push(i);
       else{sel('.pad41 p').textContent='Tap one of the three highlighted companions first.';return}
       select();d.scrollTop=scroll;
     }
     if(cmd==='begin'&&phase==='team'&&party.length===3){
       const p=read();p.rallyParty41=party.slice();try{put(p)}catch{}
       hp=180;wave=right=combo=answers=coins=0;stack=[];receipt='';next();
     }
     if(a==='ans')answer(i);
     if(a==='cast')cast(i);
     if(a==='normal')cast(-1);
     if(cmd==='next'&&phase==='rest')next();
     if(cmd==='again'&&phase==='done')select();
   };
   d.addEventListener('keydown',e=>{
     if(e.ctrlKey||e.altKey||e.metaKey||e.repeat)return;
     if(phase==='ask'&&/^[1-4]$/.test(e.key)){e.preventDefault();answer(+e.key-1)}
     else if(phase==='rest'&&['Enter',' ','ArrowRight'].includes(e.key)&&!e.target.closest('button')){e.preventDefault();next()}
   });
   select();
 }

 // Lantern Keep · simulation coordinates are also the SVG viewBox. Towers
 // target actual travel distance on the route, including at hairpin bends.
 const cell44=48,W44=1200,H44=720;
 const route44=[[0,3],[4,3],[4,1],[8,1],[8,5],[2,5],[2,9],[5,9],[5,7],[10,7],[10,11],[7,11],[7,13],[14,13],[14,9],[12,9],[12,3],[15,3],[15,1],[20,1],[20,5],[17,5],[17,7],[22,7],[22,11],[19,11],[19,9],[16,9],[16,13],[23,13]];
 const dist=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]),xy44=([x,y])=>[(x+.5)*48,(y+.5)*48];
 const river44=y=>y<9?6:y===9?6:y===10?5:4;
 const trees44=[[1,1],[10,1],[11,2],[13,1],[22,1],[23,2],[22,4],[15,5],[7,9],[8,9],[1,11],[2,12],[6,12],[12,11],[18,3],[19,3],[23,12],[1,13]];
 const road44=new Set(),path=[xy44(route44[0])],pads=[],sites44=new Map();
 for(let j=0;j<route44.length;j++){
   const [x,y]=route44[j], [nx,ny]=route44[j+1]||[x,y],u=Math.sign(nx-x),v=Math.sign(ny-y);
   road44.add(x+25*y);
   for(let i=1;i<=Math.abs(nx-x)+Math.abs(ny-y);i++)road44.add(x+i*u+25*(y+i*v));
   if(!j||!route44[j+1])continue;
   const [px,py]=route44[j-1], [a,b]=xy44([x,y]);
   for(let i=0;i<=6;i++){
     const t=i/6,z=(1-t)**2;
     path.push([a+17*(z*Math.sign(px-x)+t*t*u),b+17*(z*Math.sign(py-y)+t*t*v)]);
   }
 }
 path.push(xy44(route44.at(-1)));
 function add44(x,y){
   const n=x+25*y;
   if(sites44.has(n)||road44.has(n)||x===river44(y)||(y===10&&x===6)||trees44.some(([a,b])=>x===a&&y===b))return;
   sites44.set(n,pads.length);pads.push(xy44([x,y]));
 }
 for(const a of [[1,2],[3,4],[4,8],[7,4],[9,9],[13,8],[16,6],[20,10],[10,12],[14,2]])add44(...a);
 for(let y=1;y<14;y++)for(let x=1;x<24;x++)add44(x,y);
 const length=[0];
 for(let i=1;i<path.length;i++)length.push(length[i-1]+dist(path[i-1],path[i]));
 function point(n){
   if(n<=0)return path[0];
   if(n>=length.at(-1))return path.at(-1);
   let l=0,r=path.length-1;
   while(r-l>1){const h=(l+r)>>1;if(length[h]<=n)l=h;else r=h}
   const t=(n-length[l])/(length[r]-length[l]);
   return path[l].map((x,j)=>x+t*(path[r][j]-x));
 }
 const kits=[
   {name:'Arrow',cost:60,range:144,damage:16,period:.53,tone:'#ffda83',text:'Fast shots',info:'Rapid single-target shots. Good against fast scouts.'},
   {name:'Frost',cost:70,range:131,damage:20,period:1.04,tone:'#75e9ff',text:'45% slow',info:'Slows one enemy by 45% so the others have more time to hit it.'},
   {name:'Flare',cost:90,range:120,damage:41,period:1.35,tone:'#ff957d',text:'Splash damage',info:'Burns groups of enemies in a blast around the target.'},
   {name:'Ramsey',cost:80,range:129,damage:19,period:1.14,tone:'#65f9cd',text:'Push back',info:'A gust drives one enemy back along the road. Bosses resist pushes.',guest:-1,push:92},
   {name:'Tumble',cost:115,range:111,damage:26,period:1.84,tone:'#c9a9ff',text:'Group push',info:'A hammer strike sends a whole group backwards. Bosses resist pushes.',guest:-4,push:60},
   {name:'Mica',cost:85,range:0,damage:0,period:0,tone:'#ffdb70',text:'+18 per wave',info:'Earns gold after every full wave on the board. Does not attack. Limit of three.',guest:-2},
   {name:'Buzzby',cost:75,range:148,damage:10,period:.78,tone:'#ffb663',text:'+4 per mark',info:'Marks a foe for bonus gold on any KO. Only the strongest mark counts.',guest:-3}
 ];
 const upgradeCost=t=>Math.round(kits[t.type].cost*(t.level===1?.86:1.35));
 const radius=t=>!kits[t.type].range?0:kits[t.type].range+12*(t.level-1)+(t.id>=0&&role(t.id)===1?18:0);
 const payout44=t=>[18,34,56][t.level-1],mark44=t=>[4,7,10][t.level-1],hasFighter44=s=>s.towers.some(t=>t&&t.type!==5);
 const bankers44=s=>s.towers.filter(t=>t&&t.type===5).length;
 const damage44=(t,p)=>Math.round(kits[t.type].damage*[1,1.78,2.95][t.level-1]*(t.id<0?1:power(p,t.id)*(role(t.id)===0?1.08:1)));

 const gifts43=['River · +1 gold per KO','Willow · roots on hit','Moon · every fourth shot doubles','Ember · splashes nearby foes','Frost · slows every target','Brass · 15% faster','Lotus · heals every third wave','Sun · +25% vs bosses','Fossil · +40% vs armour','Eternal · every fifth shot triples'];
 // V45. The three checkpoints use the same device/account scope as campaign saves.
 const files45=[1,2,3],keepKey45=n=>'arcade26:quest:lantern45:'+n;
 const read45=n=>portable.read(keepKey45(n),null);
 function checkpoint45(s,serial){
   // Exclude DOM nodes and disposable effects. Restore projectiles by enemy ID.
   const mobs=s.mobs.map(({node,lastX,...m})=>m);
   const bolts=s.bolts.filter(b=>b.target.hp>0).map(({target,trail,...b})=>({...b,targetId:target.id}));
   return {...s,serial,mobs,bolts};
 }
 function decode45(raw,endless){
   if(!raw||!['ready','attack'].includes(raw.mode))return null;
   const int=(v,max=Number.MAX_SAFE_INTEGER)=>Number.isSafeInteger(v)&&v>=0&&v<=max;
   const finite=(...ns)=>ns.every(Number.isFinite);
   const list=(a,n)=>Array.isArray(a)&&a.length<=n;
   const pointOk=a=>list(a,2)&&a.length===2&&finite(...a);
   const {mode,lives,wave,won,kills,gold,serial,towers,pending,mobs,bolts}=raw;
   if(!int(lives,10)||lives<1||!int(won)||!int(wave,endless?undefined:10)||(!endless&&won>=10)||
      wave!==won+(mode==='attack'?1:0)||!int(kills)||!int(gold)||!int(serial)||!finite(raw.time,raw.spawn)||raw.time<0||
      !list(towers,pads.length)||!list(pending,45)||!pending.every(k=>int(k,3))||!list(mobs,45)||!list(bolts,pads.length*3))return null;
   if(!towers.every((t,i)=>t===null||t&&t.slot===i&&int(t.type,kits.length-1)&&int(t.level,3)&&t.level>=1&&
     (t.type<3?int(t.id)&&!!crew[t.id]:kits[t.type].guest===t.id)&&int(t.cost)&&finite(t.cd)&&int(t.shots??0)&&int(t.pay??0)))return null;
   if(mode==='ready'?(mobs.length||bolts.length||pending.length):(!mobs.length&&!pending.length))return null;
   const byId=new Map();
   for(const m of mobs){
     if(!m||!int(m.id,serial)||byId.has(m.id)||!int(m.k,3)||!finite(m.hp,m.max,m.travel,m.v,m.slow,m.hit,m.back,m.immune,m.mark)||
        m.hp<=0||m.hp>m.max||m.travel<0||m.travel>=length.at(-1)||!pointOk(m.pos)||(m.back>0&&!finite(m.push)))return null;
     byId.set(m.id,{...m,pos:point(m.travel),node:null});
   }
   if(!bolts.every(b=>b&&int(b.type,kits.length-1)&&int(b.id,serial)&&byId.has(b.targetId)&&pointOk(b.pos)&&finite(b.damage,b.push,b.mark)))return null;
   return {lives,gold,wave,won,kills,towers:towers.map(t=>t&&{...t}),pending:pending.slice(),mobs:[...byId.values()],
     bolts:bolts.map(({targetId,...b})=>({...b,trail:[],target:byId.get(targetId)})),time:raw.time,spawn:raw.spawn,mode,bonus:int(raw.bonus)?raw.bonus:0};
 }
 function file45(n){
   const data=read45(n);
   if(data===null)return {n};
   const broken={n,rev:data?.rev,broken:true};
   if(data.v!==1||typeof data.rev!=='string'||typeof data.endless!=='boolean'||!Number.isFinite(data.at))return broken;
   if(data.done&&Number.isSafeInteger(data.won)&&Number.isSafeInteger(data.kills))return {n,rev:data.rev,data};
   return decode45(data.save,data.endless)?{n,rev:data.rev,data}:broken;
 }
 function store45(n,rev,data){
   if(!files45.includes(n)||read45(n)?.rev!==rev)throw Error('This file changed in another tab or on another device. Reopen it to use the newer save.');
   const next={...data,at:Date.now(),v:1,rev:Array.from(crypto.getRandomValues(new Uint32Array(3))).join('-')};
   portable.write(keepKey45(n),next);
   return next.rev;
 }
 function fortress(p,notify=()=>{},endless=false,saved=null){
   let serial=0;
   const s={lives:10,gold:160,wave:0,won:0,kills:0,towers:[],mobs:[],pending:[],bolts:[],time:0,spawn:0,mode:'ready'};
   if(saved){
     const loaded=decode45(saved,endless);
     if(!loaded)throw Error('Could not restore this game.');
     Object.assign(s,loaded);serial=saved.serial;
   }
   function build(slot,type,id){
     const spec=kits[type];if(!pads[slot]||s.towers[slot]||!spec||(spec.guest?spec.guest!==id:!p.owned.includes(id))||(type===5&&(bankers44(s)>=3||(!hasFighter44(s)&&s.gold-spec.cost<60)))||s.gold<spec.cost||s.mode==='end')return false;
     s.gold-=spec.cost;
     s.towers[slot]={slot,type,id,level:1,strong:false,cost:spec.cost,cd:0};return true;
   }
   function manage(slot,cmd){
     const t=s.towers[slot];if(!t||s.mode==='end')return false;
     if(cmd==='sell'){
       if(t.type!==5&&s.towers.filter(o=>o&&o.type!==5).length===1&&s.gold+Math.floor(.7*t.cost)<60)return false;
       delete s.towers[slot];s.gold+=Math.floor(.7*t.cost)}
     else if(cmd==='aim')t.strong=!t.strong;
     else if(cmd==='upgrade'&&t.level<3&&s.gold>=upgradeCost(t)){
       const n=upgradeCost(t);if(!hasFighter44(s)&&s.gold-n<60)return false;s.gold-=n;t.cost+=n;t.level++;
     }else return false;
     return true;
   }
   function launch(){
     if(s.mode!=='ready'||!hasFighter44(s))return;
     s.mode='attack';s.wave++;s.spawn=0;const w=s.wave;
     for(const t of s.towers)if(t&&t.type===5)t.pay=payout44(t);
     s.bonus=0;
     s.pending=Array.from({length:6+Math.min(38,w)},(_,i)=>w>=3&&i%5===4?2:w>=2&&i%3===1?1:0);
     if(w%5===0)s.pending.push(3);
   }
   function step(dt){
     if(s.mode!=='attack')return;
     s.spawn-=dt;s.time+=dt;
     if(s.spawn<=0&&s.pending.length){
       const k=s.pending.shift();
       const max=Math.round((39+s.wave*9+2.25*s.wave*s.wave)*[1,.75,1.9,5.4][k]);
       s.mobs.push({id:++serial,k,hp:max,max,travel:0,pos:point(0),slow:0,hit:0,v:[119,168,99,86][k]+Math.min(85,s.wave*2),back:0,immune:0,mark:0});
       s.spawn=k===2?1.27:Math.max(.31,1.09-s.wave*.047);
     }
     for(const m of s.mobs){
       if(m.hp<=0)continue;
       m.immune=Math.max(0,m.immune-dt);
       if(m.back>0){
         // Ease out in path coordinates so a knockback follows every bend.
         const prev=m.back;
         m.back=Math.max(0,prev-dt);
         m.travel=Math.max(0,m.travel-m.push*(prev*prev-m.back*m.back)/(.32*.32));
       }else m.travel+=m.v*dt*(m.root>0?0:m.slow>0?.55:1);
       m.root=Math.max(0,(m.root||0)-dt);m.slow=Math.max(0,m.slow-dt);m.hit=Math.max(0,m.hit-dt);
       m.pos=point(m.travel);
       if(m.travel>=length.at(-1)-41){
         m.hp=0;s.lives=Math.max(0,s.lives-[1,1,2,5][m.k]);notify('leak',m);
         if(!s.lives){s.mode='end';return}
       }
     }
     for(const t of s.towers){
       if(!t||t.type===5||(t.cd-=dt)>0)continue;
       const kit=kits[t.type],pos=pads[t.slot];
       let target=null;
       for(const m of s.mobs){
         if(m.hp<=0||dist(pos,m.pos)>radius(t))continue;
         if(!target||(t.strong?m.hp>target.hp:m.travel>target.travel))target=m;
       }
       if(!target)continue;
       const trait=t.id<0?-1:element(t.id),job=t.id<0?-1:role(t.id);t.shots=(t.shots||0)+1;
       t.cd=kit.period*(job===2?.9:1)*(trait===5?.85:1);
       const mult=trait===2&&t.shots%4===0?2:trait===9&&t.shots%5===0?3:trait===7&&target.k===3?1.25:trait===8&&target.k===2?1.4:1;
       s.bolts.push({id:++serial,pos:[...pos],target,trait,type:t.type,job,level:t.level,
         damage:Math.round(mult*damage44(t,p)),push:(kit.push||0)*(1+.2*(t.level-1)),mark:t.type===6?mark44(t):0,trail:[]});
       notify('shoot',t);
     }
     s.bolts=s.bolts.filter(b=>{
       const m=b.target;if(m.hp<=0)return false;
       const distance=dist(b.pos,m.pos),step=dt*(b.type===4?505:670);
       b.trail.push(b.pos);if(b.trail.length>8)b.trail.shift();
       if(distance>step){
         b.pos=b.pos.map((x,i)=>x+(m.pos[i]-x)*step/distance);return true;
       }
       notify('impact',b);
       for(const other of s.mobs){
         if(other.hp<=0)continue;
         const nearby=other!==m,ember=b.trait===3,reach=b.type===4?91:b.type===2?(ember?110:87):ember?70:0;
         if(nearby&&(!reach||dist(other.pos,m.pos)>reach))continue;
         other.hp=Math.max(0,other.hp-(nearby&&b.type!==2?Math.ceil(b.damage*.4):b.damage));
         if(b.trait===1&&other===m)other.root=other.k===3?.06:.17;
         if(b.trait===4)other.slow=Math.max(other.slow,b.type===1?3:.95);
         other.hit=.095;
         if(b.type===1)other.slow=Math.max(other.slow,b.job===3?2.6:1.72);
         if(b.mark)other.mark=Math.max(other.mark,b.mark);
         if(other.hp&&b.push&&!other.immune&&other.travel>8){
           other.back=.32;other.immune=2.3;other.push=Math.min(other.travel,b.push*[1,1,.65,.28][other.k]);notify('push',other);
         }
         if(!other.hp){
           other.loot=(b.trait===0?1:0)+[5,5,9,25][other.k]+other.mark;
           s.kills++;s.gold+=other.loot;s.bonus+=other.mark;notify('kill',other);
         }
       }
       return false;
     });
     s.mobs=s.mobs.filter(m=>m.hp>0);
     if(!s.mobs.length&&!s.pending.length){
       if(s.wave%3===0&&s.towers.some(t=>t&&t.id>=0&&element(t.id)===6))s.lives=Math.min(10,s.lives+1);
       for(const t of s.towers)if(t&&t.type===5&&t.pay){
         s.gold+=t.pay;s.bonus+=t.pay;notify('pay',t);t.pay=0;
       }
       s.won=s.wave;s.gold+=30;s.bolts=[];s.mode=!endless&&s.wave===10?'end':'ready';
     }
   }
   return {s,build,manage,launch,step,snapshot:()=>checkpoint45(s,serial)};
 }
 const place44=([x,y])=>'left:'+x/12+'%;top:'+y/7.2+'%;';
 const atlas44=(n,style='')=>`<i aria-hidden="true" class="atlas44 a${n}" style="background-position:${n%3*50}% ${Math.floor(n/3)*50}%;${style}"></i>`;
 const face44=id=>id<0?atlas44(-id-1):companion(id);
 const coord44=i=>String.fromCharCode(65+Math.floor(pads[i][0]/48))+(1+Math.floor(pads[i][1]/48));
 const num44=n=>Math.round(n*10)/10;
 function landscape44(){
   let seed=441,rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
   const track=path.map(a=>a.map(num44).join(',')).join(' ');
   const stream='M312 -20V405Q312 476 263 500T216 585V755';
   let svg=`<svg viewBox="0 0 1200 720" class="ground44" aria-hidden="true">
    <defs>
     <radialGradient id="moss44" r=".69"><stop stop-color="#96c65a"/><stop offset=".64" stop-color="#64a85b"/><stop offset="1" stop-color="#2c7460"/></radialGradient>
     <linearGradient id="river44"><stop stop-color="#2888ac"/><stop offset=".48" stop-color="#40cfcb"/><stop offset="1" stop-color="#2298b1"/></linearGradient>
     <linearGradient id="dirt44" x2="0" y2="1"><stop stop-color="#ffdb8f"/><stop offset="1" stop-color="#efbb70"/></linearGradient>
     <path id="tuft44" d="M-6 0q0 -4 -6 -10l9 6 3 -12 2 11 9 -5 -6 10z"/>
     <path id="arrow44" d="M-7 -10L5 0 -7 10" stroke-linecap="round" fill="none" stroke-linejoin="round" stroke-width="6"/>
    </defs>
    <path fill="url(#moss44)" d="M0 0h1200v720H0Z"/>`;
   for(let i=0;i<300;i++){
     const x=Math.floor(rand()*1200),y=Math.floor(rand()*720);
     svg+=`<use href="#tuft44" fill="${i%2?'#357951':'#d5f57c'}" opacity=".37" transform="translate(${x} ${y}) scale(${num44(.27+rand()*.62)})"/>`;
     if(i%9===0)svg+=`<g fill="${['#fff19e','#ffb57c','#fffde2'][i/9%3]}"><circle cx="${x}" cy="${y-6}" r="3"/><circle cx="${x+6}" cy="${y-3}" r="2"/></g>`;
   }
   svg+='<g fill="none" stroke-linecap="round" stroke-linejoin="round">';
   for(const [w,col] of [[62,'#44845a'],[55,'#39735c'],[49,'#1f7293'],[41,'url(#river44)']])svg+=`<path d="${stream}" stroke="${col}" stroke-width="${w}"/>`;
   for(const x of [-13,-2,10])svg+=`<path class="stream44" d="${stream}" transform="translate(${x} 0)" stroke-width="3" stroke="#b7fff9" opacity=".5" stroke-dasharray="9 32 19 64" style="animation-delay:${x*.17}s"/>`;
   for(const [w,col,o] of [[53,'#244e3e70',3],[49,'#895730',0],[45,'#be8541',0],[40,'#ffebaf',0],[36,'url(#dirt44)',1]])svg+=`<polyline points="${track}" stroke="${col}" stroke-width="${w}" transform="translate(0 ${o})"/>`;
   svg+=`<polyline points="${track}" stroke="#ae743e" opacity=".24" stroke-width="4" stroke-dasharray="9 20"/>`;
   for(let i=10;i<length.at(-1);i+=13){
     const [x,y]=point(i),j=point(i+4),a=Math.atan2(j[1]-y,j[0]-x),r=(rand()-.5)*31;
     svg+=`<circle cx="${num44(x+Math.sin(a)*r)}" cy="${num44(y-Math.cos(a)*r)}" r="${num44(rand()*1.6+.4)}" fill="${rand()>.5?'#ffffc5':'#af7037'}" opacity=".5"/>`;
   }
   svg+='</g>';
   for(const row of [1,5,7]){
     svg+=`<g transform="translate(312 ${row*48+24})"><rect x="-38" y="-23" width="76" height="54" rx="5" fill="#462d28" opacity=".48"/>`;
     for(let k=-4;k<4;k++)svg+=`<rect x="${9*k}" y="-22" width="9" height="44" fill="${k%2?'#d78342':'#ffb75e'}" stroke="#743e2e" stroke-width="2" rx="2"/>`;
     for(const y of [-22,21])svg+=`<g transform="translate(0 ${y})" stroke="#643125" stroke-width="3" fill="#b56237"><rect x="-39" y="-4" width="78" height="8" rx="2"/><circle cx="-34" r="6" fill="#f0ab5e"/><circle cx="34" r="6" fill="#f0ab5e"/></g>`;
     svg+='</g>';
   }
   for(let j=0;j<route44.length-1;j++){
     const [x,y]=xy44(route44[j]),[u,v]=xy44(route44[j+1]);
     const angle=Math.atan2(v-y,u-x)*180/Math.PI;
     const dx=(x+u)/2,dy=(y+v)/2;
     svg+=`<g transform="translate(${dx} ${dy}) rotate(${angle})" class="flow44" style="animation-delay:${j*.115%2.1}s">
       <use href="#arrow44" stroke="#ad6337" y="2"/><use href="#arrow44" stroke="#fffae3"/></g>`;
   }
   svg+='</svg>';
   function prop(n,x,y,w){
     return atlas44(n,place44([x,y])+'width:'+w/12+'%;');
   }
   // Framing trees are separate from the transparent hit targets.
   for(let i=0;i<=26;i++){
     const x=i*47-8;
     if(Math.abs(312-x)>30)svg+=prop(i%9===3?7:6,x,6+rand()*6,58+rand()*28);
     if(Math.abs(216-x)>30)svg+=prop(i%8===4?7:6,x,717-rand()*5,63+rand()*20);
   }
   for(let i=1;i<14;i++){
     if(i!==3)svg+=prop(i%7===0?7:6,6,i*48+22,65+rand()*14);
     if(i<12)svg+=prop(i%8===0?7:6,1197,i*48+17,74+rand()*18);
   }
   trees44.forEach(([x,y],i)=>{
     const lamp=[0,4,7,11,14].includes(i);
     svg+=prop(lamp?8:i%3===0?7:6,x*48+24,y*48+20,lamp?58:66);
   });
   return svg+prop(5,35,157,89)+prop(4,1134,621,115);
 }

 // Paint the moving trails in world coordinates. Pausing stops simulation time.
 function paint44(canvas,s,fx,quiet){
   if(!canvas)return;
   const ctx=canvas.getContext('2d');
   ctx.setTransform(canvas.width/1200,0,0,canvas.height/720,0,0);ctx.clearRect(0,0,1200,720);
   ctx.lineCap='round';ctx.lineJoin='round';
   function ring(x,y,r,color,w=0,a=0,b=6.284){
     ctx.beginPath();ctx.arc(x,y,r,a,b);
     if(w){ctx.lineWidth=w;ctx.strokeStyle=color;ctx.stroke()}else{ctx.fillStyle=color;ctx.fill()}
   }
   for(const b of s.bolts){
     const [x,y]=b.pos,trail=b.trail,tone=kits[b.type].tone;
     if(!quiet)trail.forEach(([u,v],i)=>{ctx.globalAlpha=(i+1)/11;ring(u,v,1+i*.73,tone)});
     ctx.globalAlpha=1;ctx.save();ctx.translate(x,y);
     ctx.rotate(Math.atan2(b.target.pos[1]-y,b.target.pos[0]-x));
     ctx.fillStyle=tone;ctx.strokeStyle='#48355a';ctx.lineWidth=2;
     if(b.type===0){
       ctx.beginPath();ctx.moveTo(13,0);ctx.lineTo(-2,-8);ctx.lineTo(-1,-3);ctx.lineTo(-17,-2);ctx.lineTo(-17,2);ctx.lineTo(-1,3);ctx.lineTo(-2,8);ctx.closePath();ctx.stroke();ctx.fill();
     }else if(b.type===3||b.type===4){
       for(let j=0;j<3;j++)ring(-9*j,0,14-j*2,j?'#ffffff':tone,4,-1.2,1.2);
     }else{
       ring(0,0,9,tone);ring(1,-1,4,'#fffeeb');
       if(b.type===1)for(let i=0;i<6;i++){ctx.rotate(Math.PI/3);ctx.fillRect(3,-2,10,4)}
       if(b.type===6)ring(0,0,7,'#ac662a',2);
     }
     ctx.restore();
   }
   if(quiet)return;
   for(let i=fx.length-1;i>=0;i--){
     const f=fx[i],t=Math.min(1,(s.time-f.time)/f.life);
     if(t>=1){fx.splice(i,1);continue}
     const z=1-(1-t)**3;
     ctx.globalAlpha=1-t*t;
     if(f.text){
       ctx.font='900 26px system-ui';ctx.textAlign='center';ctx.strokeStyle='#372936';ctx.fillStyle=f.tone;ctx.lineWidth=6;
       ctx.strokeText(f.text,f.x,f.y-z*45-12);ctx.fillText(f.text,f.x,f.y-z*45-12);
     }else{
       const r=f.size*(.15+.85*z);
       ring(f.x,f.y,r,f.tone,4*(1-t)+.6);
       if(f.type===4||f.type===3)for(let j=0;j<3;j++)ring(f.x,f.y,r*.72,'#fafff6',4,z+j*2.1,z+j*2.1+1.45);
       for(let j=0;j<f.count;j++){
         const a=j*2.4+f.time*4,dr=r*(.65+j*7%11/14);
         const u=f.x+Math.sin(a)*dr,v=f.y+Math.cos(a)*dr+t*t*23;
         ring(u,v,Math.max(1,(j%4+3)*(1-t)),j%3===1?'#fff9df':f.tone);
       }
     }
   }
   ctx.globalAlpha=1;
 }

 function tower(deck){
   const ui=modal('Lantern Keep · Tower defence','keep41'),{d,sel}=ui,p=read();
   let endless=false,asking=false,game,s,id=p.wear,slot=-1,kit=0,stored=false,cursor=1,zoom=1,rosterOpen=false;
   let tiles,scroll,boardEl,layer,canvas,range,quiet,fx=[],seen='',hover=-1;
   const find=a=>sel('[data-go="'+a+'"]'),say=text=>{sel('#hint44').textContent=text};
   const name=t=>t.id<0?kits[t.type].name:crew[t.id][0]+' · '+kits[t.type].name;
   const coin=n=>' <span class="coin44" aria-hidden="true"></span>'+n;
   const gear=i=>kits[i].guest??id;
   const guest=t=>t.id<0;
   const current=()=>s.towers[slot];
   const powerText=t=>guest(t)?kits[t.type].info:towerGifts[role(t.id)]+' · '+gifts43[element(t.id)];
   const actionLabel=()=>s.mode==='ready'?(hasFighter44(s)?'Answer for wave '+(s.wave+1):'Build a fighter first'):'Wave '+s.wave+' in progress';
   const modeText=()=>endless?'Endless':'Classic';
   const c=clock(ui,dt=>{
     game.step(dt);
     if(s.mode!=='attack'){
       c.stop();fx=[];redraw();
       if(endless&&s.won>0){
         const user=read();
         if((user.endless43||0)<s.won){user.endless43=s.won;try{put(user)}catch{}}
       }
       if(s.mode==='end')finish();else{
         persist();menu();stats();
         say('Wave '+s.won+' clear! +30 gold'+(s.bonus?' · +'+s.bonus+' bonus gold':'')+((s.wave+1)%5===0?' · Boss next!':''));
         if(!quiet)sel('#wave41').animate([{scale:1},{scale:1.25,color:'#ffefab'},{scale:1}],570);
       }
     }
   },redraw);
   let files=[],fileNo=0,rev,guard,issue='',runningSave=false;
   const live=()=>runningSave&&s&&s.mode!=='end';
   function message45(){
     const label=sel('#keepStatus45');
     if(!label)return;
     label.classList.toggle('issue45',!!issue);
     label.textContent='File '+fileNo+' · '+(issue?'Save failed':'Autosaved');
     label.title=issue||'Saved on this device. '+portable.message();
   }
   function persist(){
     if(!live())return true;
     try{
       rev=store45(fileNo,rev,{endless,id,kit,speed:c.speed(),save:game.snapshot()});
       issue='';
     }catch(e){
       issue=e.name==='QuotaExceededError'?'Device storage is full. Free up space, then retry.':e.message||'Check your storage and try again.';
     }
     message45();return !issue;
   }
   const hide45=()=>{if(document.hidden)persist()};
   const timer45=setInterval(()=>{if(live()&&s.mode==='attack'&&!c.paused()&&!guard)persist()},4000);
   window.addEventListener('pagehide',persist);
   document.addEventListener('visibilitychange',hide45);
   ui.cleanup(()=>{
     clearInterval(timer45);window.removeEventListener('pagehide',persist);
     document.removeEventListener('visibilitychange',hide45);
     if(guard){guard.close();guard.remove();guard=null}
   });
   // A modal of its own keeps keyboard input out of the board and traps focus.
   function prompt45(title,description,buttons,cancel){
     if(guard)return;
     const box=guard=document.createElement('dialog');
     box.className='game41 keep41 prompt45';box.setAttribute('aria-labelledby','promptTitle45');
     box.setAttribute('aria-describedby','promptBody45');
     box.innerHTML=`<header><h2 id="promptTitle45">${esc(title)}</h2>${closeBtn()}</header>
       <div class="decision45"><p id="promptBody45">${esc(description)}</p><div>${buttons.map(([act,label,cls])=>btn(act,label,cls)).join('')}</div></div>`;
     function done(act){
       const choice=buttons.find(b=>b[0]===act);
       box.close();box.remove();guard=null;
       if(choice)choice[3]();else cancel?.();
     }
     box.oncancel=e=>{e.preventDefault();done('exit')};
     box.onkeydown=e=>e.stopPropagation();
     box.onclick=e=>{const el=e.target.closest('[data-go]');if(el)done(el.dataset.go)};
     document.body.append(box);box.showModal();
     box.querySelector('.decision45 button').focus({preventScroll:true});
   }
   d.beforeExit=()=>{
     if(guard)return true;
     if(!live())return false;
     const resume=s.mode==='attack'&&!c.paused();
     if(resume)c.pause();
     const stay=()=>{if(resume&&c.paused()&&!document.hidden)c.pause()};
     function leave(){
       if(persist()){
         runningSave=false;ui.close(true);
         if(portable.active)portable.sync();
         return;
       }
       prompt45('Couldn’t save file '+fileNo,issue+' Leaving now discards changes since your last successful save.',[
         ['stay','Keep playing','',stay],['retry','Retry save','gold41',leave],
         ['unsaved','Exit without saving','danger45',()=>{runningSave=false;ui.close(true)}]
       ],stay);
     }
     persist();
     prompt45('Save and exit Lantern Keep?',`Are you sure you want to exit this game? ${modeText()} · Wave ${s.wave} will autosave to file ${fileNo}. ${s.mode==='attack'?'When you return, the wave will be paused.':'Your towers, lives and gold will be here when you return.'}`,[
       ['stay','Keep playing','',stay],['saveexit','Save and exit','gold41',leave]
     ],stay);
     return true;
   };
   function use45(f,resume,mode){
     if(read45(f.n)?.rev!==f.rev){
       selectMode('A save changed. Please choose a file again.');return;
     }
     const saved=resume?f.data:null;
     fileNo=f.n;rev=f.rev;endless=saved?saved.endless:mode;issue='';
     id=p.owned.includes(saved?.id)?saved.id:p.wear;
     c.setSpeed(saved?.speed);
     begin(saved);
   }
   function new45(f){
     const old=f.data&&!f.data.done;
     const detail=f.broken?'This file can’t be read. Starting a new game replaces it.':old?
       `This file holds a ${f.data.endless?'Endless':'Classic'} game at wave ${f.data.save.wave}. Pick a mode to permanently replace it.`:
       'Build defenders on the grass and protect the gate. Answer a question to start each wave. A correct first try earns 15 extra gold.';
     const choice=mode=>{
       if(!old&&!f.broken)return use45(f,false,mode);
       prompt45('Replace file '+f.n+'?',`The previous game will be lost. Start a new ${mode?'Endless':'Classic'} game in file ${f.n}?`,[
        ['cancel','Cancel','',()=>{}],['replace','Replace file '+f.n,'danger45',()=>use45(f,false,mode)]
       ]);
     };
     prompt45('New game · File '+f.n,detail,[
       ['standard','Classic · 10 waves','gold41',()=>choice(false)],['endless','Endless · ∞','',()=>choice(true)]
     ]);
   }
   function begin(saved){
     stored=false;slot=hover=-1;kit=kits[saved?.kit]?saved.kit:0;cursor=1;seen='';fx=[];zoom=1;quiet=reduced();rosterOpen=false;
     game=fortress(p,notify,endless,saved?.save);s=game.s;runningSave=true;
     d.classList.remove('files45');d.classList.add('play44');
     d.innerHTML=`<header><h2>${atlas44(8)}<span>Lantern Keep<small id="keepStatus45"></small></span></h2><div class="counters44">
       <b id="wave41"></b><b id="lives41"></b><b id="gold41"></b><b id="hits41"></b></div><div id="actions41"></div></header>
       <div class="layout44">
        <div class="left44"><div class="pan44" aria-label="Map viewport">
         <div class="map44">${landscape44()}<div class="reach44" hidden></div>
          <div class="grid44" role="group" aria-label="Tower grid. Arrow keys move, Enter builds or manages a tower.">
           ${pads.map((pos,i)=>btn('pad-'+i,'','tile44',`style="${place44(pos)}" tabindex="${i===cursor?0:-1}" aria-label="Build at ${coord44(i)}"`)).join('')}
          </div><div class="units44"></div><canvas width="1600" height="960" aria-hidden="true"></canvas>
         </div>
        </div>
        <div class="bottom44"><span id="hint44" role="status">Choose a card and tap a grass square to build.</span>
          <div>${btn('minus','−','','aria-label="Zoom out"')}${btn('fit','Fit','','aria-label="Fit map"')}${btn('plus','+','','aria-label="Zoom in"')}</div>
        </div></div>
        <div class="shelf44"><div id="picker44"></div><div id="waveAction44"></div></div>
       </div>${c.cover()}`;
     tiles=Array.from(d.querySelectorAll('.tile44'));boardEl=sel('.map44');scroll=sel('.pan44');
     layer=sel('.units44');canvas=sel('canvas');range=sel('.reach44');
     const grid=sel('.grid44');
     const which=e=>Number(e.target.closest('.tile44')?.dataset.go.slice(4));
     grid.addEventListener('pointerover',e=>{if(e.pointerType!=='touch')preview(which(e))});
     grid.addEventListener('pointerleave',()=>preview(-1));
     grid.addEventListener('focusin',e=>{const i=which(e);if(Number.isInteger(i)){focusCell(i,false);preview(i)}});
     grid.addEventListener('focusout',()=>preview(-1));
     grid.addEventListener('keydown',e=>{
       const delta={ArrowUp:[0,-1],ArrowDown:[0,1],ArrowRight:[1,0],ArrowLeft:[-1,0]}[e.key];
       if(!delta)return;e.preventDefault();
       const [x,y]=pads[cursor].map(v=>Math.floor(v/48));
       for(let r=1;r<25;r++){
         const u=x+delta[0]*r,v=y+delta[1]*r;
         if(u<1||u>23||v<1||v>13)break;
         const n=sites44.get(u+25*v);
         if(n!=null){focusCell(n,true);return}
       }
     });
     s.towers.forEach((t,i)=>{if(t)tile(i)});
     setZoom(1);menu();redraw();d.scrollTop=0;
     if(saved)message45();else persist();
     if(s.mode==='attack'){
       say('Wave '+s.wave+' restored. You can build or upgrade during the wave.');
       c.start();c.pause();
     }else{
       if(saved)say('File '+fileNo+' restored. Build or answer to start the next wave.');
       find('kit-'+kit)?.focus({preventScroll:true});
     }
     if(!quiet)boardEl.animate([{opacity:.35,scale:1.02},{opacity:1,scale:1}],400);
   }
   function focusCell(i,take){
     tiles[cursor].tabIndex=-1;cursor=i;tiles[i].tabIndex=0;
     if(take){tiles[i].focus({preventScroll:true});tiles[i].scrollIntoView({block:'nearest',inline:'nearest'})}
   }
   function setZoom(v){
     const k=zoom,xx=(scroll.scrollLeft+scroll.clientWidth/2)/k,yy=(scroll.scrollTop+scroll.clientHeight/2)/k;
     zoom=Math.max(1,Math.min(4,v));boardEl.classList.toggle('fit44',zoom===1);boardEl.style.width=zoom*100+'%';
     scroll.scrollLeft=xx*zoom-scroll.clientWidth/2;scroll.scrollTop=yy*zoom-scroll.clientHeight/2;
     find('fit').textContent=zoom===1?'Fit':zoom+'×';
     find('plus').disabled=zoom>=4;find('minus').disabled=zoom<=1;
   }
   function stats(){
     const text=(q,v)=>{const e=sel(q);if(e&&e.textContent!==v)e.textContent=v};
     const k=[s.mode,s.wave,s.lives,s.gold,s.kills].join();
     if(k===seen)return;seen=k;
     text('#wave41','Wave '+s.wave+(endless?' / ∞':' / 10'));
     text('#lives41','♥ '+s.lives+' / 10');
     text('#gold41','◆ '+s.gold+' gold');
     text('#hits41',s.kills+(s.kills===1?' KO':' KOs'));
     const u=find('upgrade'),t=current();
     if(u&&t)u.disabled=t.level>=3||s.gold<upgradeCost(t)||(!hasFighter44(s)&&s.gold-upgradeCost(t)<60);
     if(t&&find('sell'))find('sell').disabled=t.type!==5&&s.towers.filter(o=>o&&o.type!==5).length===1&&s.gold+Math.floor(.7*t.cost)<60;
     kits.forEach((spec,i)=>find('kit-'+i)?.classList.toggle('poor44',s.gold<spec.cost));
     if(find('launch')){
       find('launch').disabled=asking||s.mode!=='ready'||!hasFighter44(s);
       text('[data-go="launch"]',actionLabel());
     }
   }
   function preview(i){
     hover=i;
     if(!pads[i]||rosterOpen)i=slot;
     if(!pads[i]){range.hidden=true;return}
     const t=s.towers[i]||{type:kit,id:gear(kit),level:1},r=radius(t),col=kits[t.type].tone;
     range.hidden=false;range.classList.toggle('ghost44',!s.towers[i]);
     range.style.cssText=place44(pads[i])+'width:'+Math.max(40,2*r)/12+'%;--tone:'+col;
     range.innerHTML=!s.towers[i]?`<div style="width:${4800/Math.max(40,2*r)}%">${face44(t.id)}</div>`:'';
   }
   function tile(i){
     const t=s.towers[i],b=tiles[i];
     b.classList.toggle('built44',!!t);
     b.setAttribute('aria-label',t?name(t)+' level '+t.level+' at '+coord44(i)+'. Manage':'Build at '+coord44(i));
     b.style.setProperty('--tone',t?kits[t.type].tone:'#ecffbb');
     b.innerHTML=t?face44(t.id)+`<b>${['➶','❄','✹','➤','✦','◆','✧'][t.type]}${t.level}</b>`:'';
   }
   function menu(restore){
     const t=current(),list=sel('#picker44'),action=sel('#waveAction44');
     if(sel('#actions41').dataset.phase!==s.mode){
       sel('#actions41').dataset.phase=s.mode;
       sel('#actions41').innerHTML=s.mode==='ready'?`<span class="mode44">${modeText()}</span>`+closeBtn():c.tools()+closeBtn();
     }
     d.classList.toggle('attacking44',s.mode==='attack');
     const oldTop=list.scrollTop;
     const back=btn('backcards','Defenders','return44');
     if(rosterOpen){
       list.innerHTML=`<div class="title44">${back}<strong>Companion</strong></div>
        <div class="picks44">${p.owned.filter(k=>crew[k]).map(k=>btn('pick-'+k,face44(k)+`<span>${esc(crew[k][0])}</span><small>${families[element(k)]} · ${['Guard','Ranger','Mystic','Healer'][role(k)]}</small>`,'',`aria-pressed="${id===k}" title="${esc(towerGifts[role(k)]+' · '+gifts43[element(k)])}"`)).join('')}</div>`;
     }else if(t){
       const k=kits[t.type],up=upgradeCost(t),r=radius(t);
       const details=z=>z.type===5?'+'+payout44(z)+' gold per wave':damage44(z,p)+' damage · '+num44(radius(z)/48)+' tiles'+(k.push?' · '+num44(k.push*(1+.2*(z.level-1))/48)+' push':z.type===6?' · +'+mark44(z)+' gold':'');
       list.innerHTML=`<div class="title44">${back}<strong>Tile ${coord44(slot)}</strong></div>
         <div class="manage44" style="--tone:${k.tone}"><div class="hero44">${face44(t.id)}
         <div><strong>${esc(name(t))}</strong><small>Level ${t.level} / 3</small></div></div>
         <p>${esc(powerText(t))}</p>
         <b>${details(t)}</b>${t.level<3?`<small>Next · ${details({...t,level:t.level+1})}</small>`:''}
         <div class="edit44">${btn('upgrade',t.level===3?'Max level':'Upgrade'+coin(up),'gold41',t.level===3?'disabled':'')}
         ${r?btn('aim','Target · '+(t.strong?'Strongest':'First')):''}${btn('sell','Sell +'+Math.floor(.7*t.cost)+' gold','sell44')}</div>
         </div>`;
     }else{
       const k=kits[kit];
       list.innerHTML=`<div class="title44"><strong>Defenders</strong><small>Pick &amp; place</small></div>
         <div class="cards44">${kits.map((z,i)=>btn('kit-'+i,
          `<span class="price44">${coin(z.cost)}</span><span class="face44">${face44(gear(i))}</span>
          <strong>${z.name}</strong><small>${z.text}</small>`,
          'card44 kind'+i,`aria-label="${z.name}, ${z.cost} gold, ${z.text}" aria-pressed="${kit===i}" title="${z.info}" style="--tone:${z.tone}"`)).join('')}
          ${btn('swap',`<span class="face44">${face44(id)}</span><strong>${esc(crew[id][0])}</strong><small>Swap hero</small>`,'card44 swap44','aria-label="Swap companion for Arrow, Frost and Flare"')}</div>
         <div class="info44">${esc(kit<3?powerText({id,type:kit}):k.info)}</div>`;
     }
     list.scrollTop=restore?oldTop:0;
     if(!find('launch'))action.innerHTML=btn('launch',actionLabel(),'start41');
     sel('.chosen44')?.classList.remove('chosen44');
     if(t)tiles[slot].classList.add('chosen44');
     preview(hover);seen='';stats();
     if(restore)find(restore)?.focus({preventScroll:true});
   }

   function notify(kind,x){
     if(quiet)return;
     if(kind==='shoot'){
       const face=tiles[x.slot]?.firstElementChild;
       face?.animate([{translate:'0 0'},{translate:'0 -18%',rotate:'-10deg',scale:1.18,offset:.42},{translate:'0 0'}],265);
       return;
     }
     if(kind==='leak'||kind==='pay'){
       if(kind==='pay'){
         tiles[x.slot]?.animate([{filter:'brightness(1)'},{filter:'brightness(2)'},{filter:'brightness(1)'}],680);
         return;
       }
       sel('#lives41').animate([{backgroundColor:'#ea425d'},{backgroundColor:'transparent'}],400);
     }
     const [u,v]=kind==='impact'?x.target.pos:x.pos,sz=[26,37,78,45,88,0,27];
     if(kind==='push')return;
     const kill=kind==='kill',leak=kind==='leak';
     if(fx.length<190)fx.push({x:u,y:v,time:s.time,life:kill?.79:.38,tone:kill?'#ffe86e':leak?'#ff776c':kits[x.type].tone,
       text:kill?'+'+x.loot:leak?'−'+[1,1,2,5][x.k]+' ♥':'',size:sz[x.type],type:x.type,count:x.type===0?5:13});
   }
   function redraw(){
     stats();const dead=new Set(layer.children);
     for(const m of s.mobs){
       if(!m.node){
         const e=m.node=document.createElement('div');e.className='mob41 mob'+m.k;
         e.innerHTML=bar(m.hp,m.max)+monster(m.k);e.setAttribute('aria-hidden','true');layer.append(e);
       }
       const e=m.node;dead.delete(e);
       e.style.left=m.pos[0]/12+'%';e.style.top=m.pos[1]/7.2+'%';
       e.firstChild.firstChild.style.width=100*m.hp/m.max+'%';
       e.classList.toggle('marked44',m.mark>0);e.classList.toggle('push44',m.back>0);
       e.style.filter=m.hit?'brightness(1.8)':m.slow?'drop-shadow(0 0 6px #99ffff) hue-rotate(72deg)':'';
       if(m.lastX!==undefined&&m.lastX!==m.pos[0])e.lastElementChild.style.scale=m.lastX>m.pos[0]?'1 1':'-1 1';
       m.lastX=m.pos[0];
     }
     dead.forEach(e=>e.remove());paint44(canvas,s,fx,quiet);
   }
   function finish(){
     if(stored)return;stored=true;runningSave=false;
     const user=read(),win=!endless&&s.won===10,coins=s.won*3+(win?35:0);
     user.coins+=coins;user.xp+=s.won*2;if(!endless)user.keep41=Math.max(user.keep41||0,s.won);
     logGame(user,{name:'Lantern Keep',title:s.won+(endless?' endless waves':' / 10 waves'),vale38:s.kills+' KOs',coins});
     let saved=true;try{
       // Retire the checkpoint before awarding coins, so it cannot be replayed.
       rev=store45(fileNo,rev,{endless,done:true,win,won:s.won,kills:s.kills});
       put(user)
     }catch{saved=false}
     d.classList.remove('play44','attacking44');
     d.innerHTML=`<header><h2>Lantern Keep</h2>${closeBtn()}</header><div class="banner41 intro44">
       ${atlas44(win?4:5)}<small>${s.won} ${endless?'endless':'/ 10'} waves cleared · ${s.kills} KOs</small><h3>${win?'The gate stands!':'The gate fell'}</h3>
       <p>${saved?'+'+coins+' coins · +'+s.won*2+' XP · Best wave '+(endless?user.endless43||0:user.keep41):'Progress could not be saved.'}</p>${btn('again','Play again','gold41')} ${btn('exit','Back to games')}</div>`;
     d.scrollTop=0;find('again').focus({preventScroll:true});
   }
   d.action=cmd=>{
     if(guard||asking)return;
     if(c.act(cmd)){if(cmd==='pause'||cmd==='speed')persist();return}
     if(cmd==='again'){selectMode();return}
     if(!runningSave&&/^(new|load)-[123]$/.test(cmd)){
       const f=files[Number(cmd.at(-1))-1];
       if(cmd.startsWith('new-'))new45(f);else if(f.data?.save)use45(f,true);
       return;
     }
     if(!s||s.mode==='end')return;
     const [a,n]=cmd.split('-'),i=+n;
     if(a==='plus'||a==='minus'||a==='fit'){setZoom(a==='fit'?1:zoom+(a==='plus'?.5:-.5));return}
     if(a==='pad'){
       focusCell(i,false);
       if(s.towers[i]){
         slot=slot===i?-1:i;rosterOpen=false;menu();
         say(slot<0?'Choose a grass square to build.':'Manage this defender or choose another tower.');
         return;
       }
       if(current()||rosterOpen){slot=-1;rosterOpen=false;menu();say('Pick a defender, then tap a grass square.');return}
       const spec=kits[kit];
       if(!game.build(i,kit,gear(kit))){
         say(s.gold<spec.cost?'Need '+(spec.cost-s.gold)+' more gold for '+spec.name+'.':bankers44(s)>=3?'Three Micas is the limit.':'Keep 60 gold for your first fighter.');return;
       }
       tile(i);preview(hover);stats();persist();
       if(!quiet)tiles[i].animate([{scale:.4,rotate:'-14deg'},{scale:1.25,rotate:'6deg',offset:.62},{scale:1,rotate:'0deg'}],355);
       say(spec.name+' built at '+coord44(i)+'. Tap the tower to upgrade or sell.');
       return;
     }
     if(a==='kit'&&kits[i]){
       kit=i;slot=-1;rosterOpen=false;menu(cmd);
       say(kits[i].name+' · '+kits[i].cost+' gold. Tap a grass square to build.');return;
     }
     if(a==='swap'){rosterOpen=true;slot=-1;menu();say('Pick a companion for Arrow, Frost and Flare.');find('pick-'+id)?.focus();return}
     if(a==='pick'&&p.owned.includes(i)){id=i;if(kit>=3)kit=0}
     if(a==='pick'||a==='backcards'){
       rosterOpen=false;slot=-1;menu('kit-'+kit);say('Select a grass square to place '+kits[kit].name+'.');return;
     }
     if(['aim','upgrade','sell'].includes(a)&&current()){
       const t=current(),at=slot;
       if(!game.manage(at,a))return;
       if(a==='sell'){slot=-1;say('Sold for '+Math.floor(.7*t.cost)+' gold.')}else if(a==='upgrade')say(name(t)+' reached level '+t.level+'.');
       tile(at);menu(a==='sell'?'kit-'+kit:cmd);persist();return;
     }
     if(a==='launch'&&s.mode==='ready'&&hasFighter44(s)){
       asking=true;
       return studio43.gate('Lantern Keep · Wave '+(s.wave+1),deck,bonus=>{
         asking=false;if(!d.open||s.mode!=='ready')return;
         if(bonus)s.gold+=15;
         game.launch();if(s.mode==='attack')c.start();slot=-1;rosterOpen=false;menu();persist();
         say((bonus?'First try! +15 gold. ':'')+(s.wave%5===0?'Boss incoming! Protect the gate.':'You can build or upgrade during the wave.'));
       },()=>{asking=false});
     }
   };
   d.addEventListener('keydown',e=>{
     if(!live()||guard||asking||e.altKey||e.metaKey||e.ctrlKey||e.repeat||d.classList.contains('paused41'))return;
     if(/^[1-7]$/.test(e.key)){e.preventDefault();d.action('kit-'+(+e.key-1));focusCell(cursor,true)}
   });
   function selectMode(warning=''){
     files=files45.map(file45);runningSave=false;s=game=null;asking=false;
     d.classList.remove('play44','attacking44','paused41');d.classList.add('files45');
     function card45({n,data,broken}){
       const saved=data?.save,active=!!saved,done=!!data?.done;
       const mode=data?.endless?'Endless':'Classic';
       const state=broken?'Unavailable':!data?'Empty':done?(data.win?'Victory':'Game over'):saved.mode==='attack'?'In wave':'Building';
       const title=active?mode+' · Wave '+saved.wave:done?mode+' · '+data.won+' cleared':broken?'Unreadable save':'New adventure';
       const count=active?saved.towers.filter(Boolean).length:0;
       const desc=active?`<span>♥ ${saved.lives} lives</span><span>◆ ${num(saved.gold)} gold</span><span>${count} tower${count===1?'':'s'}</span>`:done?
         `${num(data.kills)} KOs · ${data.win?'Gate defended':'Gate fell'}`:broken?'Choose a different file or start over.':'Classic or Endless';
       return `<article class="${active?'used45':''}" aria-label="File ${n}">
        <div class="tag45"><strong>File ${n}</strong><span>${state}</span></div>
        <div class="land45">${atlas44([4,8,5][n-1])}</div>
        <div class="info45"><h3>${title}</h3><div>${desc}</div>
          <small>${data?esc(new Date(data.at).toLocaleString(undefined,{month:'short',day:'numeric',hour:'numeric',minute:'2-digit'})):broken?'Couldn’t load this file':'No game saved yet'}</small></div>
        <div class="play45">${active?btn('load-'+n,'Resume','gold41','aria-label="Resume file '+n+'"'):''}
        ${btn('new-'+n,active||broken?'Start over':'New game',active?'sub45':'','aria-label="'+(active||broken?'Start over in file ':'New game in file ')+n+'"')}</div>
       </article>`;
     }
     d.innerHTML=`<header><h2>Lantern Keep</h2>${closeBtn()}</header>
      <section class="choose45"><div class="head45"><div><small>Tower defence</small><h3>Choose a save file</h3></div><b>Best endless wave · ${num(read().endless43)}</b></div>
        <p>${portable.active?'Autosaves on this device and syncs with your account.':'Guest saves stay in this browser on this device.'} Each wave uses your current question set.</p>
        ${warning?'<p role="alert">'+esc(warning)+'</p>':''}
        <div class="slots45">${files.map(card45).join('')}</div>
        <div class="keys45"><span>1–7 &nbsp; Defenders</span><span>Arrows &nbsp; Move</span><span>Enter &nbsp; Build</span><span>P &nbsp; Pause</span></div>
      </section>`;
     d.scrollTop=0;
     const latest=files.filter(f=>f.data?.save).sort((a,b)=>b.data.at-a.data.at)[0];
     find(latest?'load-'+latest.n:'new-1')?.focus({preventScroll:true});
   }
   selectMode();
 }

 return {board,progress,rally,tower,role,skill,roster,lineup,card,burst,fighter,power};
})();

