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
   function close(){
     if(!d.isConnected)return;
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
   return {d,sel,close,cleanup:fn=>onClose=fn,escape:fn=>onPause=fn};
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
     const curve=magic?-size*.85:leaf?-size*.4:0;
     emit(x,y,arrow?size*.86:size*.58,shape,[{transform:'rotate('+angle+'deg) scale(.6)'},{transform:`translate(${dx*.51}px,${dy*.5+curve}px) rotate(${angle+(arrow?0:130)}deg)`,offset:.48},{transform:`translate(${dx}px,${dy}px) rotate(${angle+(arrow?0:280)}deg)`}],233);
     if(magic)emit(tx,ty,size*1.55,ring,[{transform:'rotate(-144deg) scale(.2)'},{transform:'rotate(0deg) scale(1.22)',opacity:0}],490,182);
   }
   if(id===ETERNAL&&magic){
     const crescent='<circle cx="18" cy="18" r="14" fill="#281744" stroke="#f4cfff" stroke-width="1"/><path d="M24 5A14 14 0 0 0 15 31A14 14 0 0 1 24 5" fill="#ffde80"/>';
     emit(tx,ty,size*1.42,crescent,[{transform:'scale(.05) rotate(-140deg)'},{transform:'scale(1.22) rotate(25deg)',opacity:.94,offset:.5},{transform:'scale(.18) rotate(115deg)',opacity:0}],555,135);
   }
   const total=style==='nova'?10:magic||style==='bash'?5:2;
   for(let i=0;i<total;i++){
     const a=2*Math.PI*i/total+id*.13;
     emit(tx,ty,size*(.16+total*.027),stamp,[{transform:'scale(.4)'},{opacity:1,offset:.37},{transform:`translate(${Math.cos(a)*size*.84}px,${Math.sin(a)*size*.84}px) rotate(128deg)`,opacity:0}],360,style==='bash'?130:208);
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
   return {start,stop,act,tools,cover};
 }
 function showHit(layer,source,target,kind,id,n){
   if(!layer||!source||!target||reduced())return;
   const b=layer.getBoundingClientRect();
   const point=e=>{const r=e.getBoundingClientRect();return [r.left+r.width/2-b.left,r.top+r.height*.5-b.top]};
   const [sx,sy]=point(source),[tx,ty]=point(target);
   burst(layer,id,kind,sx,sy,tx,ty);
   source.animate([{translate:'0'},{translate:(kind==='hurt'?'-':'')+'12px -5px'},{translate:'0'}],345);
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
 const path=[[-24,255],[130,255],[158,227],[158,114],[188,84],[386,84],[417,115],[417,354],[448,385],[658,385],[686,357],[686,202],[714,174],[819,174],[844,199],[844,255],[870,281],[969,281]];
 const pads=[[74,151],[254,179],[326,294],[260,400],[520,147],[535,294],[610,72],[770,277],[778,408],[892,93]];
 const kits=[
   {name:'Arrow',cost:60,range:178,damage:16,period:.53,tone:'#ffdb7b',text:'Fast shots'},
   {name:'Frost',cost:70,range:158,damage:20,period:1.04,tone:'#75f4ff',text:'Slow by 45%'},
   {name:'Flare',cost:90,range:145,damage:41,period:1.35,tone:'#ff8687',text:'Splash damage'}
 ];
 const length=[0],dist=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]);
 for(let i=1;i<path.length;i++)length.push(length[i-1]+dist(path[i-1],path[i]));
 function point(n){
   const i=length.findIndex(x=>x>n);
   if(i<1)return path.at(-1);
   const t=(n-length[i-1])/(length[i]-length[i-1]);
   return path[i-1].map((x,j)=>x+t*(path[i][j]-x));
 }
 const upgradeCost=t=>Math.round(kits[t.type].cost*(t.level===1?.86:1.35));
 const radius=t=>kits[t.type].range+12*(t.level-1)+(role(t.id)===1?18:0);
 const gifts43=['River · +1 gold per KO','Willow · roots on hit','Moon · every fourth shot doubles','Ember · splashes nearby foes','Frost · slows every target','Brass · 15% faster','Lotus · heals every third wave','Sun · +25% vs bosses','Fossil · +40% vs armour','Eternal · every fifth shot triples'];
 function fortress(p,notify=()=>{},endless=false){
   let serial=0;
   const s={lives:10,gold:160,wave:0,won:0,kills:0,towers:[],mobs:[],pending:[],bolts:[],time:0,spawn:0,mode:'ready'};
   function build(slot,type,id){
     const spec=kits[type];if(!pads[slot]||s.towers[slot]||!p.owned.includes(id)||!spec||s.gold<spec.cost||s.mode==='end')return false;
     s.gold-=spec.cost;
     s.towers[slot]={slot,type,id,level:1,strong:false,cost:spec.cost,cd:0};return true;
   }
   function manage(slot,cmd){
     const t=s.towers[slot];if(!t||s.mode==='end')return false;
     if(cmd==='sell'){delete s.towers[slot];s.gold+=Math.floor(.7*t.cost)}
     else if(cmd==='aim')t.strong=!t.strong;
     else if(cmd==='upgrade'&&t.level<3&&s.gold>=upgradeCost(t)){
       const n=upgradeCost(t);s.gold-=n;t.cost+=n;t.level++;
     }else return false;
     return true;
   }
   function launch(){
     if(s.mode!=='ready'||!s.towers.some(Boolean))return;
     s.mode='attack';s.wave++;s.spawn=0;const w=s.wave;
     s.pending=Array.from({length:6+Math.min(38,w)},(_,i)=>w>=3&&i%5===4?2:w>=2&&i%3===1?1:0);
     if(w%5===0)s.pending.push(3);
   }
   function step(dt){
     if(s.mode!=='attack')return;
     s.spawn-=dt;s.time+=dt;
     if(s.spawn<=0&&s.pending.length){
       const k=s.pending.shift();
       const max=Math.round((39+s.wave*9+2.25*s.wave*s.wave)*[1,.75,1.9,5.4][k]);
       s.mobs.push({id:++serial,k,hp:max,max,travel:0,pos:point(0),slow:0,hit:0,v:[84,128,61,53][k]+s.wave*2});
       s.spawn=k===2?1.27:Math.max(.31,1.09-s.wave*.047);
     }
     for(const m of s.mobs){
       if(m.hp<=0)continue;
       m.travel+=m.v*dt*(m.root>0?0:m.slow>0?.55:1);m.root=Math.max(0,(m.root||0)-dt);m.slow=Math.max(0,m.slow-dt);m.hit=Math.max(0,m.hit-dt);
       m.pos=point(m.travel);
       if(m.travel>=length.at(-1)-41){
         m.hp=0;s.lives=Math.max(0,s.lives-[1,1,2,5][m.k]);notify('leak',m);
         if(!s.lives){s.mode='end';return}
       }
     }
     for(const t of s.towers){
       if(!t||(t.cd-=dt)>0)continue;
       const kit=kits[t.type],pos=pads[t.slot];
       let target=null;
       for(const m of s.mobs){
         if(m.hp<=0||dist(pos,m.pos)>radius(t))continue;
         if(!target||(t.strong?m.hp>target.hp:m.travel>target.travel))target=m;
       }
       if(!target)continue;
       const trait=element(t.id);t.shots=(t.shots||0)+1;
       t.cd=kit.period*(role(t.id)===2?.9:1)*(trait===5?.85:1);
       const mult=trait===2&&t.shots%4===0?2:trait===9&&t.shots%5===0?3:trait===7&&target.k===3?1.25:trait===8&&target.k===2?1.4:1;
       s.bolts.push({id:++serial,pos:[...pos],target,trait,type:t.type,job:role(t.id),damage:Math.round(mult*kit.damage*(role(t.id)===0?1.08:1)*[1,1.78,2.95][t.level-1]*power(p,t.id))});
       notify('shoot',t);
     }
     s.bolts=s.bolts.filter(b=>{
       const m=b.target;if(m.hp<=0)return false;
       const distance=dist(b.pos,m.pos),step=dt*655;
       if(distance>step){
         b.pos=b.pos.map((x,i)=>x+(m.pos[i]-x)*step/distance);return true;
       }
       notify('impact',b);
       for(const other of s.mobs){
         if(other.hp<=0)continue;
         const nearby=other!==m,ember=b.trait===3,reach=b.type===2?(ember?110:87):ember?70:0;
         if(nearby&&(!reach||dist(other.pos,m.pos)>reach))continue;
         other.hp=Math.max(0,other.hp-(nearby&&b.type!==2?Math.ceil(b.damage*.4):b.damage));
         if(b.trait===1&&other===m)other.root=other.k===3?.06:.17;
         if(b.trait===4)other.slow=Math.max(other.slow,b.type===1?3:.95);
         other.hit=.095;
         if(b.type===1)other.slow=Math.max(other.slow,b.job===3?2.6:1.72);
         if(!other.hp){s.kills++;s.gold+=(b.trait===0?1:0)+[5,5,9,25][other.k];notify('kill',other)}
       }
       return false;
     });
     s.mobs=s.mobs.filter(m=>m.hp>0);
     if(!s.mobs.length&&!s.pending.length){
       if(s.wave%3===0&&s.towers.some(t=>t&&element(t.id)===6))s.lives=Math.min(10,s.lives+1);
       s.won=s.wave;s.gold+=30;s.bolts=[];s.mode=!endless&&s.wave===10?'end':'ready';
     }
   }
   return {s,build,manage,launch,step};
 }
 function landscape(){
   let seed=41;
   const rnd=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
   const pathLine=path.map(a=>a.join(',')).join(' ');
   let flora='';
   for(let i=0;i<500;i++){
     const x=Math.floor(rnd()*960),y=Math.floor(rnd()*480),edge=Math.min(x,y,960-x,480-y);
     if(x>560&&x<644||pads.some(a=>dist([x,y],a)<61))continue;
     flora+=`<use href="#grass41" x="${x}" y="${y}" opacity="${rnd()*.66+.24}"/>`;
     if(edge<37||x>25&&x<197&&y>334||x>360&&x<517&&y<32||x>684&&x<800&&y<91||x>850&&y>367){
       const z=(rnd()*.65+.72).toFixed(2);
       flora+=`<use href="#tree41" transform="translate(${x} ${y}) scale(${z})"/>`;
     }
   }
   return `<svg class="land41" viewBox="0 0 960 480" aria-hidden="true">
   <defs>
   <linearGradient id="field41" x2=".6" y2="1"><stop stop-color="#215964"/><stop offset=".45" stop-color="#409365"/><stop offset="1" stop-color="#24544f"/></linearGradient>
   <pattern id="water41" width="72" height="50" patternUnits="userSpaceOnUse"><rect width="72" height="50" fill="#247fa3"/><path d="M0 8h21l6 -3h12m1 22h21l4 3h8m-59 11h21" stroke="#61c4cb" fill="none" stroke-width="3"/></pattern>
   <g id="grass41"><path fill="#a6cf70" d="M0 0l-7 -8 8 5 4 -9 0 9 7 -3 -5 6Z"/></g>
   <g id="tree41"><ellipse rx="27" ry="10" fill="#102844" opacity=".4"/><path d="M-4 0v-18h8V0Z" fill="#683828"/>
   <path fill="#153747" d="M-25 -7l12 -21 -7 2 12 -17 -5 1 13 -25 15 27 -5 -2 12 18 -6 -1 10 18 -22 5Z"/>
   <path fill="#19615a" d="M-22 -13l14 -20 -9 2 11 -15 -4 1 10 -17 15 29 -6 -2 11 20 -20 7Z"/>
   <path fill="#4fb575" d="M-14 -29l14 -34 7 14 -9 -2 -4 10 8 -1Zm12 6 -16 9 12 -14Z"/><path stroke="#9ed87c" stroke-width="3" d="M-7 -45l7 -17"/></g>
   <g id="lamp41"><path d="M0 0v-35" stroke="#573746" stroke-width="7"/><circle cy="-33" r="25" fill="#ffd95a" opacity=".18"/><rect x="-8" y="-43" width="16" height="19" rx="4" stroke="#c9772c" stroke-width="4" fill="#ffe989"/><path fill="#783746" d="M-15 -42h30L0 -55Z"/></g>
   </defs>
   <path fill="url(#field41)" d="M0 0H960V480H0Z"/>
   ${flora}
   <path d="M569 -14l24 82 -16 97 27 111 -13 112 -27 98h74l17 -87 7 -129 -20 -108 27 -98 -21 -78Z" fill="url(#water41)" stroke="#1a4a59" stroke-width="9"/>
   ${['#2c4444','#907451','#e0af70','#f2cf86'].map((stroke,i)=>`<polyline points="${pathLine}" fill="none" stroke="${stroke}" stroke-width="${[68,61,52,37][i]}" stroke-linejoin="round"/>`).join('')}
   <polyline points="${pathLine}" fill="none" stroke="#b27843" opacity=".34" stroke-width="6" stroke-dasharray="8 24" stroke-linecap="round"/>
   ${Array.from({length:8},(_,i)=>`<rect x="${566+i*13}" y="350" width="13" height="70" fill="${i%2?'#bb774e':'#d58c56'}" stroke="#78464a" stroke-width="3"/>`).join('')}
   <path d="M560 351h115m-115 68h115" stroke="#663242" stroke-width="9"/>
   <use href="#lamp41" x="565" y="351"/><use href="#lamp41" x="671" y="351"/><use href="#lamp41" x="121" y="88"/><use href="#lamp41" x="453" y="99"/>
   <g transform="translate(931 278)" stroke="#362051" stroke-width="5"><path d="M-29 24v-72h58v72Z" fill="#c9b4cf"/><path d="M-40 -45 0 -100 40 -45Z" fill="#ae67cd"/><path d="M-15 26V1a15 15 0 1 1 30 0v25Z" fill="#602f64"/><path d="M0 -97v-35l30 11 -30 12" fill="#ffbb4a"/><path stroke="#ffee97" d="M-8 -28v14M8 -28v14"/></g>
   <g fill="#a75e46"><path d="M19 238l21 17 -21 17v-10H0v-14h19Z"/><path d="M404 200l13 11 13 -11v9l-13 12 -13 -12Z"/><path d="M699 275l-13 -11 -13 11v-9l13 -12 13 12Z"/></g></svg>`;
 }

 const xy=pos=>`left:${100*pos[0]/960}%;top:${100*pos[1]/480}%`;
 function tower(deck){
   const ui=modal('Lantern Keep · Tower defence','keep41'),{d,sel}=ui;
   const p=read();
   let endless=false,asking=false,game,s,id=p.wear,slot=1,kit=0,stored=false;
   const c=clock(ui,dt=>{
     game.step(dt);
     if(s.mode!=='attack'){
       c.stop();redraw();
       if(endless&&s.won>0){
         const user=read();
         if((user.endless43||0)<s.won){user.endless43=s.won;try{put(user)}catch{}}
       }
       if(s.mode==='end')finish();else{menu();stats()}
     }
   },redraw);
   function begin(){
     stored=false;slot=1;kit=0;
     game=fortress(p,notify,endless);s=game.s;
     d.innerHTML=`<header><h2>Lantern Keep</h2><div id="actions41"></div></header>
       <div class="strip41"><b id="wave41"></b><b id="lives41"></b><b id="gold41"></b><b id="hits41"></b></div>
       <div class="terrain41">${landscape()}<div class="range41"></div><div class="pads41"></div><div class="units41"></div><div class="fx41"></div></div>
       <div class="dock41"></div>${c.cover()}`;
     menu();stats();d.scrollTop=0;
   }
   function stats(){
     const t=s.towers[slot];
     const text=(q,v)=>{const e=sel(q);if(e&&e.textContent!==v)e.textContent=v};
     text('#wave41','Wave '+s.wave+(endless?' · ∞':' / 10'));
     text('#lives41','♥ '+s.lives+' / 10');
     text('#gold41','◆ '+s.gold+' gold');
     text('#hits41',s.kills+(s.kills===1?' KO':' KOs'));
     const b=sel('[data-go="build"]'),u=sel('[data-go="upgrade"]');
     if(b)b.disabled=s.gold<kits[kit].cost;
     if(u)u.disabled=!t||t.level===3||s.gold<upgradeCost(t);
   }
   function range(){
     const t=s.towers[slot],r=radius(t||{type:kit,id,level:1});
     sel('.range41').style.cssText=xy(pads[slot])+';width:'+r*200/960+'%;border-color:'+kits[t?t.type:kit].tone;
   }
   function menu(){
     sel('#actions41').innerHTML=s.mode==='ready'?closeBtn():c.tools();
     sel('.pads41').innerHTML=pads.map((pos,i)=>{
       const t=s.towers[i];
       const title=t?crew[t.id][0]+' · '+kits[t.type].name+' level '+t.level:'Build site '+(i+1);
       return btn('pad-'+i,t?companion(t.id)+`<small>${['➶','❄','✹'][t.type]} ${t.level}</small>`:'+','padBtn41'+(t?' built41':''),
         `aria-label="${title}" style="${xy(pos)};--kit:${t?kits[t.type].tone:'#ffe7a3'}" aria-pressed="${slot===i}"`);
     }).join('');
     const t=s.towers[slot],n=s.wave+1;
     range();
     const build=`<label>Defender<select id="defender41">${p.owned.filter(k=>crew[k]).map(k=>`<option value="${k}" ${id===k?'selected':''}>${crew[k][0]}${copies41(p,k)>1?' ×'+num(copies41(p,k)):''}</option>`).join('')}</select><small>${towerGifts[role(id)]}<br>${gifts43[element(id)]}</small></label>
       <div class="kits41">${kits.map((k,i)=>btn('kit-'+i,`<b>${k.name} · ${k.cost}</b><small>${k.text}</small>`,'',`style="--kit:${k.tone}" aria-pressed="${i===kit}"`)).join('')}</div>
       ${btn('build',companion(id)+'Build · '+kits[kit].cost,'gold41')}`;
     const edit=t?`<div><b>${crew[t.id][0]} · ${kits[t.type].name} Lv. ${t.level}</b><small>${towerGifts[role(t.id)]}<br>${gifts43[element(t.id)]}</small></div>
       ${btn('aim','Target · '+(t.strong?'Strongest':'First'))}${btn('sell','Sell +'+Math.floor(t.cost*.7))}${btn('upgrade',t.level===3?'Max level':'Upgrade · '+upgradeCost(t),'gold41')}`:'';
     const hint=s.mode==='attack'?'Build and upgrade during a wave. Gold stays in this run.':!s.wave?'Select a + and build a tower. Stop enemies before the gate.':n%5===0?'Boss wave ahead. A drake costs 5 lives if it gets through.':'Wave cleared! +30 gold. Tap a tower to upgrade it or change its target.';
     sel('.dock41').innerHTML=`<div class="tools41">${t?edit:build}</div>
       <div class="guide41"><span>${hint}</span>${s.mode==='ready'?btn('launch','Answer for wave '+n,'start41',s.towers.some(Boolean)?'':'disabled'):''}</div>`;
     stats();
   }
   function notify(kind,x){
     if(reduced())return;
     if(kind==='shoot'){
       const b=sel('[data-go="pad-'+x.slot+'"] .portrait30');
       b?.animate([{scale:1},{scale:1.16},{scale:1}],210);return;
     }
     if(kind==='leak'){
       sel('#lives41').animate([{backgroundColor:'#ea425d'},{backgroundColor:'transparent'}],400);return;
     }
     const node=document.createElement('span');
     const kill=kind==='kill',tone=kill?'#ffde6a':kits[x.type].tone;
     node.className=kill?'goldPop41':'pulse41';node.style.cssText=xy(x.pos)+';color:'+tone+';width:'+(kill?5:x.type===2?18:6)+'%';
     if(kill)node.textContent='+'+[5,5,9,25][x.k];
     sel('.fx41').append(node);
     node.animate(kill?[{transform:'translateY(0)'},{transform:'translateY(-36px)',opacity:0}]:[{scale:.12},{scale:1,opacity:0}],kill?630:270).onfinish=()=>node.remove();
   }
   function redraw(){
     stats();
     const layer=sel('.units41');
     const dead=new Set(layer.children);
     const place=(x,html,cls)=>{
       let el=x.node;
       if(!el){
         el=x.node=document.createElement('div');el.className=cls;el.innerHTML=html;layer.append(el);
       }
       dead.delete(el);
       el.style.left=(x.pos[0]/9.6)+'%';el.style.top=(x.pos[1]/4.8)+'%';return el;
     };
     for(const m of s.mobs){
       const e=place(m,m.node?'':bar(m.hp,m.max)+monster(m.k),'mob41 mob'+m.k);
       e.firstChild.firstChild.style.width=(100*m.hp/m.max)+'%';
       e.style.filter=m.hit?'brightness(1.8)':m.slow?'drop-shadow(0 0 5px cyan) hue-rotate(73deg)':'';
     }
     for(const b of s.bolts)place(b,'','bolt41').style.color=kits[b.type].tone;
     dead.forEach(x=>x.remove());
   }
   function finish(){
     if(stored)return;stored=true;
     const user=read(),win=!endless&&s.won===10,coins=s.won*3+(win?35:0);
     user.coins+=coins;user.xp+=s.won*2;if(!endless)user.keep41=Math.max(user.keep41||0,s.won);
     logGame(user,{name:'Lantern Keep',title:s.won+(endless?' endless waves':' / 10 waves'),vale38:s.kills+' KOs',coins});
     let saved=true;try{put(user)}catch{saved=false}
     d.innerHTML=`<header><h2>Lantern Keep</h2>${closeBtn()}</header><div class="banner41">
       <small>${s.won} ${endless?'endless':'/ 10'} waves cleared · ${s.kills} KOs</small><h3>${win?'The gate stands!':'The gate fell'}</h3>
       <p>${saved?'+'+coins+' coins · +'+s.won*2+' XP · Best wave '+(endless?user.endless43||0:user.keep41):'Progress could not be saved.'}</p>${btn('again','Play again','gold41')} ${btn('exit','Back to games')}</div>`;
   }
   d.addEventListener('change',e=>{
     if(e.target.id==='defender41'&&p.owned.includes(+e.target.value)){id=+e.target.value;menu();sel('#defender41').focus({preventScroll:true})}
   });
   d.action=cmd=>{
     if(c.act(cmd))return;
     if(cmd==='again'){selectMode();return}
     if(cmd==='endless'||cmd==='standard'){endless=cmd==='endless';begin();return}
     const [a,n]=cmd.split('-');
     if(a==='pad')slot=+n;
     if(a==='kit')kit=+n;
     if(a==='build')game.build(slot,kit,id);
     if(['aim','upgrade','sell'].includes(a))game.manage(slot,a);
     if(a==='launch'&&!asking&&s.mode==='ready'&&s.towers.some(Boolean)){
       asking=true;
       return studio43.gate('Lantern Keep · Wave '+(s.wave+1),deck,bonus=>{
         asking=false;if(!d.open||s.mode!=='ready')return;
         if(bonus)s.gold+=15;
         game.launch();if(s.mode==='attack')c.start();menu()
       },()=>{asking=false});
     }
     menu();
   };
   function selectMode(){
     d.innerHTML=`<header><h2>Lantern Keep</h2>${closeBtn()}</header><div class="banner41"><small>Tower defence · Best endless wave ${num(read().endless43)}</small>
       <h3>Guard the lantern</h3><p>Build a tower, then solve a question to start each wave. First-try answers earn 15 extra gold. Each companion family has a special ability.</p>
       ${btn('standard','Classic · 10 waves','gold41')} ${btn('endless','Endless · ∞')}</div>`;
   }
   selectMode();
 }
 return {board,progress,rally,tower,role,skill,roster,lineup,card,burst,fighter,power};
})();

