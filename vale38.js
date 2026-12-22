// Starfall Vale · a local, fixed-step party adventure. No study questions or timed quiz input.
const vale38=(()=>{
 const {role,skill,lineup,roster,fighter,card,burst,power}=companions41;
 const heroes=[[9,6.8],[12,5.2],[10,7.2],[6,8.7]];
 const foes=[['Moss drop',70,13,4.9],['Duskwing',60,12,3.8],['Root giant',132,24,5.5],['Ember drake',220,32,4.5]];
 const routes=[
  ['Willow Bridge',[[0,0],[0,1]]],['Lantern Hill',[[1,1],[0,1,0]]],
  ['Rootwood',[[0,1,1],[2,0]]],['Mirror Lake',[[2,1],[1,1,1],[2,2]]],
  ['Ember Pass',[[2,0,1],[2,2],[3,1]]],['Starfall Keep',[[2,1,2],[3,1],[3,2,3]]]
 ];
 const upgrades=[['Forge','+14% damage'],['Lodge','+20 max HP'],['Clocktower','6% faster skills']];
 const key='arcade26:profile', actor=i=>`<i aria-hidden="true" class="v38-actor hero${i}"></i>`;
 const read=()=>initPlayer(portable.read(key,{}));
 const progress=p=>{
   const v={gems:0,wins:0,stars:[0,0,0,0,0,0],levels:[0,0,0],...p.vale38};
   // V38's 0..3 were class IDs, never journal characters.
   return {...v,party:lineup(p,v.crew41),team:p};
 };
 function saveVale(p,v){
   const {team,party:slots,...keep}=v;
   p.vale38={...keep,crew41:slots.slice()};
   portable.write(key,p);arcade.syncCorner(p);
 }
 // Timing, outcomes and rewards are independent of the renderer.
 function battle(v,stage,party,notify){
   const base=122+20*v.levels[1],mult=1+.14*v.levels[0],speed=1-.06*v.levels[2];
   const squad=party.map((id,i)=>({id,k:role(id),i,cd:0,auto:.45+i*.32,delay:heroes[role(id)][1]*speed,boost:power(v.team,id)}));
   const state={squad,stage,hp:base,max:base,seconds:0,wave:-1,enemies:[],target:0,waiting:0,guard:0,block:0,parries:0,hits:0,over:'',stars:0,charge:0};
   const live=()=>state.enemies.filter(m=>m.hp>0);
   function spawn(){
     state.wave++;state.target=0;
     state.enemies=routes[stage][1][state.wave].map((k,i)=>{
       const max=Math.round(foes[k][1]*(1.46+stage*.14));
       return {i,k,max,hp:max,stun:0,cd:2.65+.91*i,period:foes[k][3]-.1*stage}
     });
     notify('wave',state);
   }
   function end(result){
     state.over=result;
     state.stars=result==='win'?1+Number(state.hp>=base*.4)+Number(state.hp>=base*.77):0;
     notify('end',state);
   }
   function hit(enemy,amount,source,style){
     if(!enemy?.hp)return;
     const dmg=Math.round(amount*mult*(squad[source]?.boost||1));
     enemy.hp=Math.max(0,enemy.hp-dmg);
     notify('strike',{enemy,dmg,source,style});
     if(!enemy.hp&&state.target===enemy.i)state.target=live()[0]?.i??0;
   }
   function use(index){
     if(state.over||state.waiting||!live().length)return;
     if(index===3){
       if(state.guard>0)return;
       state.guard=1.85;state.block=.76;
       notify('guard',{});return;
     }
     if(index===4){
       if(state.charge<100)return;
       state.charge=0;for(const m of live())hit(m,77,-1,'nova');
       notify('message','Companion burst!');return;
     }
     const u=squad[index];
     if(!u||u.cd>0)return;
     const m=state.enemies[state.target];
     u.cd=u.delay;
     if(u.k===0){for(const x of live()){x.stun=2;hit(x,21,u.i,'bash')}}
     if(u.k===1)for(let i=0;i<3;i++)hit(state.enemies[state.target],33,u.i,'volley'+i);
     if(u.k===2)for(const x of live())hit(x,57,u.i,'magic');
     if(u.k===3){
       const heal=Math.min(base-state.hp,Math.round(base*.26));state.hp+=heal;
       notify('heal',{source:u.i,heal});
     }
     notify('message',crew[u.id][0]+' · '+skill(u.id));
   }
   function step(dt){
     if(state.over)return;
     state.seconds+=dt;
     state.guard=Math.max(0,state.guard-dt);
     state.block=Math.max(0,state.block-dt);
     for(const u of squad)u.cd=Math.max(0,u.cd-dt);
     if(state.waiting){
       state.waiting=Math.max(0,state.waiting-dt);
       if(!state.waiting)spawn();
       return;
     }
     for(const u of squad){
       u.auto-=dt;
       if(u.auto<=0){
         hit(state.enemies[state.target],heroes[u.k][0],u.i,['sword','arrow','magic','leaf'][u.k]);
         u.auto=1.48;state.charge=Math.min(100,state.charge+2);
       }
     }
     if(!live().length){
       if(state.wave+1===routes[stage][1].length)return end('win');
       state.waiting=1.25;notify('message','Wave cleared!');return;
     }
     for(const m of live()){
       if(m.stun>0){m.stun=Math.max(0,m.stun-dt);continue}
       m.cd-=dt;
       if(m.cd>0)continue;
       m.cd=m.period;
       if(state.block>0){
         state.parries++;state.charge=Math.min(100,state.charge+34);
         hit(m,24,-1,'counter');notify('parry',m);
       }else{
         const dmg=Math.round(foes[m.k][2]*(1+stage*.125));
         state.hp=Math.max(0,state.hp-dmg);state.hits++;
         notify('hurt',{m,dmg});
         if(state.hp===0)return end('loss');
       }
     }
   }
   spawn();
   return {state,use,step,target(i){if(state.enemies[i]?.hp>0)state.target=i}};
 }
 function finish(p,s){
   const v=progress(p),old=v.stars[s.stage],pass=s.over==='win',first=pass&&!old;
   const bonus=pass?Math.max(0,s.stars-old):0;
   const coins=pass?(first?30+5*s.stage:6)+bonus*5:0;
   const gems=pass?(first?5:2)+bonus:0;
   if(pass){
     v.stars[s.stage]=Math.max(old,s.stars);v.gems+=gems;v.wins++;
     p.coins+=coins;p.xp+=first?35:8;
   }
   logGame(p,{name:'Starfall Vale',title:routes[s.stage][0],vale38:pass?s.stars+' / 3 stars':'Defeat',coins});
   const {team,party:slots,...keep}=v;
   p.vale38={...keep,crew41:slots.slice()};
   return {coins,gems,v};
 }
 let box,run,stage,party,screen,auto=false,rate=1,paused=false,frame=0,last=0,lag=0,settled=false;
 const $=s=>box.querySelector(s),all=s=>box.querySelectorAll(s);
 const btn=(act,title,css='',extra='')=>`<button type="button" data-vale="${act}" class="${css}" ${extra}>${title}</button>`;
 const stars=count=>`<span class="starsV" aria-label="${count} of 3 stars">${'★'.repeat(count)}<i>${'★'.repeat(3-count)}</i></span>`;
 const stop=()=>{cancelAnimationFrame(frame);frame=0;last=lag=0};
 const low=()=>document.documentElement.dataset.motion==='off'||matchMedia('(prefers-reduced-motion:reduce)').matches;
 let deck43,permitted43=0;
 function open(deck){
   deck43=deck;
   if(box?.open)return;
   const v=progress(read());
   rate=1;auto=!!v.auto41;stage=v.stars.indexOf(0);if(stage<0)stage=5;party=v.party.slice();
   box=document.createElement('dialog');box.id='vale38';box.setAttribute('aria-label','Starfall Vale');
   document.body.append(box);
   box.addEventListener('click',e=>{const b=e.target.closest('[data-vale]');if(b&&!b.disabled)act(b.dataset.vale)});
   box.addEventListener('keydown',e=>{
     e.stopPropagation();
     if(screen!=='fight'||e.altKey||e.metaKey||e.ctrlKey)return;
     if(e.key.toLowerCase()==='p'){e.preventDefault();if(!e.repeat)pause(!paused);return}
     if(paused)return;
     const n=['1','2','3',' ','4'].indexOf(e.key);
     if(n>=0){e.preventDefault();if(!e.repeat)run.use(n)}
   });
   box.addEventListener('cancel',e=>{e.preventDefault();if(screen==='fight')pause(!paused);else close()});
   window.addEventListener('popstate',close);
   document.addEventListener('visibilitychange',hide);
   camp();box.showModal();
 }
 function hide(){if(document.hidden&&screen==='fight')pause(true)}
 function close(){
   stop();screen='';run=null;
   document.removeEventListener('visibilitychange',hide);window.removeEventListener('popstate',close);
   box.close();box.remove();box=null;
 }
 function camp(){
   stop();box.classList.remove("frozenV");screen='camp';paused=false;run=null;
   const p=read(),v=progress(p),name=routes[stage][0];
   box.innerHTML=`<div class="topV"><h2>Starfall Vale</h2><div><b class="crystalV">◆ ${v.gems} crystals</b>${btn('close','×','closeV','aria-label="Back to games"')}</div></div>
   <div class="campV"><div class="coverV"><small>Stage ${stage+1} of 6 &nbsp; · &nbsp; ${routes[stage][1].length} waves</small><h3>${name}</h3>
   <p>${['Hold the bridge against the first forest spirits.','Intercept the bats before they reach the lanterns.','Break the root giant’s guard in the ancient forest.','Survive three waves at the lake.','Turn the drake’s flames back on it.','Defeat the two drakes and reclaim the keep.'][stage]}</p>
   ${btn('fight',icon('play',16,true)+'Start battle','goldV',party.length!==3?'disabled':'')}</div>
   <div class="partyV">${party.map(k=>fighter(k)).join('')}</div></div>
   <div class="mapV">${routes.map(([title],i)=>btn('map-'+i,`<b>${i+1}. ${title}</b>${i&&!v.stars[i-1]?'<small>Locked</small>':stars(v.stars[i])}`,'',`aria-pressed="${i===stage}" ${i&&!v.stars[i-1]?'disabled':''}`)).join('')}</div>
   <div class="baseV"><div><h3>Choose your party <small>${party.length}/3</small></h3><p>Answer before every wave. First-try wins add 25% burst charge. Pick three companions. Tap a selected one to swap it. Loaned allies are free for battles.</p>
   <div class="heroesV">${roster(p).map(id=>btn('pick-'+id,card(p,id),'',`aria-pressed="${party.includes(id)}"`)).join('')}</div></div>
   <div><h3>Village</h3><p>Win battles to earn crystals for upgrades.</p>
   ${upgrades.map(([title,effect],i)=>{const lvl=v.levels[i],cost=4+lvl*2;return btn('level-'+i,`<span><b>${title} · Lv. ${lvl}</b><small>${effect}</small></span><em>${lvl===4?'Max':'◆ '+cost+' +'}</em>`,'buildingV',lvl===4||cost>v.gems?'disabled':'')}).join('')}</div></div>
   <div class="tipsV">${companion(p.wear)}<p id="tellV" role="status">${esc(crew[p.wear][0])} powers your burst. Guard just before the red bars fill to charge it.</p></div>`;
   box.scrollTop=0;
 }
 function updateParty(){
   const p=read(),v=progress(p);v.party=party.slice();saveVale(p,v);
 }
 function act(cmd){
   const [verb,val]=cmd.split('-'),i=+val;
   try{
     if(verb==='close'){close();return}
     if(verb==='camp'){if(party.length!==3)party=progress(read()).party.slice();camp();return}
     if(verb==='pause'){pause(!paused);return}
     if(screen==='fight'&&!paused&&verb==='auto'){
       auto=!auto;$('.auto41').setAttribute('aria-pressed',String(auto));$('.auto41').textContent=auto?'Auto on':'Auto off';
       const p=read(),v=progress(p);v.auto41=auto;saveVale(p,v);return;
     }
     if(screen==='fight'&&!paused&&verb==='speed'){rate=3-rate;$('.speed41').textContent=rate+'×';return}
     if(verb==='next'){stage++;camp();return}
     if(verb==='fight'){
       updateParty();const dialog=box;
       studio43.gate(routes[stage][0]+' · Wave 1',deck43,bonus=>{
          if(!dialog.open||dialog!==box)return;
          permitted43=0;fight();if(bonus)run.state.charge+=25;
       });return
     }
     if(screen==='fight'){if(paused)return;if(verb==='hit')run.use(i);if(verb==='target')run.target(i);return}
     if(verb==='map'){stage=i;camp()}
     if(verb==='pick'){
       if(party.includes(i))party=party.filter(x=>x!==i);
       else if(party.length<3)party.push(i);
       else {$('#tellV').textContent='First tap a selected hero to free a slot.';return}
       if(party.length===3)updateParty();
       const pos=box.scrollTop,inner=$('.heroesV').scrollTop;
       camp();box.scrollTop=pos;$('.heroesV').scrollTop=inner;
       if(party.length<3)$('#tellV').textContent='Choose '+(3-party.length)+' more to complete your party.';
     }
     if(verb==='level'){
       const p=read(),v=progress(p),cost=4+v.levels[i]*2;
       if(v.gems>=cost&&v.levels[i]<4){v.gems-=cost;v.levels[i]++;saveVale(p,v);camp();$('#tellV').textContent=upgrades[i][0]+' upgraded.'}
     }
   }catch{const out=$('#tellV');if(out)out.textContent='Could not save. Check device storage and reload.'}
 }
 function fight(){
   stop();screen='fight';settled=paused=false;
   const p=read(),v=progress(p);
   box.innerHTML=`<div class="topV"><h2>${routes[stage][0]}</h2><div><b id="waveV"></b>${btn('auto',auto?'Auto on':'Auto off','auto41',`aria-pressed="${auto}"`)}${btn('speed',rate+'×','speed41','aria-label="Toggle battle speed"')}${btn('pause',icon('pause',17)+'Pause','pauseV')}</div></div>
   <div class="sceneV"><div class="hudV"><div><span>Party HP</span> <b id="hpV"></b></div><div class="lifeV"><i></i></div></div>
   <div class="partyV">${party.map((k,i)=>`<div id="allyV${i}">${fighter(k)}</div>`).join('')}</div>
   <div id="enemiesV"></div><div class="v-msg" role="status"></div><div class="effectsV"></div></div>
   <div class="barV">${party.map((k,i)=>btn('hit-'+i,companion(k)+`<span><b>${skill(k)}</b><small>Ready</small></span><kbd>${i+1}</kbd><em></em>`,'skillV')).join('')}
   ${btn('hit-3',icon('focus',30)+`<span><b>Guard</b><small>Ready</small></span><kbd>Space</kbd><em></em>`,'skillV blockV')}
   ${btn('hit-4',companion(p.wear)+`<span><b>Burst</b><small>0%</small></span><kbd>4</kbd><em></em>`,'skillV burstV')}</div>
   <p class="hintV">Tap a foe to target it. Auto casts skills for you. Guard just before a red bar fills to reflect attacks. Use 1–3 for skills, Space to guard and 4 for burst.</p>
   <div class="coverPauseV" hidden><div><h3>Paused</h3>${btn('pause','Resume','goldV')}${btn('camp','Leave battle')}</div></div>`;
   run=battle(v,stage,party,event);paint();box.scrollTop=0;$('.pauseV').focus({preventScroll:true});frame=requestAnimationFrame(tick);
 }
 function pause(value){
   if(screen!=='fight')return;
   paused=value;box.classList.toggle('frozenV',paused);$('.coverPauseV').hidden=!paused;
   if(paused){stop();$('.coverPauseV button').focus({preventScroll:true})}
   else{$('.pauseV').focus({preventScroll:true});frame=requestAnimationFrame(tick)}
 }
 function tick(time){
   if(paused||screen!=='fight')return;
   lag+=rate*Math.min(.28,(time-(last||time))/1000);last=time;
   while(lag>=1/60&&!run.state.over&&run.state.wave===permitted43){if(auto){
     const s=run.state;
     for(const u of s.squad)if(u.k!==3||s.hp<s.max*.76)run.use(u.i);
     if(s.charge>=100)run.use(4);
   }run.step(1/60);lag-=1/60}
   if(run.state.over){result(run.state);return}
   if(run.state.wave>permitted43){
     const current=run;paint();pause(true);
     studio43.gate(routes[stage][0]+' · Wave '+(run.state.wave+1),deck43,bonus=>{
       if(!box?.open||run!==current)return;
       permitted43=run.state.wave;
       if(bonus)run.state.charge=Math.min(100,run.state.charge+25);
       pause(false);
     },()=>{if(box?.open&&current===run)camp()});return;
   }
   paint();frame=requestAnimationFrame(tick);
 }
 const set=(node,v)=>{if(node.textContent!==v)node.textContent=v};
 function paint(){
   const s=run.state;
   set($('#hpV'),s.hp+' / '+s.max);$('.lifeV i').style.width=100*s.hp/s.max+'%';
   $('.partyV').classList.toggle('shieldV',s.block>0);
   s.enemies.forEach(m=>{
     const t=$('#foeV'+m.i),soon=m.cd<.75&&m.stun<=0;
     t.classList.toggle('outV',!m.hp);t.disabled=!m.hp;
     t.classList.toggle('warningV',soon);t.classList.toggle('aimV',s.target===m.i);
     t.querySelector('.foehpV i').style.width=100*m.hp/m.max+'%';
     t.querySelector('.attackV i').style.width=100*(1-m.cd/m.period)+'%';
     set(t.querySelector('small'),m.stun>0?'Stunned':soon?'Guard!':foes[m.k][0]);
   });
   all('.skillV').forEach((el,i)=>{
     const cd=i===4?100-s.charge:i===3?s.guard:s.squad[i].cd;
     const max=i===4?100:i===3?1.85:s.squad[i].delay;
     set(el.querySelector('small'),i===4&&cd>0?s.charge+'%':i===3&&s.block>0?'Blocking':cd>0?cd.toFixed(1)+'s':'Ready');
     el.classList.toggle('coolV',cd>0);el.disabled=cd>0||!!s.waiting;
     el.querySelector('em').style.transform='scaleX('+(1-cd/max)+')';
   })
 }
 const animate=(el,frames,duration)=>{if(!low()&&el?.animate)el.animate(frames,{duration,easing:'ease-out'})};
 function effect(x,y,txt,color,dx=0,dy=-52){
   const e=document.createElement('b');
   e.style.cssText='left:'+x+'px;top:'+y+'px;color:'+color;e.textContent=txt;$('.effectsV').append(e);
   animate(e,[{transform:'translate(-50%,0)',opacity:1},{transform:'translate(calc(-50% + '+dx+'px),'+dy+'px)',opacity:0}],690);
   setTimeout(()=>e.remove(),695);
 }
 function event(kind,data){
   if(kind==='end')return;
   if(kind==='wave'){
     $('#waveV').textContent='Wave '+(data.wave+1)+' / '+routes[stage][1].length;
     $('#enemiesV').innerHTML=data.enemies.map(m=>btn('target-'+m.i,`<small>${foes[m.k][0]}</small><div class="foehpV"><i></i></div><div class="attackV"><i></i></div>${actor(m.k+4)}`,'foeV',`id="foeV${m.i}" aria-label="Target ${foes[m.k][0]} ${m.i+1}"`)).join('');
     animate($('#enemiesV'),[{transform:'translateX(30%)',opacity:0},{transform:'none',opacity:1}],340);return;
   }
   if(kind==='guard')return;
   if(kind==='message'||kind==='parry'){
     const e=$('.v-msg');e.textContent=kind==='parry'?'Perfect guard!':data;
     e.classList.remove('popV');void e.offsetWidth;e.classList.add('popV');return;
   }
   const target=kind==='strike'?$('#foeV'+data.enemy.i):$('.partyV');
   const source=kind==='hurt'?$('#foeV'+data.m.i):data.source<0?$('.partyV'):$('#allyV'+data.source);
   const boxRect=$('.sceneV').getBoundingClientRect(),r=target.getBoundingClientRect(),from=source.getBoundingClientRect();
   const x=r.x+r.width/2-boxRect.x,y=r.y+r.height*.57-boxRect.y;
   const left=from.left+from.width/2-boxRect.left,top=from.top+from.height/2-boxRect.top;
   const tone=kind==='heal'?'#93ffab':kind==='hurt'?'#ff927b':({arrow:'#ffdc71',magic:'#dcabff',nova:'#fff593',leaf:'#80fff4'})[data.style]||'#fff';
   const dir=kind==='hurt'?-1:1;
   animate(source,[{translate:'0'},{translate:dir*20+'px -7px',offset:.45},{translate:'0'}],290);
   const volley=data.style?.startsWith('volley'),delay=volley?Number(data.style.at(-1))*95:0;
   const spell=kind==='heal'?'heal':kind==='hurt'?'hurt':volley?'volley':data.style;
   burst($('.effectsV'),party[data.source]??read().wear,spell,left,top,x,y,delay);
   const current=box;
   setTimeout(()=>{
     if(box!==current||screen!=='fight'||!target.isConnected)return;
     animate(target,[{filter:'brightness(2.6)',translate:dir*9+'px'},{filter:'none',translate:'0'}],260);
     effect(x+delay*.21,y-24-delay*.25,kind==='heal'?'+'+data.heal:'−'+data.dmg,tone);
     if(!low())for(let i=0;i<5;i++){const a=i*Math.PI*2/5;effect(x,y,'✦',tone,37*Math.sin(a),34*Math.cos(a))}
   },210+delay);
 }
 function result(s){
   if(settled)return;settled=true;screen='end';stop();
   const p=read(),{coins,gems,v}=finish(p,s);let err='';
   try{saveVale(p,v)}catch{err='Storage unavailable. Rewards could not be saved.'}
   const won=s.over==='win';
   box.innerHTML=`<div class="resultV"><div><small>${routes[stage][0]} · ${Math.floor(s.seconds)}s</small>
     <h2>${won?(stage===5?'The Vale is safe!':'Victory!'):'Try again'}</h2>${stars(s.stars)}
     <p>${s.parries} perfect guards · ${s.hp} HP left</p>
     <p>${err||(won?'+'+coins+' coins &nbsp; · &nbsp; +'+gems+' crystals':'Guard as the red bar fills. Bring a Bloom companion to heal your party.')}</p>
     <div>${won&&stage<5?btn('next','Next stage','goldV'):btn('fight','Retry battle','goldV')}${btn('camp','Village')}${btn('close','Back to games')}</div></div></div>`;
   box.scrollTop=0;box.querySelector('button').focus({preventScroll:true});
 }
 return {open};
})();
