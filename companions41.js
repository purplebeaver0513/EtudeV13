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
   return {start,stop,reset(){stop();paused=false;ui.d.classList.remove('paused41')},act,tools,cover,pause,paused:()=>paused,speed:()=>speed,setSpeed:n=>{speed=n===2?2:1}};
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
   {name:'Mica',cost:85,range:0,damage:0,period:0,tone:'#ffdb70',text:'+18 per wave',info:'Earns gold after each full wave. Attacks at level 5. Limit of three.',guest:-2},
   {name:'Buzzby',cost:75,range:148,damage:10,period:.78,tone:'#ffb663',text:'+4 per mark',info:'Marks a foe for bonus gold on any KO. Only the strongest mark counts.',guest:-3}
 ];
 // Lantern Keep · Each hero keeps the same signature across weapon choices.
 // Character, move, illustrated projectile, choreography, targets, effect, recharge.
 const catalog48=[
   ['Pip','Dam Break','drop','tide','row','push',6],
   ['Purple Beaver','Violet Eclipse','star','eclipse','sky','rift',9],
   ['Ramsey','Gale Rush','gust','charge','line','launch',7],
   ['Tumble','Fault Line','hammer','quake','pack','launch',8],
   ['Mica','Treasure Shower','coin','rain','bank','mint',10],
   ['Buzzby','Honey Heist','honey','swarm','chain','treasure',7],
   // Willow Woods
   ['Saffron','Foxfire Chase','fire','twins','pair','finish',6],
   ['Fern','Lily Lock','lily','bloom','ring','bind',7],
   ['Peach','Petal Pounce','flower','hop','near','quick',5],
   ['Bran','Midnight Hunt','feather','dive','prey','expose',6],
   ['Clover','Briar Roll','leaf','wheel','row','sunder',6],
   ['Sol','Forest Coronation','crown','rise','field','rally',8],
   ['Hazel','Acorn Avalanche','nut','rain','pack','push',6],
   ['Brook','Otter Slide','drop','skip','line','chill',5],
   ['Morel','Spore Cloud','cap','bloom','ring','expose',7],
   ['Bramble','Thorn Volley','thorn','fan','fan','retort',5],
   ['Turnip','Root Harvest','root','rise','pack','bind',7],
   ['Wick','Candle Tunnel','fire','rise','trail','first',5],
   ['Rowan','Timber Drill','feather','charge','solo','sunder',5],
   ['Nectar','Hummingbird Waltz','flower','swarm','chain','rally',7],
   ['Alder','Emerald Maul','claw','slash','heavy','bind',7],
   // Cosmic Reef
   ['Drift','Bubble Lift','bubble','rise','twin','push',5],
   ['Coral','Star Reef','star','bloom','ring','first',6],
   ['Wisp','Moon Veil','moon','spiral','field','chill',7],
   ['Nova','Comet Claws','claw','dive','prey','finish',6],
   ['Frost','Ice Floe','ice','tide','row','chill',6],
   ['Aurora','Dragonlight','star','beam','line','giant',7],
   ['Lyra','Constellation','star','chain','chain','expose',7],
   ['Bubbles','Foam Trail','bubble','skip','trail','chill',5],
   ['Orbit','Eightfold Coil','moon','wheel','solo','bind',6],
   ['Prism','Prism Split','gem','fan','fan','sunder',6],
   ['Tide','Lunar Current','moon','tide','near','push',6],
   ['Nebula','Nebula Clasp','claw','twins','pair','bind',6],
   ['Sail','Chart the Stars','star','rain','pack','bounty',7],
   ['Opal','Oracle Pulse','gem','spiral','field','expose',7],
   ['Triton','Deepwater Breach','wave','hop','heavy','push',6],
   // Ember Peaks
   ['Pebble','Boulder Bounce','rock','skip','chain','push',6],
   ['Cinder','Coal Spark','fire','bolt','twin','sunder',5],
   ['Summit','Cliff Kick','hoof','hop','solo','push',5],
   ['Flint','Anvil Sparks','hammer','slash','pack','sunder',7],
   ['Caldera','Magma Shell','rock','bloom','ring','giant',8],
   ['Solstice','Phoenix Dive','fire','dive','fan','rally',8],
   ['Maple','Lantern Burst','lantern','bloom','near','expose',6],
   ['Coal','Cinder Dash','fire','charge','line','finish',5],
   ['Crag','Rockfall','rock','rain','row','bind',6],
   ['Nugget','Gold Rush','coin','skip','pair','bounty',6],
   ['Gale','Thermal Spiral','feather','spiral','pack','quick',6],
   ['Kindle','Wildfire Run','fire','tide','row','first',6],
   ['Magma','Lava Ram','hoof','charge','heavy','sunder',6],
   ['Talon','Red Sky Rake','claw','rain','trail','finish',6],
   ['Helio','Solar Roar','sun','rise','field','giant',8],
   // Frostlight Fjord
   ['Ripple','Seal Splash','drop','hop','twin','chill',5],
   ['Skipper','Arctic Dive','wave','dive','solo','first',5],
   ['Flurry','Snowfall','ice','rain','pack','chill',6],
   ['Boreal','North Wind','gust','tide','fan','push',6],
   ['Glacier','Crystal Cage','ice','rise','heavy','expose',7],
   ['Polaris','Polar Lights','ice','beam','line','bind',7],
   ['Fjord','Tusk Toss','thorn','hop','pair','push',6],
   ['Birch','Frost Burrow','leaf','rise','trail','bind',5],
   ['Snowcap','Winter Plumage','feather','fan','fan','chill',6],
   ['Aspen','Glacial Arrow','arrow','beam','solo','chill',5],
   ['Halo','Snow Halo','ice','wheel','ring','chill',7],
   ['Harbour','Tidal Lance','thorn','tide','line','sunder',6],
   ['Shiver','Glacier Fangs','ice','slash','prey','chill',5],
   ['Tundra','Antler Sweep','thorn','slash','near','bind',6],
   ['Vesper','Midnight Howl','moon','swarm','chain','chill',7],
   // Clockwork City
   ['Tick','Alarm Call','gear','rise','near','rally',6],
   ['Socket','Socket Wrench','gear','wheel','twin','quick',5],
   ['Sprig','Springboard','bolt','hop','pair','quick',5],
   ['Pendulum','Time Stop','clock','twins','field','bind',8],
   ['Rivet','Iron Charge','gear','charge','line','push',6],
   ['Aurelis','Golden Talons','claw','bolt','heavy','giant',7],
   ['Aero','Air Mail','feather','twins','pair','first',5],
   ['Cog','Flying Gears','gear','fan','fan','quick',5],
   ['Key','Windup Whirl','key','spiral','ring','quick',6],
   ['Parcel','Special Delivery','mail','dive','solo','bounty',5],
   ['Torque','Torque Twist','gear','spiral','prey','sunder',6],
   ['Tempo','Second Hand','clock','wheel','ring','rally',7],
   ['Rotor','Rotor Wash','gust','wheel','ring','push',7],
   ['Bolt','Live Wire','bolt','bolt','chain','sunder',6],
   ['Argos','Brass Stampede','hoof','quake','row','giant',7],
   // Blossom Festival
   ['Petal','Sakura Gust','flower','tide','row','rally',6],
   ['Taiko','Thunder Drum','drum','quake','field','push',8],
   ['Momo','Lantern Parade','lantern','twins','pair','expose',6],
   ['Yuzu','Citrus Spin','fruit','wheel','ring','finish',7],
   ['Tsuru','Crane Dance','feather','swarm','chain','first',6],
   ['Hikari','Nine Lanterns','lantern','swarm','field','finish',8],
   ['Hana','Petal Trail','flower','skip','trail','rally',5],
   ['Ren','Silk Fan','leaf','fan','fan','expose',6],
   ['Sakura','Cherry Rain','flower','rain','pack','rally',7],
   ['Usagi','Moon Hop','lantern','hop','near','bounty',6],
   ['Marigold','Parasol Spin','flower','wheel','ring','bounty',7],
   ['Kohaku','Ribbon Current','wave','twins','pair','chill',6],
   ['Bamboo','Reed Whistle','leaf','chain','chain','bind',7],
   ['Lotus','Swan Lake','lily','spiral','field','first',7],
   ['Hibiki','Festival Finale','drum','rise','pack','giant',8],
   // Sunlit Dunes
   ['Atlas','Compass Point','star','wheel','solo','expose',6],
   ['Oasis','Desert Spring','drop','rise','near','chill',6],
   ['Jasper','Scarab Swarm','gem','swarm','chain','bounty',7],
   ['Reed','Golden Script','feather','slash','trail','expose',5],
   ['Zahra','Wishing Stars','star','twins','twin','rally',6],
   ['Aten','Sun Spear','sun','beam','solo','giant',7],
   ['Scout','Lookout Signal','sun','bolt','solo','rally',5],
   ['Sirocco','Sandstorm','gust','spiral','field','sunder',7],
   ['Mirage','Phantom Paws','claw','skip','trail','quick',5],
   ['Dash','Dune Sprint','feather','tide','row','quick',5],
   ['Topaz','Scorpion Sting','gem','charge','solo','finish',5],
   ['Dorado','Coin Roll','coin','wheel','row','bounty',6],
   ['Sahara','Gilded Horns','thorn','twins','pair','giant',7],
   ['Lapis','Cobra Strike','gem','bolt','prey','first',5],
   ['Raia','Sunset Swoop','sun','dive','prey','giant',6],
   // Fossil Valley
   ['Pollen','Seed Shower','nut','fan','fan','first',6],
   ['Briar','Triceratops Rush','thorn','charge','trail','push',6],
   ['Amber','Amber Trap','gem','rise','pair','sunder',6],
   ['Zephyr','Wing Shear','gust','slash','fan','finish',6],
   ['Indigo','Raptor Pursuit','claw','charge','prey','quick',5],
   ['Regent','Royal Bite','crown','slash','heavy','finish',7],
   ['Chalk','Buried Cache','rock','rise','trail','bounty',6],
   ['Moss','Marsh Snap','leaf','twins','twin','finish',5],
   ['Ammon','Ammonite Coil','gem','wheel','twin','bind',6],
   ['Echo','Echo Call','wave','chain','chain','quick',6],
   ['Woolly','Mammoth Quake','rock','quake','heavy','chill',6],
   ['Thorn','Tail Mace','hammer','wheel','ring','sunder',7],
   ['Fizz','Catalyst Fizz','bubble','bloom','pack','expose',7],
   ['Delta','River Ambush','wave','rise','heavy','first',6],
   ['Sabre','Fossil Blades','claw','fan','fan','giant',7]
 ];

 const cap48=5,windTime48=.48,impactTime48=.6;
 const patterns48={
   solo:[1,230,'One target'],
   twin:[2,157,'Target and closest neighbour'],
   pair:[2,154,'Target and strongest other foe in range'],
   near:[3,116,'Target and two closest to the tower'],
   row:[4,102,'Four foes along the road'],
   line:[5,106,'Five foes in a straight line'],
   ring:[6,87,'Six foes around the target'],
   pack:[4,113,'Four foes in a tight group'],
   field:[7,80,'Seven foes in tower range'],
   chain:[5,91,'Five foes in a chain'],
   trail:[4,111,'Target and three trailing foes'],
   fan:[5,98,'Five foes in a cone'],
   prey:[2,165,'Target and weakest other foe in range'],
   heavy:[3,125,'Target and two toughest nearby foes'],
   sky:[9,120,'Nine foes anywhere on the road'],
   bank:[3,68,'Three leading foes anywhere on the road']
 };
 const effects48={
   chill:'Slows for 4s. Ice enemies resist.',
   bind:'Roots for 1.4s, or 0.4s on bosses.',
   push:'Pushes back 2 tiles. Bosses resist.',
   launch:'Pushes back 4 tiles. Bosses resist.',
   sunder:'Deals double damage to shields and armour.',
   finish:'Deals double damage below half health.',
   first:'Deals double damage above 75% health.',
   expose:'Targets take 30% more damage for 4s.',
   giant:'Deals double damage to bosses.',
   retort:'Deals double damage to dashing or enraged foes.',
   bounty:'Marks targets for 6 bonus gold per KO.',
   treasure:'Marks targets for 24 bonus gold per KO.',
   quick:'Doubles normal firing speed for 4s.',
   rally:'Nearby fighters fire 50% faster for 4s.',
   rift:'Stops time for 1s and cracks shields for double damage.',
   mint:'Adds 4 gold for each enemy hit.'
 };
 const byHero48=new Map(catalog48.map(([hero,name,glyph,flight,pattern,effect,seconds])=>{
   const [limit,power,area]=patterns48[pattern];
   return [hero,{hero,name,glyph,flight,pattern,effect,seconds,limit,power,area,detail:effects48[effect]}];
 }));
 const move48=id=>byHero48.get(id<0?kits.find(k=>k.guest===id)?.name:crew[id]?.[0]);
 const spellPower48=(a,id,p)=>Math.round(a.power*(id<0?1:power(p,id)));
 const active48=t=>t.level===cap48;
 // Preview, gameplay and checkpoints share targeting, timing and charge rules.
 function aim48(t,mobs){
   let target=null;
   const pos=pads[t.slot],reach=radius(t);
   for(const m of mobs){
     if(m.hp<=0||(t.type!==5&&dist(pos,m.pos)>reach))continue;
     if(t.wind48&&m.id===t.lock48)return m;
     if(!target||(t.strong?m.hp+m.shield>target.hp+target.shield:m.travel>target.travel))target=m;
   }
   return target;
 }
 function targets48(a,src,reach,main,mobs){
   const list=[main];
   if(a.limit===1)return list;
   const left=mobs.filter(m=>m!==main&&m.hp>0);
   const closest=(a,b)=>dist(main.pos,a.pos)-dist(main.pos,b.pos);
   const lead=(a,b)=>b.travel-a.travel;
   const heavy=(a,b)=>b.hp+b.shield-a.hp-a.shield;
   const local=m=>dist(src,m.pos)<=reach;
   const line=m=>{
     const x=main.pos[0]-src[0],y=main.pos[1]-src[1],u=m.pos[0]-src[0],v=m.pos[1]-src[1],d=Math.hypot(x,y)||1;
     const ahead=(x*u+y*v)/d,across=Math.abs(x*v-y*u)/d;
     return ahead>0&&ahead<=reach+96&&across<=(a.pattern==='fan'?ahead*.78+10:32);
   };
   const pick=(filter,sort)=>list.concat(left.filter(filter).sort(sort).slice(0,a.limit-1));
   switch(a.pattern){
     case 'bank':case 'sky':return pick(()=>true,lead);
     case 'pair':return pick(local,heavy);
     case 'prey':return pick(local,(a,b)=>heavy(b,a));
     case 'near':return pick(local,(a,b)=>dist(src,a.pos)-dist(src,b.pos));
     case 'heavy':return pick(m=>dist(main.pos,m.pos)<=155,heavy);
     case 'field':return pick(local,lead);
     case 'twin':return pick(m=>dist(main.pos,m.pos)<=190,closest);
     case 'trail':return pick(m=>main.travel>=m.travel&&main.travel-m.travel<=215,lead);
     case 'row':return pick(m=>Math.abs(m.travel-main.travel)<=155,lead);
     case 'pack':case 'ring':return pick(m=>dist(main.pos,m.pos)<=(a.pattern==='pack'?88:135),closest);
     case 'line':case 'fan':return pick(line,lead);
     case 'chain':
       while(left.length&&list.length<a.limit){
         const last=list.at(-1);
         left.sort((a,b)=>dist(last.pos,a.pos)-dist(last.pos,b.pos));
         if(dist(last.pos,left[0].pos)>145)break;
         list.push(left.shift());
       }
       return list;
   }
 }
 function signatureHit48(a,m){
   switch(a.effect){
     case 'sunder':return m.shield>0||m.k===2||m.k===5?2:1;
     case 'finish':return m.hp<m.max*.5?2:1;
     case 'first':return m.hp>m.max*.75?2:1;
     case 'giant':return m.k===3?2:1;
     case 'retort':return m.rush?2:1;
     case 'rift':return m.shield>0?2:1;
     default:return 1;
   }
 }
 function moveStats48(t,p){
   const a=move48(t.id);
   return {...a,damage:spellPower48(a,t.id,p)};
 }
 function validCharge48(t){
   if(t.haste48!=null&&(!Number.isFinite(t.haste48)||t.haste48<0||t.haste48>4))return false;
   if(!active48(t))return !t.rest48&&!t.wind48&&!t.lock48;
   const a=move48(t.id);
   return !!a&&Number.isFinite(t.rest48??0)&&(t.rest48??0)>=0&&(t.rest48??0)<=a.seconds&&
      Number.isFinite(t.wind48??0)&&(t.wind48??0)>=0&&(t.wind48??0)<=windTime48&&(!t.wind48||(!t.rest48&&Number.isSafeInteger(t.lock48)&&t.lock48>0));
 }

 const upgradeCost=t=>Math.round(kits[t.type].cost*[.86,1.35,1.85,2.45,0][t.level-1]);
 const radius=t=>!kits[t.type].range?0:kits[t.type].range+12*(t.level-1)+(t.id>=0&&role(t.id)===1?18:0);
 const payout44=t=>[18,34,56,78,103][t.level-1],mark44=t=>[4,7,10,13,16][t.level-1],hasFighter44=s=>s.towers.some(t=>t&&t.type!==5);
 const bankers44=s=>s.towers.filter(t=>t&&t.type===5).length;
 const damage44=(t,p)=>Math.round(kits[t.type].damage*[1,1.78,2.95,4.1,5.35][t.level-1]*(t.id<0?1:power(p,t.id)*(role(t.id)===0?1.08:1)));

 const gifts43=['River · +1 gold per KO','Willow · roots on hit','Moon · every fourth shot doubles','Ember · splashes nearby foes','Frost · slows every target','Brass · 15% faster','Lotus · heals every third wave','Sun · +25% vs bosses','Fossil · +40% vs armour','Eternal · every fifth shot triples'];
 // Lantern Keep. The three original mobs keep their sprite and save IDs.
 // ID 3 represents a boss, whose species depends on its wave or raid level.
 const gateHP47=25;
 const roster47=[
  {name:'Moss Scout',hp:1,speed:119,harm:1,loot:5,skill:'swarm',note:'Travels in groups. Flare can hit several at once.',cost:1,count:2,tag:'Two scouts'},
  {name:'Duskwing',hp:.75,speed:168,harm:1,loot:5,skill:'flight',note:'Fast but fragile. Cover long stretches with Arrow.',cost:2,count:2,tag:'Two fast fliers'},
  {name:'Oak Sentinel',hp:1.9,speed:99,harm:2,loot:9,skill:'armour',note:'Resists pushes. Fossil defenders deal extra damage.',cost:2,count:1,tag:'Resists pushes'},
  null,
  {name:'Bolt Hare',hp:.83,speed:139,harm:1,loot:6,skill:'dash',note:'Dashes every three seconds. Use Frost to slow it.',cost:2,count:1,tag:'Dashes forward'},
  {name:'Crystalback',hp:1.45,speed:104,harm:2,loot:9,skill:'shell',note:'A crystal shield absorbs the first hits. Fossil defenders break through faster.',cost:3,count:1,tag:'Crystal shield'},
  {name:'Heartmoth',hp:.93,speed:114,harm:1,loot:7,skill:'heal',note:'Heals nearby allies every four seconds. Use Flare to catch it in the group.',cost:3,count:1,tag:'Heals allies'},
  {name:'Snowfang',hp:1.13,speed:144,harm:2,loot:7,skill:'ice',note:'Resists slow effects. Use Ramsey to push it back.',cost:2,count:1,tag:'Resists slows'}
 ];
 const bosses47=[
  {name:'Brass Tusk',hp:4.3,speed:96,skill:'dash',note:'Charges every three seconds. Slow it before the long turns.'},
  {name:'Sapphire King',hp:4.5,speed:88,skill:'shell',note:'Starts with a crystal shield. Aim your strongest towers at it.'},
  {name:'Bloom Stag',hp:5.35,speed:100,skill:'heal',note:'Restores health to itself and nearby allies. Concentrate fire to beat the healing.'},
  {name:'Rimewing',hp:5.9,speed:114,skill:'ice',note:'Shrugs off most of the cold. Use Arrow and Flare along its route.'},
  {name:'Cinder Crown',hp:6.7,speed:108,skill:'rage',note:'Below half health it charges and ignores pushes. Save firepower for the final turns.'}
 ];
 // Road enemies get five full waves per level. Boss rotation and rewards
 // follow the encounter number so players still earn the same upgrade gold.
 const wavesPerLevel49=5,maxEnemyLevel49=5;
 const classicWaves50=wavesPerLevel49*maxEnemyLevel49;
 const victory50=(s,endless)=>!endless&&s.lives>0&&s.won===classicWaves50;
 const level47=wave=>Math.min(maxEnemyLevel49,Math.max(1,Math.ceil(wave/wavesPerLevel49)));
 const bossTurn49=wave=>Math.max(1,Math.ceil(wave/2));
 const boss47=wave=>(bossTurn49(wave)-1)%bosses47.length;
 const bossGold49=wave=>15+5*Math.min(5,bossTurn49(wave));
 // Classic groups each rotation into a page. Endless and Duel keep rolling.
 const cycle50=2*bosses47.length;
 const page50=wave=>Math.floor((wave-1)/cycle50);
 const previewWave47=(wave,i)=>{
   const first=2*i+2;
   return first+cycle50*Math.max(0,Math.ceil((wave-first)/cycle50));
 };
 function encounter49(wave,i,loop,rivalLevel=0){
   const raid=i===rivalLevel-1;
   const stage=raid?wave:loop?previewWave47(wave,i):page50(wave)*cycle50+2*i+2;
   return {raid,stage,tier:raid?rivalLevel:level47(stage)};
 }
 function guide50(wave,loop,rivalLevel=0){
   const items=bosses47.map((_,i)=>encounter49(wave,i,loop,rivalLevel));
   if(loop)return items;
   const page=items.filter(e=>e.stage<=classicWaves50);
   if(classicWaves50%2&&page50(wave)===page50(classicWaves50)){
     page.push({stage:classicWaves50,tier:level47(classicWaves50),final:true,raid:false});
   }
   return page;
 }
 const levelTones47=['#a0f3bc','#86e8ff','#c5adff','#ffc978','#ff9a96'];
 const species47=(k,boss)=>k===3?bosses47[boss]:roster47[k];
 const art47=(k,boss=0)=>{
   if(k<3)return monster(k);
   const tile=k===3?4+boss:k-4;
   return '<i aria-hidden="true" class="v38-actor beast47" style="background-position:'+tile%3*50+'% '+Math.floor(tile/3)*50+'%"></i>';
 };
 const damage47=(k,level)=>k===3?2+level:roster47[k].harm+(level>=4?1:0);
 const slow47=skill=>skill==='ice'?.85:.55;
 const health47=(wave,level,spec,raid)=>Math.round((40+8*wave+wave**2)*(1+.20*(level-1))*spec.hp*(raid?1.85:1));
 const speed49=(wave,level,spec,raid)=>(spec.speed+Math.min(70,1.15*wave)+3*(level-1))*(raid?1.18:1);
 // Keep 0–3 (road) and 4–7 (rival) from V46. Bit 2 always marks a rival.
 const code47=(k,raid=false)=>k+(k>=4?4:0)+(raid?4:0);
 const kind47=n=>n%4+(n>=8?4:0);
 const formation47=[
   [0,0,1,0,0,1,0],
   [0,1,0,2,0,1,0,0],
   [4,0,0,1,2,4,0,1,0],
   [2,1,5,0,0,1,4,0,1,0],
   [0,2,6,0,1,1,5,4,0,2,0],
   [4,1,7,0,2,6,0,0,5,7,1,0],
   [5,6,2,0,1,4,7,7,1,4,0,2,0],
   [7,7,4,1,0,5,6,2,1,4,5,0,7,1],
   [4,1,7,4,1,0,5,6,2,2,0,5,6,7,0],
   [5,2,6,0,4,1,7,4,0,7,2,6,5,4,1,0]
 ];
 function wave47(w){
   const pattern=formation47[Math.min(w,10)-1],train=[];
   for(let i=0;i<6+Math.min(w,38);i++){
     const idx=w<=10?i:(i+Math.floor(i/pattern.length)*3+w)%pattern.length;
     train.push(code47(pattern[idx]));
   }
   // The boss arrives with escorts so that support abilities have targets.
   if(w%2===0)train.splice(train.length-3,0,3);
   return train;
 }
 function spawn47(code,wave,raidLevel){
   const k=kind47(code),raid=!!(code&4),level=raid?raidLevel:level47(wave);
   const boss=k===3?(raid?level-1:boss47(wave)):0;
   const spec=species47(k,boss),max=health47(wave,level,spec,raid);
   const v=speed49(wave,level,spec,raid);
   return {k,raid,level,boss,max,hp:max,v,travel:0,pos:point(0),slow:0,hit:0,back:0,immune:0,mark:0,
     age:0,shield:spec.skill==='shell'?Math.round(.34*max):0,pulse:0,rush:false};
 }
 function powers47(m,mobs,dt,notify){
   const skill=species47(m.k,m.boss).skill;
   const last=m.age;m.age+=dt;m.pulse=Math.max(0,m.pulse-dt);
   if(skill==='heal'&&Math.floor(last/4)<Math.floor(m.age/4)){
     let didHeal=false;
     for(const ally of mobs){
       if(ally.hp<=0||ally.hp>=ally.max||(m===ally&&m.k!==3)||dist(m.pos,ally.pos)>168)continue;
       ally.hp=Math.min(ally.max,ally.hp+Math.ceil(ally.max*(m.k===3?.04:.045)));
       ally.pulse=.5;didHeal=true;
     }
     if(didHeal)notify('mend',m);
   }
   m.rush=(skill==='dash'&&m.age%3>=2.4)||(skill==='rage'&&m.hp<=m.max*.5);
   const pace=m.rush?(skill==='rage'?1.48:1.86):1;
   return pace*(m.root>0?0:m.slow>0?slow47(skill):1);
 }
 function absorb47(m,damage,notify){
   const stopped=Math.min(m.shield,damage);
   if(stopped){
     m.shield-=stopped;
     if(!m.shield)notify('shatter',m);
   }
   m.hp=Math.max(0,m.hp-(damage-stopped));
 }
 function recoil47(m){
   if(m.k===3)return m.rush&&m.boss===4?0:.28;
   return m.k===2||m.k===5?.65:1;
 }
 // Carry the number of hits taken across the 10 to 25 HP upgrade, once.
 const restoredHP47=raw=>raw.lives+(raw.gateMax==null?gateHP47-10:0);

 // Rebalance older mid-wave solo saves once, including any damage already
 // dealt to shields. New spawns, the HUD and surviving mobs then agree.
 function restoreMob49(m,wave){
   const level=level47(wave);
   if(m.level<=level)return m;
   const spec=species47(m.k,m.boss);
   const max=Math.min(m.max,health47(wave,level,spec,false));
   const hp=Math.min(m.hp,Math.ceil(m.hp*max/m.max));
   const shield=m.shield?Math.min(m.shield,Math.ceil(m.shield*Math.round(.34*max)/Math.max(1,Math.round(.34*m.max)))):0;
   return {...m,level,max,hp,shield,v:speed49(wave,level,spec,false)};
 }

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
   const legacy=raw.gateMax==null;
   if((!legacy&&raw.gateMax!==gateHP47)||!int(lives,legacy?10:gateHP47)||lives<1||!int(won)||!int(wave,endless?undefined:classicWaves50)||(!endless&&won>=classicWaves50)||
      wave!==won+(mode==='attack'?1:0)||!int(kills)||!int(gold)||!int(serial)||!finite(raw.time,raw.spawn)||raw.time<0||
      !list(towers,pads.length)||!list(pending,45)||!pending.every(k=>int(k,legacy?3:11)&&!(k&4))||!list(mobs,45)||!list(bolts,pads.length*3))return null;
   if(!towers.every((t,i)=>t===null||t&&t.slot===i&&int(t.type,kits.length-1)&&int(t.level,cap48)&&t.level>=1&&
     (t.type<3?int(t.id)&&!!crew[t.id]:kits[t.type].guest===t.id)&&int(t.cost)&&finite(t.cd)&&int(t.shots??0)&&int(t.pay??0)&&validCharge48(t)))return null;
   if(mode==='ready'?(mobs.length||bolts.length||pending.length):(!mobs.length&&!pending.length))return null;
   const byId=new Map();
   for(const m of mobs){
     if(!m||!int(m.id,serial)||byId.has(m.id)||!int(m.k,legacy?3:7)||m.raid||!finite(m.hp,m.max,m.travel,m.v,m.slow,m.hit,m.back,m.immune,m.mark)||
        m.hp<=0||m.hp>m.max||m.travel<0||m.travel>=length.at(-1)||!pointOk(m.pos)||(m.back>0&&!finite(m.push)))return null;
     const item=legacy?{...m,level:level47(wave),boss:m.k===3?boss47(wave):0,age:0,shield:0,pulse:0,rush:false}:m;
     if(!finite(item.exposed48??0,item.root??0)||(item.exposed48??0)<0||(item.exposed48??0)>4||!int(item.level,5)||item.level<1||!int(item.boss,4)||!finite(item.age,item.shield,item.pulse)||
        item.age<0||item.shield<0||item.shield>item.max||item.pulse<0||typeof item.rush!=='boolean')return null;
     byId.set(m.id,{...restoreMob49(item,wave),pos:point(m.travel),node:null});
   }
   if(!bolts.every(b=>b&&int(b.type,kits.length-1)&&int(b.id,serial)&&byId.has(b.targetId)&&pointOk(b.pos)&&finite(b.damage,b.push,b.mark)))return null;
   return {lives:restoredHP47(raw),gateMax:gateHP47,gold,wave,won,kills,towers:towers.map(t=>t&&{...t}),pending:pending.slice(),mobs:[...byId.values()],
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
   const s={lives:gateHP47,gateMax:gateHP47,gold:160,wave:0,won:0,kills:0,towers:[],mobs:[],pending:[],bolts:[],time:0,spawn:0,mode:'ready'};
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
     else if(cmd==='upgrade'&&t.level<cap48&&s.gold>=upgradeCost(t)){
       const n=upgradeCost(t);if(!hasFighter44(s)&&s.gold-n<60)return false;s.gold-=n;t.cost+=n;t.level++;
       if(active48(t)){t.rest48=0;t.wind48=0;t.lock48=0}
     }else return false;
     return true;
   }
   // All damage goes through one resolution path. Normal shots, splash
   // and signatures can claim a KO and its bounty only once.
   function strike48(other,amount,b){
     if(other.hp<=0)return;
     if(other.exposed48>0)amount=Math.round(amount*1.3);
     absorb47(other,amount,notify);
     if(b.trait===1)other.root=Math.max(other.root||0,other.k===3?.06:.17);
     if(b.trait===4)other.slow=Math.max(other.slow,b.type===1?3:.95);
     other.hit=.095;
     if(b.type===1)other.slow=Math.max(other.slow,b.job===3?2.6:1.72);
     if(b.mark)other.mark=Math.max(other.mark,b.mark);
     if(other.hp&&b.push&&!other.immune&&other.travel>8&&recoil47(other)){
       other.back=.32;other.immune=2.3;
       other.push=Math.min(other.travel,b.push*recoil47(other));notify('push',other);
     }
     if(!other.hp){
       other.loot=(b.trait===0?1:0)+(other.raid?2:other.k===3?bossGold49(s.wave):roster47[other.k].loot)+other.mark;
       s.kills++;s.gold+=other.loot;s.bonus+=other.mark;notify('kill',other);
     }
   }
   function cast48(t,target){
     const a=move48(t.id),src=pads[t.slot],effect=a.effect;
     const victims=targets48(a,src,radius(t),target,s.mobs);
     const hit=spellPower48(a,t.id,p);
     const packet={trait:t.id<0?-1:element(t.id),type:t.type,job:t.id<0?-1:role(t.id),
       mark:effect==='bounty'?6:effect==='treasure'?24:0,push:effect==='launch'?192:effect==='push'?96:0};
     if(effect==='quick')t.haste48=4;
     if(effect==='rally')for(const ally of s.towers){
       if(ally&&ally.type!==5&&dist(src,pads[ally.slot])<=radius(t))ally.haste48=4;
     }
     const bonus=effect==='mint'?4*victims.length:0;
     s.bonus+=bonus;s.gold+=bonus;
     notify('special',{slot:t.slot,a,src,points:victims.map(m=>m.pos.slice()),bonus});
     for(const m of victims){
       const mult=signatureHit48(a,m);
       if(effect==='chill')m.slow=Math.max(m.slow,4);
       if(effect==='bind'||effect==='rift')m.root=Math.max(m.root||0,effect==='rift'?1:m.k===3?.4:1.4);
       strike48(m,hit*mult,packet);
       if(effect==='expose'&&m.hp>0)m.exposed48=4;
     }
     t.rest48=a.seconds;t.wind48=0;t.lock48=0;
   }
   function attack48(t,dt){
     const master=active48(t),bank=t.type===5;
     if(!master&&bank)return;
     t.haste48=Math.max(0,(t.haste48||0)-dt);
     const a=master?move48(t.id):null;
     if(!bank)t.cd-=dt*(t.haste48>0?(a?.effect==='quick'?2:1.5):1);
     if(master)t.rest48=Math.max(0,(t.rest48||0)-dt);
     const ready=master&&!t.rest48;
     if(!ready&&(bank||t.cd>0))return;
     const target=aim48(t,s.mobs);
     if(ready){
       if(!target){t.wind48=0;t.lock48=0;return}
       t.lock48=target.id;
       t.wind48=Math.max(0,(t.wind48||windTime48)-dt);
       if(!t.wind48)cast48(t,target);
       return;
     }
     if(!target)return;
     const kit=kits[t.type],pos=pads[t.slot];
     const trait=t.id<0?-1:element(t.id),job=t.id<0?-1:role(t.id);t.shots=(t.shots||0)+1;
     t.cd=kit.period*(job===2?.9:1)*(trait===5?.85:1);
     const mult=trait===2&&t.shots%4===0?2:trait===9&&t.shots%5===0?3:trait===7&&target.k===3?1.25:trait===8&&(target.k===2||target.k===5||target.shield>0)?1.4:1;
     s.bolts.push({id:++serial,pos:[...pos],target,trait,type:t.type,job,level:t.level,
       damage:Math.round(mult*damage44(t,p)),push:(kit.push||0)*(1+.2*(t.level-1)),mark:t.type===6?mark44(t):0,trail:[]});
     notify('shoot',t);
   }

   function launch(incoming=null){
     if(s.mode!=='ready'||!hasFighter44(s))return;
     s.mode='attack';s.wave++;s.spawn=0;const w=s.wave;
     for(const t of s.towers)if(t&&t.type===5)t.pay=payout44(t);
     s.bonus=0;
     s.pending=wave47(w);
     if(incoming){
       // The two players use the same road. Packets are mixed into
       // the regular wave in groups. A rival's attackers have a red pennant.
       s.duel=true;
       const train=[];
       s.raidLevel=incoming[8]||level47(w);
       incoming.slice(0,8).forEach((n,k)=>{for(let i=0;i<n*(roster47[k]?.count||1);i++)train.push(code47(k,true))});
       const normal=s.pending;s.pending=[];
       while(normal.length||train.length){
         s.pending.push(...train.splice(0,2),...normal.splice(0,2));
       }
     }
   }
   function step(dt){
     if(s.mode!=='attack')return;
     s.spawn-=dt;s.time+=dt;
     if(s.spawn<=0&&s.pending.length){
       const m=spawn47(s.pending.shift(),s.wave,s.raidLevel);
       m.id=++serial;s.mobs.push(m);
       if(m.k===3)notify('boss',m);
       s.spawn=m.raid?.38:m.k===2?1.22:Math.max(.34,1.09-s.wave*.047);
     }
     for(const m of s.mobs){
       if(m.hp<=0)continue;
       m.immune=Math.max(0,m.immune-dt);
       if(m.exposed48)m.exposed48=Math.max(0,m.exposed48-dt);
       const pace=powers47(m,s.mobs,dt,notify);
       if(m.back>0){
         // Ease out in path coordinates so a knockback follows every bend.
         const prev=m.back;
         m.back=Math.max(0,prev-dt);
         m.travel=Math.max(0,m.travel-m.push*(prev*prev-m.back*m.back)/(.32*.32));
       }else m.travel+=m.v*dt*pace;
       m.root=Math.max(0,(m.root||0)-dt);m.slow=Math.max(0,m.slow-dt);m.hit=Math.max(0,m.hit-dt);
       m.pos=point(m.travel);
       if(m.travel>=length.at(-1)-41){
         m.hp=0;s.lives=Math.max(0,s.lives-damage47(m.k,m.level));notify('leak',m);
         if(!s.lives){s.mode='end';return}
       }
     }
     for(const t of s.towers)if(t)attack48(t,dt);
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
         strike48(other,nearby&&b.type!==2?Math.ceil(b.damage*.4):b.damage,nearby&&b.trait===1?{...b,trait:-1}:b);
       }
       return false;
     });
     s.mobs=s.mobs.filter(m=>m.hp>0);
     if(!s.mobs.length&&!s.pending.length){
       if(!s.duel&&s.wave%3===0&&s.towers.some(t=>t&&t.id>=0&&element(t.id)===6))s.lives=Math.min(gateHP47,s.lives+1);
       for(const t of s.towers)if(t&&t.type===5&&t.pay){
         s.gold+=t.pay;s.bonus+=t.pay;notify('pay',t);t.pay=0;
       }
       for(const t of s.towers)if(t&&active48(t)){t.wind48=0;t.lock48=0}
       s.won=s.wave;s.gold+=30;s.bolts=[];s.mode=victory50(s,endless)?'end':'ready';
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
 // Hand-drawn projectile silhouettes, each in a 24-unit view box.
 // Keep the marks in vector form so 4× map zoom and previews stay sharp.
 const emblems48={
  drop:['#38dfff','M12 1 Q8 7 5 11 A8 8 0 1 0 19 11 Z','M7 14 Q7 18 11 19'],
  star:['#c99aff','M12 1 L15 8 23 8 17 14 19 22 12 18 5 22 7 14 1 8 9 8Z','M12 5 L13 10 19 10 13 12 12 17 11 12 6 10 11 10Z'],
  gust:['#73ffd1','M1 8 Q11 9 15 3 Q23 1 20 8 Q19 10 12 11 L23 11 Q22 18 16 18 L13 21 L4 19 L12 16 L2 14 L8 12Z','M7 11 Q20 8 17 6 M6 14 L17 14'],
  hammer:['#c89cff','M1 18 L11 8 7 4 10 1 22 13 18 17 14 13 5 23Z','M11 5 L19 13 M6 18 L11 13'],
  coin:['#ffcb30','M12 1 A11 11 0 1 0 12 23 A11 11 0 1 0 12 1 Z','M12 4 L17 12 12 20 7 12Z M12 6 L12 18'],
  honey:['#ffad22','M12 1 L22 6 22 18 12 23 2 18 2 6Z','M6 8 L12 5 18 8 18 15 12 19 6 15Z'],
  fire:['#ff6529','M13 1 Q20 7 18 12 L22 8 Q24 23 12 23 Q-2 22 5 8 L8 13 Q13 8 13 1Z','M12 11 Q6 20 12 20 Q18 19 12 11Z'],
  lily:['#4debba','M1 9 Q8 9 9 13 Q5 8 12 1 Q18 7 15 13 Q17 10 23 9 Q22 22 12 22 Q1 21 1 9Z','M12 6 L12 19 M6 13 L12 19 18 13'],
  flower:['#ff82c4','M12 5 C19 -5 23 7 18 9 C29 11 22 21 16 16 C18 28 5 23 9 17 C-2 23 -2 10 6 11 C-4 2 10 0 12 5Z','M12 8 L16 12 12 16 8 12Z'],
  feather:['#96d4ff','M2 22 L6 9 Q10 1 23 1 L19 9 14 10 18 12 Q14 19 6 18Z','M4 20 L18 5 M11 12 L11 8'],
  leaf:['#8bf153','M2 20 Q-1 5 22 2 Q23 20 7 20 L2 23Z','M4 19 L17 7 M9 14 L9 9 M11 12 L17 12'],
  crown:['#ffdc5f','M2 5 L8 11 12 2 16 11 23 5 20 20 4 20Z','M5 16 L19 16 M12 9 L12 13'],
  nut:['#ffa341','M5 10 Q2 18 12 23 Q21 18 19 10Z M2 10 Q4 3 11 4 L12 1 16 2 14 4 Q22 5 22 10Z','M8 13 L9 17 M7 7 L12 7'],
  cap:['#eb81ff','M9 13 L15 13 17 22 7 22Z M1 13 C1 -2 22 -3 23 13Z','M7 9 L8 8 M13 6 L14 6 M17 9 L18 10'],
  thorn:['#baf874','M1 19 L7 11 3 9 12 8 23 1 17 13 16 21 13 17 6 23Z','M6 18 L17 8'],
  root:['#f499ce','M10 7 L5 2 11 3 12 1 14 5 21 3 16 8 Q22 19 12 20 L9 23 9 20 Q1 18 5 10Z','M8 10 L14 10 M7 14 Q8 17 11 17'],
  claw:['#ff9982','M1 17 Q3 7 15 1 Q8 6 6 15Z M6 21 Q11 7 21 4 Q15 8 11 20Z M13 23 Q17 12 23 10 L18 21Z'],
  bubble:['#5ef3ff','M11 3 A10 10 0 1 0 11 23 A10 10 0 1 0 11 3Z M20 1 A3 3 0 1 0 20 7 A3 3 0 1 0 20 1Z','M5 12 Q6 7 11 7 M12 19 L15 17'],
  moon:['#ab93ff','M19 3 A11 11 0 1 0 22 17 Q9 18 12 8 Q13 5 19 3Z','M6 10 Q3 15 10 19'],
  ice:['#71eaff','M12 1 L16 9 23 7 18 13 22 19 14 18 12 23 9 17 2 19 6 13 1 7 9 9Z','M12 5 L12 19 M6 10 L18 16 M6 16 L18 10'],
  gem:['#52eecc','M12 1 L21 7 19 15 12 23 4 15 2 7Z','M12 2 L8 10 12 22 16 10Z M3 8 L8 10 16 10 21 8'],
  wave:['#4cacff','M1 19 C7 17 4 3 15 3 Q22 3 23 11 Q15 6 15 13 Q15 18 23 20Z','M5 19 Q12 5 14 7 M10 19 L16 19'],
  rock:['#ee995d','M3 6 L14 1 21 7 23 16 15 22 3 19 1 14Z','M4 7 L10 11 16 7 M10 11 L9 18'],
  hoof:['#ffbb7a','M2 5 L7 2 10 6 Q2 20 12 18 Q21 20 14 6 L17 2 22 5 Q28 24 12 23 Q-4 24 2 5Z','M5 8 L5 11 M19 8 L19 11 M11 21 L13 21'],
  lantern:['#ff7863','M7 2 L17 2 17 5 Q26 11 17 18 L17 20 13 20 12 23 10 20 7 20 7 18 Q-2 11 7 5Z','M7 6 L17 6 M8 17 L16 17 M12 9 L12 14'],
  sun:['#ffbd25','M12 0 L15 6 21 3 18 9 24 12 18 15 21 21 15 18 12 24 9 18 3 21 6 15 0 12 6 9 3 3 9 6Z','M12 7 A5 5 0 1 1 12 17 A5 5 0 1 1 12 7Z'],
  arrow:['#90f6ff','M1 8 L10 8 10 3 23 12 10 21 10 16 1 16 4 12Z','M6 12 L17 12'],
  gear:['#ffb54e','M9 1 H15 L16 5 21 4 23 10 20 12 23 15 20 20 16 19 14 23 9 23 8 19 3 20 1 14 4 12 1 9 4 4 8 5Z','M12 7 A5 5 0 1 0 12 17 A5 5 0 1 0 12 7Z'],
  bolt:['#fff05c','M13 1 L22 1 14 10 21 10 6 23 10 14 3 14Z'],
  clock:['#ffd884','M12 1 A11 11 0 1 0 12 23 A11 11 0 1 0 12 1Z','M12 4 L12 12 18 15 M5 12 L6 12'],
  key:['#ffca4a','M8 1 A7 7 0 1 0 10 15 L18 23 23 18 20 15 17 18 16 16 18 14 14 10 Q16 2 8 1Z','M8 5 A3 3 0 1 0 8 11 A3 3 0 1 0 8 5Z'],
  mail:['#a9dbff','M1 4 H23 V20 H1Z','M2 6 L12 14 22 6 M2 19 L8 13 M22 19 L16 13'],
  drum:['#fa7481','M1 8 Q12 -2 23 8 V17 Q12 26 1 17Z','M2 8 Q12 15 22 8 M4 13 L8 19 12 13 16 19 20 13'],
  fruit:['#ffba26','M13 5 Q22 -1 22 4 L17 7 A9 9 0 1 1 12 5 L9 1Z','M6 12 Q6 9 10 8']
 };

 // Shared choreography for the arena and level 5 move gallery. Time comes
 // from the simulation in a wave, so pausing and 2× speed work on spells too.
 const shapes48=new Map();
 function emblem48(ctx,glyph,x,y,size,turn=0){
   const [color,path,detail]=emblems48[glyph];
   if(!shapes48.has(glyph))shapes48.set(glyph,[new Path2D(path),detail?new Path2D(detail):null]);
   const [shape,shine]=shapes48.get(glyph);
   ctx.save();ctx.translate(x,y);ctx.rotate(turn);ctx.scale(size/24,size/24);ctx.translate(-12,-12);
   ctx.lineWidth=3.8;ctx.strokeStyle='#251d48';ctx.stroke(shape);
   const gloss=ctx.createLinearGradient(0,1,5,23);
   gloss.addColorStop(0,'#fffedd');gloss.addColorStop(.32,color);gloss.addColorStop(.83,color);gloss.addColorStop(1,'#7f539c');
   ctx.fillStyle=gloss;ctx.fill(shape);
   ctx.lineWidth=1.45;ctx.strokeStyle='#fffce0';ctx.stroke(shape);
   if(shine){ctx.lineWidth=2.15;ctx.strokeStyle='#3825528c';ctx.stroke(shine);ctx.translate(0,-.7);ctx.lineWidth=1.3;ctx.strokeStyle='#fffbe9';ctx.stroke(shine)}
   ctx.restore();
 }
 const pi48=Math.PI,tau48=2*Math.PI;
 function line48(ctx,points,width,tone){
   ctx.beginPath();ctx.moveTo(...points[0]);
   for(let i=1;i<points.length;i++)ctx.lineTo(...points[i]);
   ctx.strokeStyle=tone;ctx.lineWidth=width;ctx.stroke();
 }
 function circle48(ctx,x,y,r,tone,width=0,start=0,end=tau48){
   ctx.beginPath();ctx.arc(x,y,r,start,end);
   if(width){ctx.lineWidth=width;ctx.strokeStyle=tone;ctx.stroke()}
   else{ctx.fillStyle=tone;ctx.fill()}
 }
 function spark48(ctx,x,y,r,color){
   ctx.beginPath();ctx.moveTo(x,y-r);ctx.lineTo(x+r*.27,y-r*.24);ctx.lineTo(x+r*.84,y);
   ctx.lineTo(x+r*.27,y+r*.22);ctx.lineTo(x,y+r);ctx.lineTo(x-r*.25,y+r*.23);
   ctx.lineTo(x-r*.84,y);ctx.lineTo(x-r*.25,y-r*.2);ctx.closePath();ctx.fillStyle=color;ctx.fill();
 }
 function halo48(ctx,x,y,r,tone){
   const glow=ctx.createRadialGradient(x,y,1,x,y,r);
   glow.addColorStop(0,'#fff8d7df');glow.addColorStop(.35,tone+'ae');glow.addColorStop(1,tone+'00');
   ctx.fillStyle=glow;ctx.fillRect(x-r,y-r,2*r,2*r);
 }
 // Coordinates are world pixels. Trajectories meet the target on the final frame.
 function trajectory48(mode,p,i,n,x,y,u,v){
   const d=u-x,h=v-y,a=x+d*p,b=y+h*p;
   const phase=tau48*(i/n+p),s=Math.sin(pi48*p),j=i-(n-1)/2;
   switch(mode){
     case 'bloom':return [u+Math.cos(phase)*50*(1-p),v+Math.sin(phase)*50*(1-p)+8*(1-p)];
     case 'twins':return [a,b+j*75*s];
     case 'tide':return [a,b-23*s+(i-1)*14*s+17*Math.sin(p*tau48)*s];
     case 'skip':return [a,b-Math.abs(Math.sin(p*pi48*3))*(46-28*p)];
     case 'hop':return [a,b-200*p*(1-p)];
     case 'charge':return [x+d*p*p,y+h*p*p+j*9*s];
     case 'rain':return [u+j*24*(1-p)+19*(1-p),v-(1-p)*(92+13*(i%2))];
     case 'spiral':return [a+Math.cos(phase*1.5)*s*31,b+Math.sin(phase*1.5)*s*35];
     case 'swarm':return [a+Math.cos(phase)*s*37,b+s*(Math.sin(phase)*38-12)];
     case 'fan':return [a-j*h*s*.09,b+j*d*s*.17];
     case 'dive':return [x+d*(1-(1-p)**2),b-70*s];
     case 'wheel':return [a+Math.cos(phase)*22*s,b+Math.sin(phase)*22*s];
     case 'rise':return [u+j*20*(1-p),v+66*(1-p)*(1-p)-19*s];
     case 'slash':return [u+((i%2)?1:-1)*60*(1-p),v-(1-p)*51+12*j*s];
     case 'quake':return [a,b-8-18*Math.sin(p*pi48*3)*s+8*p];
     case 'bolt':return [a,b+Math.sin(15*p)*s*15];
     case 'chain':return [a,b+Math.sin(p*tau48+i*pi48)*s*18];
     case 'beam':return [a,b];
     case 'eclipse':return [u+Math.cos(phase)*72*(1-p),v+Math.sin(phase)*54*(1-p)];
   }
 }
 const counts48={bloom:5,twins:2,tide:3,charge:3,rain:5,spiral:2,swarm:6,fan:5,wheel:4,rise:3,slash:2,chain:2,eclipse:8};
 function flight48(ctx,a,source,point,p){
   const [x,y]=source,[u,v]=point,kind=a.flight,color=emblems48[a.glyph][0];
   const t=Math.min(1,Math.max(0,(p-.13)/.87)),count=counts48[kind]||1;
   ctx.save();ctx.lineCap=ctx.lineJoin='round';
   const wind=Math.sin(pi48*p),alpha=.68+.32*wind;
   ctx.globalAlpha=alpha;
   halo48(ctx,x,y,44,color);
   for(let i=0;i<3;i++){
     const r=tau48*i/3+4*t;
     circle48(ctx,x,y,23+4*wind,color,3,r,r+1.6);
     spark48(ctx,x+Math.cos(r)*26,y+Math.sin(r)*26,5,'#fffbe1');
   }
   if(kind==='eclipse'){
     const r=12+32*wind;
     halo48(ctx,u,v,2.5*r,color);
     circle48(ctx,u,v,r,'#261055e6');circle48(ctx,u,v,r,'#ffd492',3);
     circle48(ctx,u+7,v-6,r*.89,'#502189');
     circle48(ctx,u+3,v+2,r+8,'#fff8ff',1.5,t*8,t*8+3.5);
   }else if(kind==='beam'||kind==='bolt'||kind==='quake'){
     const track=[];
     for(let i=0;i<=12;i++){
       const f=t*i/12,skew=i&&i<12?(kind==='bolt'?Math.sin(i*3.6+Math.floor(8*t))*14:kind==='quake'?i%2?7:-7:0):0;
       track.push([x+(u-x)*f,y+(v-y)*f+skew]);
     }
     line48(ctx,track,kind==='beam'?17:11,color+'80');line48(ctx,track,6,color);
     line48(ctx,track,kind==='quake'?3:2.5,kind==='quake'?'#4a2849':'#ffffff');
   }else if(['rise','rain','slash'].includes(kind)){
     circle48(ctx,u,v,12+28*(1-t),color,3);
     circle48(ctx,u,v,20+28*(1-t),'#fff4cf',1.8,6*t,6*t+4);
   }
   for(let i=0;i<count;i++){
     const f=Math.max(0,(t-.045*i)/(1-.045*i)),path=[];
     for(let j=0;j<=7;j++)path.push(trajectory48(kind,Math.max(0,f-.043*(7-j)),i,count,x,y,u,v));
     const [cx,cy]=path.at(-1),main=i===Math.floor(count/2);
     line48(ctx,path,main?12:7,color+'68');line48(ctx,path,main?5:3,color);line48(ctx,path,1.7,'#fffef5');
     const spin=['wheel','spiral','hop','skip'].includes(kind)?f*6.28:kind==='beam'?Math.atan2(v-y,u-x):Math.sin(5*f+i)*.32;
     const size=(main&&count<6?32:17)*(.5+.5*Math.min(1,p*5));
     halo48(ctx,cx,cy,size*1.2,color);emblem48(ctx,a.glyph,cx,cy,size,spin);
     if(f>.1)for(let k=1;k<=3;k++)spark48(ctx,path[k][0]+Math.sin(i*11+k)*8,path[k][1]+Math.cos(k*4+i)*11,2+k,'#fff6d5');
   }
   ctx.restore();
 }
 function impact48(ctx,a,source,points,t){
   const [u,v]=points[0],tone=emblems48[a.glyph][0],z=1-(1-t)**3;
   ctx.save();ctx.lineCap=ctx.lineJoin='round';ctx.globalAlpha=1-t*t;
   const size=a.pattern==='sky'?72:a.effect==='launch'?65:48;
   if(a.flight==='eclipse'){circle48(ctx,u,v,size*(1-t),'#3b147acc');circle48(ctx,u,v,size*(1-t),'#ffdf8e',3)}
   if(a.effect==='rally'||a.effect==='quick')circle48(ctx,...source,17+65*z,tone,3*(1-t)+1);
   for(let i=1;i<points.length;i++){
     const start=a.pattern==='chain'?points[i-1]:a.pattern==='fan'||a.pattern==='pair'?source:points[0],end=points[i];
     const path=[start,[(start[0]+end[0])*.5,(start[1]+end[1])*.5-12*(1-t)],end];
     line48(ctx,path,6*(1-t)+1,tone+'de');line48(ctx,path,2,'white');
     circle48(ctx,...end,11+12*z,tone,3.4*(1-t)+1);
     spark48(ctx,...end,14*(1-t)+4,'#fffbe3');
   }
   halo48(ctx,u,v,30+size*.55*z,tone);
   for(let i=0;i<3;i++){
     const a0=i*tau48/3+2*z;
     circle48(ctx,u,v,10+z*size,tone,1+5*(1-t),a0,a0+1.72);
     circle48(ctx,u,v,7+z*size,'#fffbdc',1.8,a0+.14,a0+1.6);
   }
   for(let i=0;i<13;i++){
     const r=z*size*(.54+i%5*.157),ph=2.4*i+t*.44;
     const x=u+r*Math.cos(ph),y=v+r*Math.sin(ph)+14*t*t;
     if(i%4===0)emblem48(ctx,a.glyph,x,y,15-5*t,ph*.24+t*.64);
     else spark48(ctx,x,y,(6+i%4)*(1-t)+2,i%2?'#fff5d2':tone);
   }
   if(t<.72)emblem48(ctx,a.glyph,u,v,(1-t)*36+5,-.32+.7*t);
   ctx.restore();
 }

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
   for(const t of s.towers){
     if(!t?.wind48)continue;
     const target=s.mobs.find(m=>m.id===t.lock48);
     if(target)flight48(ctx,move48(t.id),pads[t.slot],target.pos,1-t.wind48/windTime48);
   }
   for(let i=fx.length-1;i>=0;i--){
     const f=fx[i],t=Math.min(1,(s.time-f.time)/f.life);
     if(t>=1){fx.splice(i,1);continue}
     const z=1-(1-t)**3;
     ctx.globalAlpha=1-t*t;
     if(f.signature48){impact48(ctx,f.a,f.src,f.points,t);continue}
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

 // Only collected heroes and the four built-in specialists can be placed.
 function selection51(p,hero,id,kit){
   if(!Number.isInteger(hero))return null;
   if(hero<0){
     const type=kits.findIndex(k=>k.guest===hero);
     return type<0?null:{id,kit:type};
   }
   if(!crew[hero]||!p.owned.includes(hero))return null;
   return {id:hero,kit:kits[kit]&&!kits[kit].guest?kit:0};
 }
 function choices51(p,selected){
   const all=[...new Set([selected,...p.owned,...kits.filter(k=>k.guest).map(k=>k.guest)])];
   return all.filter(hero=>selection51(p,hero,0,0)).map(hero=>{
     const special=hero<0?kits.find(k=>k.guest===hero):null;
     const name=move48(hero).hero;
     const skill=special?'Specialist · '+special.cost+' gold':towerGifts[role(hero)];
     const bonus=special?special.text:gifts43[element(hero)];
     const tone=special?special.tone:color(hero);
     const search=[name,skill,bonus,move48(hero).name,special?special.info:crew[hero][1]].join(' ').toLowerCase();
     return {hero,name,skill,bonus,tone,search};
   });
 }
 function tower(deck){
   const ui=modal('Lantern Keep · Tower defence','keep41'),{d,sel}=ui,p=read();
   let endless=false,asking=false,game,s,id=p.wear,slot=-1,kit=0,stored=false,cursor=1,zoom=1;
   let tiles,scroll,boardEl,layer,canvas,range,quiet,fx=[],seen='',hover=-1;
   const find=a=>sel('[data-go="'+a+'"]'),say=text=>{sel('#hint44').textContent=text};
   const name=t=>t.id<0?kits[t.type].name:crew[t.id][0]+' · '+kits[t.type].name;
   const coin=n=>' <span class="coin44" aria-hidden="true"></span>'+n;
   const gear=i=>kits[i].guest??id;
   const guest=t=>t.id<0;
   const current=()=>s.towers[slot];
   const powerText=t=>guest(t)?t.type===5&&active48(t)?'Earns gold every full wave. Coin attacks can reach the whole road.':kits[t.type].info:towerGifts[role(t.id)]+' · '+gifts43[element(t.id)];
   const actionLabel=()=>s.mode==='ready'?(hasFighter44(s)?'Answer for wave '+(s.wave+1):'Build a fighter first'):'Wave '+s.wave+' in progress';
   // Friendly duels have independent tab checkpoints. Only a six-digit room
   // code is shared. The secret seat key and the board stay on this device.
   const roomKey=portable.prefix+'keep47:tab';
   const drafts=()=>{try{return JSON.parse(sessionStorage.getItem(roomKey))}catch{return null}};
   const clearSeat=()=>{try{sessionStorage.removeItem(roomKey)}catch{}};
   const freshKey=()=>Array.from(crypto.getRandomValues(new Uint8Array(32)),v=>v.toString(16).padStart(2,'0')).join('');
   // A duel party is eight counts followed by its shared level. Squad
   // upgrades use the same energy as buying reinforcements.
   const squad46=roster47.map(m=>m||{name:'Boss',cost:5,count:1});
   const budget=round=>Math.min(10,round+2);
   const spent=a=>squad46.reduce((v,unit,k)=>v+a[k]*unit.cost,a[8]-1);
   const label46=a=>'Lv. '+a[8]+' · '+squad46.map((unit,k)=>a[k]?a[k]*unit.count+' × '+(k===3?bosses47[a[8]-1].name:unit.name):'').filter(Boolean).join(' · ');
   let duel=null,choosing46=null,opening46=false,ticket46=0;
   function stash46(){
     if(!duel?.room)return;
     if(s&&s.mode==='ready')duel.board={id,kit,save:game.snapshot()};
     const {token,code,board,request,order}=duel;
     try{sessionStorage.setItem(roomKey,JSON.stringify({token,code,board,request,order,at:Date.now()}))}catch{}
   }
   function stop46(){
     ticket46++;clearTimeout(duel?.timer);
     if(choosing46){choosing46.close();choosing46.remove();choosing46=null}
     duel=null;
   }
   ui.cleanup(stop46);
   async function send46(token,code,action,fields={}){
     const control=new AbortController(),timeout=setTimeout(()=>control.abort(),9500);
     try{
       const res=await fetch('https://etude-sky-arena.frontk.chatgpt.site/api/duel',{
        method:'POST',headers:{'Content-Type':'application/json'},credentials:'omit',referrerPolicy:'no-referrer',
        body:JSON.stringify({action,token,code,...fields,rules:47}),signal:control.signal});
       const json=await res.json();
       if(!res.ok)throw Object.assign(Error(json.error||'The duel is unavailable.'),{status:res.status});
       if(!json.phase)throw Error('Invalid room');
       if(json.rules!==47||json.maxHealth!==gateHP47)throw Object.assign(Error('Refresh the game and create a new duel.'),{status:409});
       return json;
     }finally{clearTimeout(timeout)}
   }
   function lobby46(){
     stop46();opening46=false;
     const old=drafts(),canReturn=old&&Date.now()-old.at<5400000;
     d.classList.remove('play44','dueling46','attacking44','paused41');d.classList.add('files45');
     d.innerHTML=`<header><h2>Lantern Keep · Duel</h2>${closeBtn()}</header>
      <section class="duelLobby46"><div class="sky46"><div><small>ONLINE &nbsp; / &nbsp; 1 VS 1</small><h3>Defend your gate</h3>
       <p>Both gates start with 25 HP. Pick a squad and its level, then answer a question to attack. The last gate standing wins.</p></div>
       <div class="clash46">${atlas44(8)}<b>VS</b>${art47(3,4)}</div></div>
       <div class="lobbyBody46">
        ${canReturn?`<div class="return46">${btn('resume46','Return to duel '+esc(String(old.code)),'gold41')}<small>Starting another duel will replace this tab’s checkpoint.</small></div>`:''}
        <div class="duo46"><section><h3>Host a duel</h3><p>Give your friend a private, six-digit code.</p>${btn('host46','Create duel','gold41')}</section>
         <form id="join46"><h3>Join a friend</h3><label for="code46">Enter their duel code</label>
          <div><input id="code46" type="text" inputmode="numeric" autocomplete="off" maxlength="7" placeholder="000 000" required><button type="submit">Join duel</button></div></form></div>
        <p id="signal46" role="status">Each player uses their own question set. Your solo saves stay separate.</p>${btn('files46','Back to solo games','sub45')}
       </div></section>`;
     d.scrollTop=0;
     sel('#join46').onsubmit=e=>{
       e.preventDefault();const code=sel('#code46').value.replace(/\s/g,'');
       if(!/^\d{6}$/.test(code)){sel('#signal46').textContent='Enter all six digits.';sel('#code46').focus();return}
       connect46('join',code);
     };
     find(canReturn?'resume46':'host46').focus({preventScroll:true});
   }
   async function connect46(action,code,old){
     if(opening46||duel)return;
     const ticket=++ticket46;opening46=true;
     const token=old?.token||freshKey();
     const note=sel('#signal46');
     note.textContent='Connecting to your duel…';
     try{
       const state=await send46(token,code,action);
       if(!d.open||ticket!==ticket46)return;
       duel={token,code:state.code,room:state,board:old?.board,request:old?.request,order:old?.order};
       update46(state);
     }catch(e){
       if(ticket!==ticket46)return;
       note.textContent=e.status?e.message:'Duels need an internet connection. Open Étude on the hosted site and try again.';
       if(old&&[403,404].includes(e.status))clearSeat();
     }finally{if(ticket===ticket46)opening46=false}
   }
   function waiting46(){
     d.innerHTML=`<header><h2>Lantern Keep · Duel</h2>${closeBtn()}</header><section class="waiting46">
       <small>INVITE A FRIEND</small><h3>Share this duel code</h3>
       <strong class="roomCode46">${duel.code}</strong>
       ${btn('copy46','Copy code','gold41')}<p>Open Lantern Keep on another device, choose <b>Duel</b>, then enter the code under <b>Join a friend</b>.</p>
       <span id="signal46" role="status">Waiting for your opponent…</span>${btn('leave46','Cancel duel','sub45')}</section>`;
     d.scrollTop=0;
   }
   function queue46(action,data={}){
     if(!duel)return;
     duel.request={action,round:duel.room.round,...data};stash46();sync46();
   }
   function schedule46(match,ms=1500){
     clearTimeout(match.timer);
     if(match===duel&&d.open)match.timer=setTimeout(sync46,ms);
   }
   async function sync46(){
     const m=duel;if(!m||m.busy||!d.open)return;
     clearTimeout(m.timer);
     if(guard||asking||choosing46)return schedule46(m);
     m.busy=true;
     const request=m.request,action=request?.action||'state';
     try{
       const state=await send46(m.token,m.code,action,request);
       if(m!==duel||!d.open)return;
       if(request===m.request)m.request=null;
       m.error='';
       if(guard||asking||choosing46)return schedule46(m,400);
       update46(state);
     }catch(e){
       if(m!==duel)return;
       if(e.status===404||e.status===403){
         end46({winner:-1,reason:'expired',round:m.room.round,health:s?.lives,opponent:m.room.opponent});return;
       }
       if(e.status===400||e.status===409){m.request=null;m.error=e.message}
       else m.error='Reconnecting… Your move will retry.';
       if(sel('#signal46'))sel('#signal46').textContent=m.error;
       status46();schedule46(m,2600);
     }finally{m.busy=false}
   }
   function status46(){
     const r=duel?.room;if(!r||!s||!sel('#keepStatus45'))return;
     const pending=duel.request?.action,wait=r.locked||pending;
     sel('#keepStatus45').textContent=duel.error||('Duel '+r.code+' · '+(r.phase==='battle'?'In battle':r.rivalLocked?'Rival ready':'Planning'));
     const show46=(q,value)=>{const e=sel(q);if(e&&e.textContent!==value)e.textContent=value};
     show46('#wave41','Wave '+r.round);
     show46('#hits41','Rival ♥ '+r.opponent);
     const launch=find('launch');if(!launch)return;
     const claim=r.locked&&!pending&&r.remaining===0;
     const clock=r.remaining==null?'':' · '+Math.ceil(r.remaining/1000)+'s';
     const msg=claim?'Claim victory':pending?(duel.error?'Reconnecting…':'Sending…'):r.locked?'Waiting for rival'+clock:
       s.mode==='attack'?'Defend your gate':!hasFighter44(s)?'Build a fighter first':'Plan attack · '+budget(r.round)+' energy';
     if(launch.textContent!==msg)launch.textContent=msg;
     launch.disabled=!!(!claim&&(asking||wait||s.mode!=='ready'||!hasFighter44(s)));
     launch.dataset.claim=claim?'yes':'no';
   }
   function update46(r){
     const m=duel,prev=m.room;
     m.room=r;
     if(r.phase==='ended'){end46(r);return}
     if(r.phase==='lobby'){
       if(!sel('.roomCode46'))waiting46();else sel('#signal46').textContent='Waiting for your opponent…';
     }else{
       if(!s){
         endless=true;issue='';fileNo=0;
         const old=m.board;
         if(!old&&r.round>1){end46({...r,winner:-1,reason:'expired'});return}
         id=p.owned.includes(old?.id)?old.id:p.wear;
         d.classList.add('dueling46');begin(old);
         say('Select a defender and build on the grass. Then plan your attack.');
       }
       if(r.phase==='battle'&&!r.locked&&s.mode==='ready'&&s.wave===r.round-1&&!m.request){
         stash46();
         game.launch(r.incoming);
         slot=-1;menu();c.start();
         say('Incoming · '+label46(r.incoming)+'   /   Sent · '+label46(r.own));
       }else if(r.phase==='plan'&&!r.locked&&r.round>s.wave&&prev.phase==='battle'){
         m.order=null;slot=-1;menu();
         say('Wave '+s.won+' clear! +30 gold. Build or upgrade, then choose another attack.');
       }else if(r.phase==='plan'&&r.locked){
         say('Attack ready · '+label46(r.own)+'. Waiting for the other player.');
       }else if(r.phase==='battle'&&r.locked){
         say('Wave complete. Waiting for your opponent’s result.');
       }else if(r.phase==='plan'&&r.rivalLocked&&r.remaining!==null){
         say('Your rival is ready. Lock in within '+Math.ceil(r.remaining/1000)+' seconds.');
       }
       status46();
     }
     stash46();
     schedule46(m,m.request?80:s?.mode==='attack'?2800:1450);
   }
   // The guide uses the same stat functions and portraits as the board.
   // Show the upcoming rotation in Endless and the incoming boss during a duel.
   const moveIDs48=[0,-1,-4,-2,-3,ETERNAL,...crew.map((_,i)=>i).filter(i=>i&&i!==ETERNAL)];
   const shade48=a=>emblems48[a.glyph][0];
   function crest48(a){
     const [tone,shape,detail]=emblems48[a.glyph];
     return '<svg viewBox="-2 -2 28 28" width="27" height="27" aria-hidden="true" stroke-linejoin="round"><path d="'+shape+'" stroke="#fff3da" stroke-width="1.3" fill="'+tone+'"/>'+
       (detail?'<path d="'+detail+'" fill="none" stroke="#302044" stroke-width="1.6" stroke-linecap="round"/>':'')+'</svg>';
   }
   // The build selection belongs to the next tower, independently of the
   // shop avatar and of the hero already assigned to each occupied tile.
   function selectHero51(hero){
     const next=selection51(p,hero,id,kit);
     if(!next)return;
     ({id,kit}=next);slot=hover=-1;
     menu();persist();
     find('swap')?.focus({preventScroll:true});
     say(name({id:gear(kit),type:kit})+'. Tap a grass square to build.');
   }
   function heroes51(){
     if(guard||choosing46)return;
     const resume=s.mode==='attack'&&!c.paused();
     if(resume)c.pause();
     const box=guard=document.createElement('dialog');
     box.className='game41 keep41 heroes51';
     box.setAttribute('aria-labelledby','chooseTitle51');
     box.setAttribute('aria-describedby','chooseHelp51');
     const selected=gear(kit);
     const entries=choices51(p,selected);
     box.innerHTML=`<header><h2 id="chooseTitle51">Choose a hero</h2>${closeBtn()}</header>
       <div class="filter51">
         <p id="chooseHelp51">Your hero leads new Arrow, Frost and Flare towers. Specialists have their own towers.</p>
         <label>${icon('search',18)}<input type="search" aria-label="Search heroes and specialists" autocomplete="off" placeholder="Search by name or ability"></label>
       </div><div class="roster51" role="group" aria-label="Available defenders"></div>`;
     const search=box.querySelector('input'),list=box.querySelector('.roster51');
     function render(){
       const q=search.value.trim().toLowerCase();
       const matches=entries.filter(e=>e.search.includes(q));
       list.innerHTML=matches.map(e=>{
         const active=e.hero===selected;
         return btn('choose',`<span class="face51" aria-hidden="true">${face44(e.hero)}</span>
           <span class="detail51"><strong>${esc(e.name)}</strong><small>${esc(e.skill)}</small>
           <small>${esc(e.bonus)}</small></span>
           ${active?'<b class="check51" aria-hidden="true">✓</b>':''}`,
           'option51','data-hero="'+e.hero+'" aria-pressed="'+active+'" style="--tint:'+e.tone+'"');
       }).join('')||'<p class="empty51" role="status">No matches. Try another name or ability.</p>';
       if(!q&&p.owned.length===1)list.insertAdjacentHTML('beforeend','<p class="empty51">Open journals in the shop to add more heroes.</p>');
       list.scrollTop=0;
     }
     function close(hero){
       box.close();box.remove();guard=null;
       if(hero!==undefined)selectHero51(hero);
       else find('swap')?.focus({preventScroll:true});
       if(resume&&c.paused()&&!document.hidden)c.pause();
     }
     box.oncancel=e=>{e.preventDefault();close()};
     box.onkeydown=e=>e.stopPropagation();
     box.onclick=e=>{
       const button=e.target.closest('button');if(!button)return;
       if(button.dataset.go==='exit')close();
       else if(button.dataset.go==='choose')close(Number(button.dataset.hero));
     };
     search.oninput=render;
     document.body.append(box);render();box.showModal();
     // Keep the keyboard off the roster until the search field is tapped.
     list.querySelector('[aria-pressed=true]')?.focus({preventScroll:true});
   }
   function gallery48(start){
     if(guard||choosing46)return;
     const resume=s?.mode==='attack'&&!c.paused();
     if(resume)c.pause();
     const box=guard=document.createElement('dialog');
     box.className='game41 keep41 gallery48';box.setAttribute('aria-labelledby','moveTitle48');
     box.innerHTML='<header><h2 id="moveTitle48">Level 5 moves</h2>'+closeBtn()+'</header>'+
      '<div class="lesson48"><div class="browse48"><input type="search" placeholder="Find a hero or move" aria-label="Find a hero or move" autocomplete="off"><div class="names48" role="group" aria-label="Defenders"></div></div>'+
      '<section class="show48"></section></div>';
     const names=box.querySelector('.names48'),search=box.querySelector('input'),panel=box.querySelector('.show48');
     const access=n=>n<0||p.owned.includes(n);
     const sort=moveIDs48.slice().sort((a,b)=>Number(access(b))-Number(access(a)));
     let selected=start,frame=0,play=()=>{};
     function renderNames(){
       const q=search.value.trim().toLowerCase();
       const pool=sort.filter(n=>{
         const a=move48(n);return (a.hero+' '+a.name+' '+(n<0?'Specialist':crew[n][1])).toLowerCase().includes(q);
       });
       names.innerHTML=pool.map(n=>{
         const a=move48(n);
         return btn('view48',face44(n)+'<span><b>'+esc(a.hero)+'</b><small>'+esc(a.name)+'</small></span>','',
           'data-hero="'+n+'" aria-label="'+esc(a.hero+' · '+a.name)+'" aria-pressed="'+(selected===n)+'"');
       }).join('')||'<small role="status">No matches. Try another name.</small>';
       names.scrollTop=names.scrollLeft=0;
       if(q&&pool.length&&!pool.includes(selected))show(pool[0]);
     }
     function show(n){
       selected=n;cancelAnimationFrame(frame);
       for(const button of names.querySelectorAll('button'))button.setAttribute('aria-pressed',String(+button.dataset.hero===n));
       const a=move48(n),power=spellPower48(a,n,p),tone=shade48(a);
       panel.style.setProperty('--move',tone);
       const status=n<0?'Specialist':access(n)?'In your collection':n===ETERNAL?'Eternal companion':journalCatalog[journalIndex(n)].title;
       const targetCount=Math.min(3,a.limit);
       const src=[70,107],points=[[288,106],[348,82],[337,137]].slice(0,targetCount);
       panel.innerHTML='<div class="name48" aria-live="polite"><div>'+crest48(a)+'</div><div><small>'+esc(a.hero)+' · '+esc(status)+'</small><h3>'+esc(a.name)+'</h3></div></div>'+
        '<div class="scene48" aria-hidden="true"><div class="caster48">'+face44(n)+'</div>'+
        points.map(([x,y],j)=>'<div class="dummy48" style="left:'+x/4+'%;top:'+y/1.8+'%">'+art47([5,4,7][j])+'</div>').join('')+
        '<canvas width="1000" height="450"></canvas></div>'+
        '<div class="facts48"><b>'+power+' damage</b><b>'+a.seconds+'s recharge</b><b>'+a.limit+(a.limit===1?' target':' targets max')+'</b></div>'+
        '<p>'+a.area+'. '+a.detail+'</p><div class="foot48"><small>Upgrade '+esc(a.hero)+' to level 5. The move fires automatically when ready.</small>'+
        (reduced()?'':btn('replay48','Replay','gold41'))+'</div>';
       if(s&&access(n)){
         panel.insertAdjacentHTML('beforeend',btn('use51','Use '+esc(a.hero)+' for new towers','gold41 use51'));
       }
       const surface=panel.querySelector('canvas'),context=surface.getContext('2d');
       const caster=panel.querySelector('.caster48'),foes=panel.querySelectorAll('.dummy48');
       context.setTransform(2.5,0,0,2.5,0,0);
       function draw(f){
         context.clearRect(0,0,400,180);
         if(f<=1)flight48(context,a,src,points[0],f);
         else impact48(context,a,src,points,Math.min(1,f-1));
       }
       play=()=>{
         cancelAnimationFrame(frame);
         if(reduced()){draw(.7);return}
         const start=performance.now();
         function tick(now){
           if(!box.open)return;
           const t=Math.max(0,(now-start)/880);
           if(t>=2.35){draw(.72);return}
           if(t<=2)draw(t);
           else context.clearRect(0,0,400,180);
           caster.style.transform='translateY('+(-11*Math.sin(Math.min(1,t)*pi48))+'%) rotate('+(-9*Math.sin(Math.min(1,t*1.3)*tau48))+'deg)';
           for(const foe of foes){
             const hit=Math.sin(pi48*Math.min(1,Math.max(0,(t-1)*2)));
             foe.style.transform='translateX('+hit*16+'%) rotate('+hit*9+'deg)';
             foe.style.filter='brightness('+(1+hit*1.2)+')';
           }
           frame=requestAnimationFrame(tick);
         }
         frame=requestAnimationFrame(tick);
       };
       play();
     }
     function close(){
       cancelAnimationFrame(frame);box.close();box.remove();guard=null;
       if(resume&&c.paused()&&!document.hidden)c.pause();
     }
     box.onkeydown=e=>e.stopPropagation();
     box.oncancel=e=>{e.preventDefault();close()};
     box.onclick=e=>{
       const b=e.target.closest('[data-go]');if(!b)return;
       if(b.dataset.go==='exit')return close();
       if(b.dataset.go==='view48')return show(+b.dataset.hero);
       if(b.dataset.go==='use51'&&s&&access(selected)){close();selectHero51(selected);return}
       if(b.dataset.go==='replay48')play();
     };
     search.oninput=renderNames;
     document.body.append(box);renderNames();show(start);
     box.showModal();
     const selectedButton=names.querySelector('[aria-pressed=true]');
     selectedButton?.focus({preventScroll:true});
     selectedButton?.scrollIntoView({block:'nearest',inline:'nearest'});
   }
   function moveButton48(t){
     const a=move48(t.id),max=active48(t);
     return btn('gallery48','<span class="sigArt48">'+crest48(a)+'</span><span><small>'+(max?'Signature move':'Unlocks at level 5')+'</small><strong>'+esc(a.name)+'</strong></span><span class="watch48">Preview</span>',
       'sig48','style="--move:'+shade48(a)+'" aria-label="Preview '+esc(a.name)+'"');
   }
   function movePanel48(t){
     const a=moveStats48(t,p),max=active48(t);
     return '<div class="movePanel48" style="--move:'+shade48(a)+'">'+moveButton48(t)+
       (max?'<div class="status48"><span>Auto</span><b id="rest48">Ready</b></div><div class="cool48"><i></i></div>':'')+
       '<small>'+a.damage+' damage · '+a.seconds+'s recharge</small><p>'+a.area+'. '+a.detail+'</p></div>';
   }
   function charge48(){
     const selected=current(),label=sel('#rest48');
     for(const t of s.towers){
       if(!t||!active48(t))continue;
       const left=Math.ceil((t.rest48||0)*10),b=tiles[t.slot];
       const pct=100-Math.ceil(100*left/(move48(t.id).seconds*10));
       if(b.dataset.charge!==String(pct)){
         b.dataset.charge=String(pct);b.style.setProperty('--charge',pct+'%');
       }
       b.classList.toggle('winding48',!!t.wind48);
       b.classList.toggle('boosted48',t.haste48>0);
       if(t===selected&&label){
         const text=t.wind48?'Casting':left?(left/10).toFixed(1)+'s':'Ready';
         if(label.textContent!==text)label.textContent=text;
         const bar=label.parentNode.nextElementSibling.firstElementChild;
         if(bar.style.width!==pct+'%')bar.style.width=pct+'%';
       }
     }
   }

   function fieldGuide47(){
     if(guard||choosing46)return;
     const wave=s?Math.max(1,s.wave+(s.mode==='ready'?1:0)):1;
     const resume=s?.mode==='attack'&&!c.paused();
     if(resume)c.pause();
     const rival=s?.mode==='attack'&&duel&&(s.mobs.some(m=>m.raid&&m.k===3&&m.hp>0)||s.pending.includes(code47(3,true)));
     const loop=!!(s&&(endless||duel)),initial=rival?s.raidLevel-1:boss47(wave);
     const ranges=loop?[]:Array.from({length:Math.ceil(classicWaves50/cycle50)},(_,i)=>
       'Waves '+(i*cycle50+1)+'–'+Math.min(classicWaves50,(i+1)*cycle50));
     let encounters,tabs;
     const portrait=i=>encounters[i].final?art47(kind47(wave47(classicWaves50)[0])):art47(3,i);
     const tabText=i=>{
       const {raid,stage,tier}=encounters[i];
       return (raid?'Rival':'W. '+stage)+'<small style="color:'+levelTones47[tier-1]+'">Lv. '+tier+'</small>';
     };
     const tabLabel=i=>{
       const {raid,stage,tier}=encounters[i];
       return (raid?'Rival squad, wave ':'Wave ')+stage+', level '+tier;
     };
     const box=guard=document.createElement('dialog');
     box.className='game41 codex47';box.setAttribute('aria-labelledby','guideTitle47');
     box.innerHTML=`<header><h2 id="guideTitle47">Enemy guide</h2>${closeBtn()}</header>
       <div class="book47">
       ${loop?'':`<div class="foeTabs47" id="ranges50" role="group" aria-label="Classic waves" style="grid-template-columns:repeat(${ranges.length},minmax(0,1fr));margin-bottom:10px">
          ${ranges.map((label,i)=>btn('range'+i,label)).join('')}</div>`}
       <div class="foeTabs47" id="encounters50" role="group" aria-label="Preview encounters"></div>
       <div id="page47" aria-live="polite"></div>
       <p class="foot47">Enemies level up every 5 waves and gain HP each wave. Level 5 starts on wave 21. Bosses appear on even waves. ${loop?'In Duel, rivals choose the level of their red-flag squads.':'In Classic, defeat the level 5 bosses on waves 22 and 24, then defend the gate on wave 25.'}</p>
       </div>`;
     const groups=Array.from(box.querySelectorAll('#ranges50 button')),row=box.querySelector('#encounters50');
     function openPage(at,selected=0){
       encounters=guide50(at,loop,rival?s.raidLevel:0);
       groups.forEach((button,i)=>button.setAttribute('aria-pressed',String(page50(at)===i)));
       row.style.gridTemplateColumns='repeat('+encounters.length+',minmax(0,1fr))';
       row.innerHTML=encounters.map((e,i)=>btn('level'+i,portrait(i)+'<span>'+tabText(i)+'</span>','','aria-label="'+tabLabel(i)+', '+(e.final?'Final wave':bosses47[i].name)+'"')).join('');
       tabs=Array.from(row.querySelectorAll('button'));
       show(selected);
     }
     function show(i){
       const {raid,stage,tier,final}=encounters[i],boss=bosses47[i];
       const stats=(k,z)=>{
         const hp=health47(stage,tier,z,raid);
         return '<span class="foeStats47"><b>'+num(hp)+' HP</b>'+(z.skill==='shell'?'<b class="shieldText47">+'+num(Math.round(hp*.34))+' shield</b>':'')+'<b>−'+damage47(k,tier)+' gate HP</b></span>';
       };
       tabs.forEach((tab,j)=>tab.setAttribute('aria-pressed',i===j?'true':'false'));
       const detail=final?`<h3>Final wave</h3><p>${wave47(stage).length} enemies attack without a boss. Keep at least 1 gate HP to win Classic.</p>`:
         `<h3>${boss.name}</h3>${stats(3,boss)}<p>${boss.note}</p>`;
       box.querySelector('#page47').innerHTML=`<div class="bigBad47" style="--tier:${levelTones47[tier-1]}">${portrait(i)}<div>
         <small>${raid?'RIVAL · ':''}WAVE ${stage} &nbsp; / &nbsp; LEVEL ${tier}${final?'':' BOSS'}</small>
         ${detail}</div></div>
         <div class="family47"><h3>${raid?'Rival squad':'Regular mobs'}</h3><span>Level ${tier} · Wave ${stage} stats</span></div>
         <div class="bestiary47">${roster47.map((mob,k)=>mob?`<article>${art47(k)}<div><strong>${mob.name}</strong>${stats(k,mob)}<p>${mob.note}</p></div></article>`:'').join('')}</div>`;
     }
     function close(){
       box.close();box.remove();guard=null;
       if(resume&&c.paused()&&!document.hidden)c.pause();
     }
     box.oncancel=e=>{e.preventDefault();close()};
     box.onkeydown=e=>e.stopPropagation();
     box.onclick=e=>{
       const button=e.target.closest('button');if(!button)return;
       if(button.dataset.go==='exit')return close();
       if(groups.includes(button))return openPage(1+cycle50*groups.indexOf(button));
       if(tabs.includes(button))show(tabs.indexOf(button));
     };
     document.body.append(box);openPage(wave,initial);box.showModal();
     tabs[initial].focus({preventScroll:true});
   }
   let lastThreat47='',threatChip47,lastBossHP47;
   function threat47(){
     const chip=threatChip47;if(!chip)return;
     const active=s.mode==='attack',wave=Math.max(1,s.wave+(s.mode==='ready'?1:0));
     const liveBoss=active?s.mobs.find(x=>x.k===3&&x.hp>0):null;
     const soon=active?s.pending.find(n=>kind47(n)===3):(wave%2?null:3);
     const boss=!!liveBoss||soon!=null,raid=liveBoss?liveBoss.raid:!!(soon&4);
     const tier=liveBoss?.level||(raid?s.raidLevel:level47(wave));
     const species=liveBoss?.boss??(raid?tier-1:boss47(wave));
     const key=[wave,active,tier,species,boss,raid,liveBoss?.id].join();
     const hp=liveBoss?liveBoss.hp+liveBoss.shield:0;
     if(lastThreat47===key&&lastBossHP47===hp)return;
     lastBossHP47=hp;
     if(lastThreat47!==key){
       lastThreat47=key;
       const face=boss?3:kind47(wave47(wave)[0]);
       const line=boss?bosses47[species].name:active?'On the road':'Wave '+wave;
       chip.style.setProperty('--tier',levelTones47[tier-1]);
       chip.classList.toggle('warn47',boss);
       chip.innerHTML=art47(face,species)+'<span><strong>Lv. '+tier+' · '+line+'</strong><small>'+(boss?(raid?'Rival boss':'Boss')+' · ':'')+'Enemy guide</small></span>';
       chip.setAttribute('aria-label','Enemy guide. '+(boss?'Boss '+line+'. ':'')+'Level '+tier+'. Wave '+wave+'.');
     }
     if(liveBoss){
       const cap=liveBoss.max+Math.round(species===1?liveBoss.max*.34:0);
       chip.style.setProperty('--hp',Math.min(100,100*hp/cap)+'%');
       const title=(raid?'Rival ':'')+'Boss · '+num(hp)+' HP';
       const label=chip.querySelector('small');if(label.textContent!==title)label.textContent=title;
     }else chip.style.setProperty('--hp','0%');
   }

   function choose46(){
     const m=duel,r=m.room,limit=budget(r.round),order=m.order?.length===9?m.order.slice():[0,0,0,0,0,0,0,0,1];
     const box=choosing46=document.createElement('dialog');
     box.className='game41 raid46 planBox47';box.setAttribute('aria-labelledby','raidTitle46');
     box.innerHTML=`<header><h2 id="raidTitle46">Plan your attack</h2>${closeBtn()}</header>
       <div class="plan46"><div class="planTop46"><div><small>WAVE ${r.round}</small><b>Rival gate · ${r.opponent} / ${gateHP47} HP</b></div>
       <div class="energy46" aria-live="polite"></div></div>
       <div class="armyLevel47"><div><strong>Squad level</strong><small>Each level adds 20% base HP for 1 extra energy.</small></div>
         <div role="group" aria-label="Squad level">${bosses47.map((_,i)=>btn('up'+i,String(i+1),'','aria-label="Squad level '+(i+1)+'"')).join('')}</div>
       </div>
       <div class="squads46">${[0,1,2,4,5,6,7,3].map(i=>`<div class="unit46 u${i}"><span class="pic46">${art47(i)}</span>
         <div><strong>${squad46[i].name}</strong><span class="price46">${squad46[i].cost} ⚡</span><small></small></div>
         <div class="stepper46">${btn('less'+i,'−','',`aria-label="Remove ${squad46[i].name}"`)}<b id="count46-${i}">0</b>${btn('more'+i,'+','',`aria-label="Add ${squad46[i].name}"`)}</div></div>`).join('')}</div>
       <div class="footer47"><p class="army46" role="status"></p>
       <div class="send46">${btn('undo46','Clear')+btn('send46','Answer to attack','gold41')}</div></div></div>`;
     const query=x=>box.querySelector(x),key=x=>query('[data-go="'+x+'"]');
     function refresh(){
       const tier=order[8],left=limit-spent(order),empty=!order.slice(0,8).some(Boolean);
       query('.energy46').textContent=left+' / '+limit+' energy';
       query('.army46').textContent=!empty?'Sending · '+label46(order):'Add at least one squad. Energy refills every wave.';
       key('send46').disabled=empty;
       key('undo46').disabled=left===limit;
       bosses47.forEach((b,i)=>{
         const button=key('up'+i),cost=i-(tier-1);
         button.setAttribute('aria-pressed',tier===i+1?'true':'false');
         button.disabled=left-cost<(empty?1:0);button.title='Level '+(i+1)+' · '+b.name;
       });
       squad46.forEach((unit,i)=>{
         const row=query('.unit46.u'+i);
         if(i===3){
           row.querySelector('.pic46').innerHTML=art47(3,tier-1);
           row.querySelector('strong').textContent=bosses47[tier-1].name;
         }
         row.classList.toggle('sent47',order[i]>0);
         const hp=health47(r.round,tier,species47(i,tier-1),true);
         row.querySelector('small').textContent=(i===3?'Boss':unit.tag)+' · '+damage47(i,tier)+' dmg'+(unit.count>1?' each':'');
         row.title=(i===3?bosses47[tier-1]:unit).note+' '+num(hp)+' HP each.';
         query('#count46-'+i).textContent=order[i];
         key('less'+i).disabled=order[i]===0;
         key('more'+i).disabled=left<unit.cost||order[i]>=8;
       });
     }
     function hide(){m.order=order;box.close();box.remove();choosing46=null;stash46()}
     box.onkeydown=e=>e.stopPropagation();box.oncancel=e=>{e.preventDefault();hide()};
     box.onclick=e=>{
       const b=e.target.closest('[data-go]');if(!b||b.disabled)return;
       const a=b.dataset.go;
       if(a==='exit'){hide();return}
       if(a==='send46'){
         hide();asking=true;status46();
         return studio43.gate('Duel · Wave '+r.round,deck,bonus=>{
           asking=false;if(!d.open||duel!==m)return;
           if(bonus)s.gold+=15;
           queue46('lock',{order});menu();stats();status46();
           say((bonus?'First try! +15 gold. ':'')+'Sending your attack…');
         },()=>{asking=false;status46();sync46()});
       }
       if(a==='undo46'){order.fill(0);order[8]=1}
       else if(a.startsWith('up'))order[8]=Number(a.at(-1))+1;
       else order[Number(a.at(-1))]+=a.startsWith('more')?1:-1;
       refresh();
     };
     document.body.append(box);refresh();box.showModal();key('more0').focus({preventScroll:true});
   }
   function end46(r){
     const won=duel?.room.side===r.winner,draw=r.winner===-1,expired=r.reason==='expired';
     const title=expired?'Duel unavailable':draw?'Both gates fell':won?'Victory!':'Your gate fell';
     const result=expired?'The room expired or your tab lost its checkpoint. Host a new duel to play again.':
       r.reason==='left'?'Your opponent left the duel.':r.reason==='timeout'?'The waiting period ended.':
       draw?'Both gates fell in the same wave. It’s a draw.':won?'Your attack broke through. Your gate held.':'Your opponent defended their gate.';
     c.reset();clearSeat();stop46();s=game=null;runningSave=false;
     d.classList.remove('play44','attacking44','paused41','dueling46');d.classList.add('files45');
     d.innerHTML=`<header><h2>Lantern Keep · Duel</h2>${closeBtn()}</header><section class="waiting46 end46">
       ${atlas44(won?4:8)}<small>WAVE ${r.round}</small><h3>${r.reason==='timeout'&&!won?'Time’s up':title}</h3><p>${result}</p>
       ${expired?'':`<div class="score46"><span>You <b>♥ ${r.health}</b></span><span>Rival <b>♥ ${r.opponent}</b></span></div>`}
       <div>${btn('duel46','New duel','gold41')} ${btn('again','Solo games')}</div></section>`;
     d.scrollTop=0;find('duel46').focus({preventScroll:true});
   }
   function exit46(){
     const match=duel;
     function leave(){
       const lobby=match.room.phase==='lobby';
       c.stop();clearSeat();stop46();
       send46(match.token,match.code,'leave').catch(()=>{});
       if(lobby)lobby46();else ui.close(true);
     }
     if(match.room.phase==='lobby'){leave();return true}
     const resume=s?.mode==='attack'&&!c.paused();
     if(resume)c.pause();
     const stay=()=>{if(resume&&c.paused()&&!document.hidden)c.pause()};
     prompt45('Leave this duel?','Leaving ends the match and gives your opponent the win. Your solo files will stay unchanged.',[
       ['stay','Keep playing','',stay],['leave','Leave duel','danger45',leave]
     ],stay);
     return true;
   }
   function command46(cmd){
     if(cmd==='duel46'){s=game=null;lobby46();return true}
     if(cmd==='files46'){stop46();selectMode();return true}
     if(cmd==='resume46'){const m=drafts();if(m)connect46('state',m.code,m);return true}
     if(cmd==='host46'){connect46('host');return true}
     if(!duel)return false;
     if(cmd==='copy46'){
       const code=duel.code;
       Promise.resolve().then(()=>navigator.clipboard.writeText(code)).then(()=>{if(find('copy46'))find('copy46').textContent='Code copied'}).catch(()=>{if(find('copy46'))find('copy46').textContent='Select the code above to copy it'});
       return true;
     }
     if(cmd==='leave46'){exit46();return true}
     if(!s)return true;
     if(cmd==='launch'&&find('launch')?.dataset.claim==='yes'){queue46('claim');return true}
     if(duel.request||duel.room.locked||s.mode==='end')return true;
     if(cmd==='launch'){
       if(s.mode==='ready'&&hasFighter44(s)&&duel.room.phase==='plan')choose46();
       return true;
     }
     return false;
   }

   const modeText=()=>duel?'Duel':endless?'Endless':'Classic';
   const c=clock(ui,dt=>{
     game.step(dt);
     if(s.mode!=='attack'){
       c.stop();fx=[];redraw();
       if(duel){
         queue46('finish',{hp:s.lives});
         menu();status46();say('Wave complete. Checking your opponent’s gate…');return;
       }
       if(endless&&s.won>0){
         const user=read();
         if((user.endless43||0)<s.won){user.endless43=s.won;try{put(user)}catch{}}
       }
       if(s.mode==='end')finish();else{
         persist();menu();stats();
         const next=s.wave+1;
         const tip=!endless&&next===classicWaves50?' · Final wave next!':next%2===0?' · '+bosses47[boss47(next)].name+' next!':'';
         say('Wave '+s.won+' clear! +30 gold'+(s.bonus?' · +'+s.bonus+' bonus gold':'')+tip);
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
     if(duel){stash46();return true}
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
     if(duel)return exit46();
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
       'Protect 25 gate HP. Enemies level up every 5 waves. Bosses attack on even waves. Answer correctly on your first try before each wave to earn 15 extra gold.';
     const choice=mode=>{
       if(!old&&!f.broken)return use45(f,false,mode);
       prompt45('Replace file '+f.n+'?',`The previous game will be lost. Start a new ${mode?'Endless':'Classic'} game in file ${f.n}?`,[
        ['cancel','Cancel','',()=>{}],['replace','Replace file '+f.n,'danger45',()=>use45(f,false,mode)]
       ]);
     };
     prompt45('New game · File '+f.n,detail,[
       ['standard','Classic · '+classicWaves50+' waves','gold41',()=>choice(false)],['endless','Endless · ∞','',()=>choice(true)]
     ]);
   }
   function begin(saved){
     stored=false;slot=hover=-1;kit=kits[saved?.kit]?saved.kit:0;cursor=1;seen='';fx=[];zoom=1;quiet=reduced();
     lastThreat47='';game=fortress(p,notify,endless,saved?.save);s=game.s;runningSave=!duel;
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
        <div class="bottom44">${btn('guide47','','dangerChip47','title="Open the enemy guide"')}<span id="hint44" role="status">Choose a card and tap a grass square to build.</span>
          <div>${btn('minus','−','','aria-label="Zoom out"')}${btn('fit','Fit','','aria-label="Fit map"')}${btn('plus','+','','aria-label="Zoom in"')}</div>
        </div></div>
        <div class="shelf44"><div class="rack51"><div id="switch51"></div><div id="picker44" aria-label="Tower controls" role="group"></div><div id="waveAction44"></div></div></div>
       </div>${c.cover()}`;
     tiles=Array.from(d.querySelectorAll('.tile44'));boardEl=sel('.map44');scroll=sel('.pan44');
     threatChip47=find('guide47');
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
     if(duel)status46();else if(saved)message45();else persist();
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
     text('#wave41',duel?'Wave '+duel.room.round:'Wave '+s.wave+(endless?' / ∞':' / '+classicWaves50));
     text('#lives41','♥ '+s.lives+' / '+gateHP47);
     text('#gold41','◆ '+s.gold+' gold');
     if(!duel)text('#hits41',s.kills+(s.kills===1?' KO':' KOs'));
     const u=find('upgrade'),t=current();
     if(u&&t)u.disabled=active48(t)||s.gold<upgradeCost(t)||(!hasFighter44(s)&&s.gold-upgradeCost(t)<60);
     if(t&&find('sell'))find('sell').disabled=t.type!==5&&s.towers.filter(o=>o&&o.type!==5).length===1&&s.gold+Math.floor(.7*t.cost)<60;
     kits.forEach((spec,i)=>find('kit-'+i)?.classList.toggle('poor44',s.gold<spec.cost));
     if(find('launch')){
       find('launch').disabled=asking||s.mode!=='ready'||!hasFighter44(s);
       if(duel)status46();else text('[data-go="launch"]',actionLabel());
     }
   }
   function preview(i){
     hover=i;
     if(!pads[i])i=slot;
     if(!pads[i]){range.hidden=true;return}
     const t=s.towers[i]||{type:kit,id:gear(kit),level:1},r=radius(t),col=kits[t.type].tone;
     range.hidden=false;range.classList.toggle('ghost44',!s.towers[i]);
     range.style.cssText=place44(pads[i])+'width:'+Math.max(40,2*r)/12+'%;--tone:'+col;
     range.innerHTML=!s.towers[i]?`<div style="width:${4800/Math.max(40,2*r)}%">${face44(t.id)}</div>`:'';
   }
   function tile(i){
     const t=s.towers[i],b=tiles[i];
     b.classList.toggle('built44',!!t);
     b.classList.toggle('max48',!!t&&active48(t));
     b.classList.remove('winding48','boosted48');delete b.dataset.charge;
     if(t&&active48(t))b.style.setProperty('--move',shade48(move48(t.id)));
     else{b.style.removeProperty('--move');b.style.removeProperty('--charge')}
     b.setAttribute('aria-label',t?name(t)+' level '+t.level+' at '+coord44(i)+(active48(t)?'. '+move48(t.id).name:'')+'. Manage':'Build at '+coord44(i));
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
     const strip=sel('#switch51');
     if(t){
       strip.innerHTML=`<div class="title44">${back}<strong>Tile ${coord44(slot)}</strong></div>`;
       const k=kits[t.type],up=upgradeCost(t),r=radius(t),max=active48(t),next=t.level+1;
       const details=z=>z.type===5?'+'+payout44(z)+' gold per wave':damage44(z,p)+' damage · '+num44(radius(z)/48)+' tiles'+(k.push?' · '+num44(k.push*(1+.2*(z.level-1))/48)+' push':z.type===6?' · +'+mark44(z)+' gold':'');
       list.innerHTML=`<div class="manage44" style="--tone:${k.tone}"><div class="hero44">${face44(t.id)}
         <div><strong>${esc(name(t))}</strong><small>Level ${t.level} / 5</small>
           <div class="steps48" aria-hidden="true">${Array.from({length:5},(_,i)=>'<i class="'+(t.level>i?'lit':'')+'"></i>').join('')}</div>
         </div></div>
         <p>${esc(powerText(t))}</p>
         <b>${details(t)}</b>${t.level<cap48?`<small>Next · ${details({...t,level:t.level+1})}</small>`:''}
         ${max?'':btn('upgrade','Upgrade to Lv. '+next+coin(up),'gold41 up48','aria-label="Upgrade to level '+next+' for '+up+' gold"')}
         ${movePanel48(t)}
         <div class="edit44">${r?btn('aim','Target · '+(t.strong?'Strongest':'First')):''}${btn('sell','Sell +'+Math.floor(.7*t.cost)+' gold','sell44')}</div>
         </div>`;
     }else{
       const k=kits[kit],hero=gear(kit),move=move48(hero);
       strip.innerHTML=btn('swap',`<span class="face51" aria-hidden="true">${face44(hero)}</span>
         <span class="label51"><strong>${esc(move.hero)}</strong><small>${k.guest?'Specialist':k.name+' tower'}</small></span>
         <b>Change hero</b>`,'swap51','aria-haspopup="dialog" aria-label="Change hero, currently '+esc(move.hero)+'"');
       list.innerHTML=`<div class="cards44">${kits.map((z,i)=>btn('kit-'+i,
          `<span class="price44">${coin(z.cost)}</span><span class="face44">${face44(gear(i))}</span>
          <strong>${z.name}</strong><small>${z.text}</small>`,
          'card44 kind'+i,`aria-label="${z.name}, ${z.cost} gold, ${z.text}${z.guest?'':', '+esc(crew[id][0])}" aria-pressed="${kit===i}" title="${z.info}" style="--tone:${z.tone}"`)).join('')}
          ${btn('gallery48',crest48(move)+'<strong>Moves</strong><small>Level 5</small>','card44 moves51','aria-label="Preview '+esc(move.name)+' and level 5 moves" aria-haspopup="dialog"')}</div>
         <div class="info44">${esc(k.guest?k.info:powerText({id,type:kit}))}</div>`;
     }
     list.scrollTop=restore?oldTop:0;
     if(restore?.startsWith('kit-')){
       const card=find(restore),rect=card.getBoundingClientRect(),area=list.getBoundingClientRect();
       if(rect.top<area.top)list.scrollTop-=area.top-rect.top;
       else if(rect.bottom>area.bottom)list.scrollTop+=rect.bottom-area.bottom;
     }
     if(!find('launch'))action.innerHTML=btn('launch',actionLabel(),'start41');
     sel('.chosen44')?.classList.remove('chosen44');
     if(t)tiles[slot].classList.add('chosen44');
     preview(hover);seen='';stats();charge48();
     if(restore){
       const el=find(restore);
       el?.focus({preventScroll:true});
       if(el&&el.disabled)find('gallery48')?.focus({preventScroll:true});
     }
   }

   function notify(kind,x){
     if(quiet)return;
     if(kind==='special'){
       fx.push({signature48:true,...x,time:s.time,life:impactTime48});
       if(x.bonus)fx.push({x:x.src[0],y:x.src[1],text:'+'+x.bonus+' gold',tone:'#ffea75',time:s.time,life:.93});
       const actor=tiles[x.slot]?.firstElementChild;
       actor?.animate([{scale:1.18,translate:'0 -12%'},{scale:.94,translate:'0 4%',offset:.55},{scale:1,translate:'0 0'}],270);
       return;
     }
     if(kind==='boss'){
       sel('#wave41')?.animate([{color:'#ffe39c'},{color:'#ff8d8d',scale:1.1},{scale:1}],620);
       return;
     }
     if(kind==='mend'||kind==='shatter'){
       const heal=kind==='mend';
       if(fx.length<190)fx.push({x:x.pos[0],y:x.pos[1],time:s.time,life:heal?.62:.38,tone:heal?'#91ffb0':'#7edbff',size:heal?88:48,count:heal?8:13});
       return;
     }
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
       text:kill?'+'+x.loot:leak?'−'+damage47(x.k,x.level)+' ♥':'',size:sz[x.type],type:x.type,count:x.type===0?5:13});
   }
   function redraw(){
     stats();threat47();charge48();const dead=new Set(layer.children);
     for(const m of s.mobs){
       if(!m.node){
         const e=m.node=document.createElement('div');e.className='mob41 mob'+m.k+(m.raid?' raidMob46':'');
         const tier=levelTones47[m.level-1];e.style.setProperty('--tier',tier);
         e.innerHTML=bar(m.hp,m.max)+'<b class="rank47">'+m.level+'</b>'+art47(m.k,m.boss);
         e.setAttribute('aria-hidden','true');layer.append(e);
       }
       const e=m.node;dead.delete(e);
       e.style.left=m.pos[0]/12+'%';e.style.top=m.pos[1]/7.2+'%';
       e.firstChild.firstChild.style.width=100*m.hp/m.max+'%';
       e.classList.toggle('exposed48',m.exposed48>0);
       e.classList.toggle('guarded47',m.shield>0);
       e.classList.toggle('healed47',m.pulse>0);
       e.classList.toggle('rushing47',m.rush);
       e.classList.toggle('marked44',m.mark>0);e.classList.toggle('push44',m.back>0);
       e.style.filter=m.hit?'brightness(1.8)':m.slow?'drop-shadow(0 0 6px #99ffff) hue-rotate(72deg)':'';
       if(m.lastX!==undefined&&m.lastX!==m.pos[0])e.lastElementChild.style.scale=m.lastX>m.pos[0]?'1 1':'-1 1';
       m.lastX=m.pos[0];
     }
     dead.forEach(e=>e.remove());paint44(canvas,s,fx,quiet);
   }
   function finish(){
     if(stored)return;stored=true;runningSave=false;
     const user=read(),win=victory50(s,endless),coins=s.won*3+(win?35:0);
     const cleared=s.won+(endless?' endless waves':' / '+classicWaves50+' waves');
     user.coins+=coins;user.xp+=s.won*2;if(!endless)user.keep41=Math.max(user.keep41||0,s.won);
     logGame(user,{name:'Lantern Keep',title:cleared,vale38:s.kills+' KOs',coins});
     let saved=true;try{
       // Retire the checkpoint before awarding coins, so it cannot be replayed.
       rev=store45(fileNo,rev,{endless,done:true,win,won:s.won,kills:s.kills});
       put(user)
     }catch{saved=false}
     d.classList.remove('play44','attacking44');
     d.innerHTML=`<header><h2>Lantern Keep</h2>${closeBtn()}</header><div class="banner41 intro44">
       ${atlas44(win?4:5)}<small>${cleared} cleared · ${s.kills} KOs</small><h3>${win?'The gate stands!':'The gate fell'}</h3>
       <p>${saved?'+'+coins+' coins · +'+s.won*2+' XP · Best wave '+(endless?user.endless43||0:user.keep41):'Progress could not be saved.'}</p>${btn('again','Play again','gold41')} ${btn('exit','Back to games')}</div>`;
     d.scrollTop=0;find('again').focus({preventScroll:true});
   }
   d.action=cmd=>{
     if(guard||asking)return;
     if(cmd==='guide47')return fieldGuide47();
     if(cmd==='gallery48')return gallery48(s?(current()?.id??gear(kit)):p.wear);
     if(command46(cmd))return;
     if(c.act(cmd)){if(cmd==='pause'||cmd==='speed')persist();return}
     if(cmd==='again'){selectMode();return}
     if(!runningSave&&/^(new|load)-[123]$/.test(cmd)){
       const f=files[Number(cmd.at(-1))-1];
       if(cmd.startsWith('new-'))new45(f);else if(f.data?.save)use45(f,true);
       return;
     }
     if(!s||s.mode==='end')return;
     const [a,n]=cmd.split('-'),i=+n;
     if(a==='plus'||a==='minus'||a==='fit'){
       const step=scroll.clientWidth<590?1:.5;
       setZoom(a==='fit'?1:zoom+(a==='plus'?step:-step));return;
     }
     if(a==='pad'){
       focusCell(i,false);
       if(s.towers[i]){
         slot=slot===i?-1:i;menu();
         say(slot<0?'Choose a grass square to build.':'Manage this defender or choose another tower.');
         return;
       }
       if(current()){slot=-1;menu();say('Pick a defender, then tap a grass square.');return}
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
       kit=i;slot=-1;menu(cmd);persist();
       say(name({id:gear(i),type:i})+' · '+kits[i].cost+' gold. Tap the grass to build.');return;
     }
     if(a==='swap')return heroes51();
     if(a==='backcards'){
       slot=-1;menu();find('kit-'+kit)?.focus({preventScroll:true});
       say('Select a grass square to place '+kits[kit].name+'.');return;
     }
     if(['aim','upgrade','sell'].includes(a)&&current()){
       const t=current(),at=slot;
       if(!game.manage(at,a))return;
       if(a==='sell'){slot=-1;say('Sold for '+Math.floor(.7*t.cost)+' gold.')}else if(a==='upgrade')say(name(t)+' reached level '+t.level+'.');
       const unlock=a==='upgrade'&&active48(t);
       tile(at);menu(a==='sell'?'kit-'+kit:unlock?'gallery48':cmd);persist();
       if(unlock){
         say(move48(t.id).name+' unlocked! It fires automatically.');
         if(!quiet)tiles[at].animate([{scale:1},{scale:1.48,filter:'brightness(1.65)',offset:.37},{scale:1}],510);
       }
       return;
     }
     if(a==='launch'&&s.mode==='ready'&&hasFighter44(s)){
       asking=true;
       return studio43.gate('Lantern Keep · Wave '+(s.wave+1),deck,bonus=>{
         asking=false;if(!d.open||s.mode!=='ready')return;
         if(bonus)s.gold+=15;
         game.launch();if(s.mode==='attack')c.start();slot=-1;menu();persist();
         say((bonus?'First try! +15 gold. ':'')+(s.wave%2===0?bosses47[boss47(s.wave)].name+' incoming!':'You can build or upgrade during the wave.'));
       },()=>{asking=false});
     }
   };
   d.addEventListener('keydown',e=>{
     if((!live()&&(!duel||!s))||guard||asking||e.altKey||e.metaKey||e.ctrlKey||e.repeat||d.classList.contains('paused41'))return;
     if(/^[1-7]$/.test(e.key)){e.preventDefault();d.action('kit-'+(+e.key-1));focusCell(cursor,true)}
   });
   function selectMode(warning=''){
     files=files45.map(file45);runningSave=false;s=game=null;asking=false;
     d.classList.remove('play44','attacking44','paused41');d.classList.add('files45');
     function card45({n,data,broken}){
       const saved=data?.save,active=!!saved,done=!!data?.done;
       const mode=data?.endless?'Endless':'Classic';
       const state=broken?'Unavailable':!data?'Empty':done?(data.win?'Victory':'Game over'):saved.mode==='attack'?'In wave':'Building';
       const title=active?mode+' · Wave '+saved.wave+(data.endless?'':' / '+classicWaves50):done?mode+' · '+data.won+' cleared':broken?'Unreadable save':'New adventure';
       const count=active?saved.towers.filter(Boolean).length:0;
       const desc=active?`<span>♥ ${restoredHP47(saved)} / ${gateHP47} HP</span><span>◆ ${num(saved.gold)} gold</span><span>${count} tower${count===1?'':'s'}</span>`:done?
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
     d.innerHTML=`<header><h2>Lantern Keep</h2><div>${btn('gallery48',crest48(move48(ETERNAL))+'Level 5 moves','help47 moves48')}${btn('guide47',art47(4)+'Enemy guide','help47')}${closeBtn()}</div></header>
      <section class="choose45">
        <button class="duelEntry46" type="button" data-go="duel46">
          <span class="clash46">${atlas44(8)}<b>VS</b>${art47(3,4)}</span>
          <span><strong>Duel <em>1 vs 1</em></strong><small>Send attackers to a friend’s gate and defend your own.</small></span>
          <span class="enter46">${drafts()?'Return or play':'Host or join'}</span>
        </button>
        <div class="head45"><div><small>Tower defence</small><h3>Choose a save file</h3></div><b>Best endless wave · ${num(read().endless43)}</b></div>
        <p>${portable.active?'Autosaves on this device and syncs with your account.':'Guest saves stay in this browser on this device.'} Defend 25 gate HP for ${classicWaves50} waves in Classic or play Endless. Enemies level up every 5 waves. Bosses attack on even waves.</p>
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

