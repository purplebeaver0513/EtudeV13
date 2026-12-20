// Local runs stay on the current device. Multiplayer opens a separate, public service.
const arcade=(()=>{
  const heroes=[
    ['Knight','Five hearts. Start each fight with a shield against one hit.',5],
    ['Mage','Four hearts. Every second consecutive hit deals double damage.',4],
    ['Ranger','Four hearts. Earn double gold and start with a charged arrow.',4]
  ];
  const foes=[
    ['Mossling','Willow Falls',3,0,'A trail of stolen stars leads to a slime guarding the river crossing.'],
    ['Gatekeeper','Crystal Pass',4,2,'The stone guardian holds the key to the last tower.'],
    ['Cinderwing','The Observatory',5,3,'The dragon has the crown. Break its spell and bring back the sunrise.']
  ];
  const names={quest:'Crown of Dawn',arena:'Sky Arena',vault:'Rune Vault',echo:'Echo Library',retry:'Second chance'};
  const art={quest:0,arena:1,vault:2,echo:3,retry:0};
  const decks=()=>[studyCatalog.byID.get('everything'),...[...studyCatalog.categories,everyday.view].sort((a,b)=>a.name.localeCompare(b.name))];
  const num=n=>n.toLocaleString('en-CA');
  const btn=(cmd,html,cls='',disabled=false,attr='')=>button('arc:'+cmd,html,'ar-btn '+cls,(disabled?'disabled ':'')+attr);
  const scene=i=>`<span class="ar-scene ar-bg${i}" aria-hidden="true"></span>`;
  const person=i=>`<span class="ar-sprite ar-p${i}" aria-hidden="true"></span>`;
  const bar=(v,max,c='')=>`<span class="ar-meter ${c}"><i style="width:${100*Math.min(1,v/max)}%"></i></span>`;
  const pill=(ic,label)=>`<span class="ar-pill">${icon(ic,16)} ${label}</span>`;
  const opts=(values,chosen)=>values.map(([k,v])=>`<option value="${esc(k)}"${k===chosen?' selected':''}>${esc(v)}</option>`).join('');
  const select=(id,label,values,selected)=>`<label class="ar-field">${label}<span><select id="ar-${id}">${opts(values,selected)}</select>${icon('down',16)}</span></label>`;
  const el=id=>document.getElementById('ar-'+id);
  const key='arcade26:';
  const day=()=>new Date(Date.now()).toDateString();
  let active=false, r, draft, alarm, level, player, index, lobbyDeck;
  const rank=()=>1+Math.floor(player.xp/100);
  function rollDay(){
    if(player.date!==day()){player.date=day();player.clear=[];}
  }
  function enter(){
    if(active)return paint();
    active=true;
    index=new Map(deck.map(q=>[q.id,q]));
    lobbyDeck=deck.filter(q=>q.answer&&q.prompt&&q.options?.length>=2&&q.options.includes(q.answer));
    level=studyLevels.level(section);
    player=load(key+'profile',{xp:0,crowns:0,vaults:0,best:0,records:[]});
    rollDay();
    draft=null;r=null;
    document.title='Games · '+(section==='everything'?'General Studies':pageTitle())+' · Étude';
    paint();
  }
  function exit(){clearInterval(alarm);active=false;r=null;draft=null;index=lobbyDeck=null;}
  const scope=()=>[section,topic,direction,bioPart].join('|');
  const checkpoint=()=>key+'quest:'+scope();
  function saved(){
    const run=load(checkpoint(),null);
    return run?.kind==='quest'&&run.history.every(row=>index.has(row.id))&&(!run.q||index.has(run.q.id))?run:null;
  }
  function storeRun(){
    if(r.kind!=='quest'||r.phase==='end')return;
    save(checkpoint(),r);
  }
  function top(){
    const back=r||draft?btn('home',icon('grid',16)+'Games','ar-plain'):button('section:studies',icon('grid',16)+'General Studies','ar-plain');
    const here=r?names[r.kind]:draft?names[draft.kind]:'Games';
    return `<div class="ar-top"><div>${back}<span class="ar-slash">/</span><h1>${here}</h1></div>
      <div class="ar-scoreline"><span class="ar-level" title="${player.xp} XP in total">${icon('stars',17,true)} Level ${rank()} ${bar(player.xp%100,100)}<small>${player.xp%100}/100 XP</small></span>
      ${studio.daily()}<span class="ar-goal" title="Answer five different questions correctly today">${icon('check',17)} ${Math.min(player.clear.length,5)}/5 today</span></div></div>`;
  }
  function boon(){
    return rank()<2?'At level 2, a phoenix feather can save you once per quest.':
      rank()<3?'Phoenix feather unlocked. Survive one knockout per quest with 1 HP.':
      'Phoenix feather and coin purse unlocked. Survive one knockout and start with 2 extra gold.';
  }
  function settingRow(){
    const cat=studyCatalog.byID.get(section);
    const list=decks().map(x=>[x.id,x.id==='everything'?'Everything':x.name]);
    if(!list.some(([k])=>k===section))list.unshift([section,pageTitle()]);
    const topics=[['All topics','All topics'],...(cat?.topics||[]).map(t=>[t,t])];
    if(!topics.some(([k])=>k===topic))topics.push([topic,topicName()]);
    const skills=studyLevels.labels.map((s,i)=>[i,s]);
    return `<div class="ar-tools">${select('subject','Question bank',list,section)}
      ${select('topic','Topic',topics,topic)}${select('level','Starting difficulty',skills,level)}
      ${button('mode:cards',icon('cards',17)+'Study cards','ar-plain')}</div>`;
  }
  function highlight(k,sub,copy){
    return btn('setup-'+k,`<span class="ar-cover">${scene(art[k])}<small>${sub}</small></span><span class="ar-description"><strong>${names[k]}</strong><span>${copy}</span></span>`,'ar-game',!lobbyDeck.length);
  }
  function lobby(){
    const old=saved(),available=lobbyDeck.length;
    return settingRow()+`<div class="ar-feature">${scene(0)}<div class="ar-intro"><div class="ar-label">Solo RPG &nbsp; · &nbsp; 3 battles</div>
      <h2>Crown of Dawn</h2><p>Choose a hero, outwit three guardians and take back the crown. Spend your gold wisely.</p>
      <div class="ar-row">${old?btn('resume','Resume battle '+(old.stage+1),'ar-gold'):''}${btn('setup-quest',old?'New quest':'Play campaign',old?'ar-ghost':'ar-gold',!available)}</div></div>
      <div class="ar-cast">${person(1)}${person(0)}${person(2)}</div></div>
      ${!available?'<p>This deck has no multiple-choice questions. Pick another question bank to play.</p>':''}
      <div class="ar-cards">${highlight('arena','Live · 2–24 players','Host or join with a code. You can also race computer rivals or share a device.')}
      ${highlight('vault','Logic puzzle','Earn moves with answers. Light every tile in three changing puzzles.')}
      ${highlight('echo','Written recall','Answer without choices, explain why and check your reasoning.')}</div>
      <div class="ar-classics"><b>Classic games</b>${button('buzz',icon('timer',19)+'Buzzer round','ar-classic',available?'':'disabled')}
      ${button('match',icon('grid',18)+'Match pairs','ar-classic',new Set(deck.map(q=>q.answer)).size>1?'':'disabled')}
      <span>${num(available)} questions · ${player.crowns} crowns · ${player.vaults} vaults</span></div>`;
  }
  function opt(k,value,label,description='',illustration=''){
    return btn(k+'-'+value,illustration+`<span><b>${label}</b>${description?'<small>'+description+'</small>':''}</span>`,'ar-option',false,'aria-pressed="'+(draft[k]===value)+'"');
  }
  function online(){
    // Pass only built-in catalog identifiers, never private search text, notes, sets, names or progress.
    const isPublic=section==='everything'||section==='everyday'||studyCatalog.categories.some(c=>c.id===section);
    const id=isPublic?section:'everything';
    const publicTopic=studyCatalog.byID.get(id).topics.includes(topic)&&id!=='everything';
    // Share the same GitHub Pages path as this installation. Private and local
    // file copies still use the public landing page so guests can always join.
    const onPages=['https://purplebeaver0513.github.io','http://127.0.0.1:4173'].includes(location.origin);
    const link=onPages?new URL('./play.html',location.href):new URL('https://etude-sky-arena.frontk.chatgpt.site/');
    const host=new URL(link);
    host.searchParams.set('mode','host');
    host.searchParams.set('subject',id);
    if(publicTopic)host.searchParams.set('topic',topic);
    host.searchParams.set('level',String(level));host.searchParams.set('seconds',String(draft.clock));
    const title=publicTopic?topic:studyCatalog.byID.get(id).name;
    return `<section class="sky-live"><div class="ar-label">Online · 2–24 players</div>
      <h2>Play on separate devices</h2><p>Share a code and answer together. Your host setup starts with <b>${esc(title)}</b>.</p>
      <div class="ar-row"><a href="${esc(host.href)}" rel="noreferrer" class="sky-host">${icon('game',19)}Host a game</a>
      <a href="${esc(link.href)}" rel="noreferrer">${icon('person',18)}Join with code</a></div>
      <small>${onPages?'Play here and share a room link.':'Opens the public Sky Arena page.'} Online matches use the built-in General Studies questions.</small></section>`;
  }
  function setup(){
    const {kind,hero,count,clock}=draft;
    const party=kind==='arena'&&count>1;
    const available=lobbyDeck.length;
    let title,copy,ui='',go='Begin',extra='';
    if(kind==='quest'){
      title='Choose your hero';
      copy='Each correct answer lands a hit and earns gold. Miss and the guardian strikes. Make three hits in a row for bonus damage.';
      ui=`<div class="ar-heroes">${heroes.map(([h,s],i)=>opt('hero',i,h,s,person(i))).join('')}</div>`;
      extra='The challenge rises every two consecutive hits and eases after a miss. Quests save on this device. '+boon();
      go=saved()?'Replace saved quest':'Start quest';
    }
    if(kind==='arena'){
      title='On one device';
      copy='A correct answer is worth 100 points, plus up to 5 for speed. Misses earn nothing. The standings update after each turn.';
      ui=`<div class="ar-row">${[1,2,3,4].map(n=>opt('count',n,n===1?'Solo vs CPU':n+' players')).join('')}</div>`;
      if(party)ui+=`<div class="ar-names">${Array.from({length:count},(_,i)=>`<label>Player ${i+1}<input type="text" autocomplete="off" maxlength="16" placeholder="Player ${i+1}" id="ar-n${i}" value="${esc(draft.players[i]||'')}"></label>`).join('')}</div>`;
      extra=party?'Pass one device between turns. Five questions each, at the same starting level. Names stay in this round. Group games do not change your study record.':'Eight questions against three computer rivals. Your solo scores stay on this device.';
      if(!party&&player.records.length)ui+=records();
      if(available<(party?5*count:8))extra+=' Small decks repeat cards after exhausting the pool.';
      go=party?'Set up first turn':'Start race';
    }
    if(kind==='quest'||kind==='arena')ui+=`<h3>Time per question</h3><div class="ar-row">${(kind==='quest'?[0,20,40]:[15,25,45]).map(n=>opt('clock',n,n?n+' sec':'Untimed')).join('')}</div>`;
    if(kind==='vault'){
      title='Light every rune';
      copy='Tapping a rune flips it and its neighbours. Watch the pattern change in each chamber. Every puzzle has a solution.';
      ui=`<div class="ar-example">${grid(0,0,true)}</div>`;
      extra='Each right answer gives you two moves. Gold outlines show which tiles will flip. Ask for a hint if you get stuck.';go='Enter the vault';
    }
    if(kind==='echo'){
      title='Explain it from memory';
      copy='Write your answer and make a connection. Then compare it with the reference and rate your own explanation.';
      ui=`<div class="ar-row">${[3,5,10].map(n=>opt('length',n,n+' prompts')).join('')}</div>`;
      extra='Rate each answer yourself. There’s no timer. Your writing stays in this round. Missed prompts go to Review later.';go='Start writing';
    }
    return `<section class="ar-setup ar-paper"><div class="ar-side">${scene(art[kind])}<div>${pill('book',esc(scopeName()))}<h2>${names[kind]}</h2>${pill('stars',studyLevels.labels[level])}</div></div>
      <div class="ar-config">${kind==='arena'?online():''}<h2>${title}</h2><p>${copy}</p>${ui}<p>${extra}</p><div class="ar-row">${btn('start',go,'ar-main')}${btn('home','Cancel','ar-plain')}</div></div></section>`;
  }
  function scopeName(){return topic==='All topics'?(section==='everything'?'Everything':pageTitle()):topicName();}
  function records(){
    const best=rows=>rows.length?Math.max(...rows.map(a=>a.score)):'—';
    const rows=player.records.filter(x=>x.scope===scope()&&x.level===level&&x.time===draft.clock);
    return `<div class="ar-row">${pill('clock','Today’s best · '+best(rows.filter(x=>x.date===day())))}${pill('stars','Personal best · '+best(rows))}</div>`;
  }

  function begin(kind=draft.kind,misses=[]){
    const config=draft||{};
    r={kind,phase:'ask',history:[],streak:0,peak:0,gain:0,level,start:level,clock:config.clock||0,stage:0,
       hero:config.hero||0,coins:0,charge:false,shield:false,bet:false,used:[],limit:config.length||5,misses};
    if(kind==='quest'){
      r.hp=heroes[r.hero][2];r.charge=r.hero===2;r.feather=rank()>=2;r.coins=rank()>=3?2:0;
      battle();
    }else if(kind==='arena'){
      r.party=config.count>1;
      const labels=r.party?config.players.slice(0,config.count):['You','Kite','Rune','Ember'];
      r.team=labels.map((name,id)=>({name,id,points:0,right:0,turns:0,shift:0}));
      r.turn=0;r.limit=r.party?5*r.team.length:8;
      if(r.party)r.phase='pass';else ask();
    }else if(kind==='vault')chamber();
    else {if(kind==='retry')r.limit=misses.length;ask();}
    draft=null;
  }
  function battle(){
    r.shield=r.hero===0||r.shield;r.enemy=foes[r.stage][2];ask();
  }
  function draw(){
    if(r.kind==='retry')return index.get(r.misses[r.history.length]);
    if(r.used.length===lobbyDeck.length)r.used=[];
    // Sample from the closest available difficulty, avoiding recent items and mirrored clues.
    const used=new Set(r.used), repeats=new Set(r.history.slice(-6).map(x=>x.concept));
    const concept=q=>q.place||q.bio||q.entry?.key||q.id;
    let min=Infinity, pool=[];
    for(const q of lobbyDeck){
      if(used.has(q.id))continue;
      const dist=Math.abs((studyLevels.band(q)??r.level)-r.level);
      const priority=dist+(repeats.has(concept(q))?2.5:0)+(record(q).known ? 0.18 : 0);
      if(priority<min){pool=[];min=priority;}
      if(priority===min)pool.push(q);
    }
    const q=pool[Math.floor(Math.random()*pool.length)];
    r.used.push(q.id);return q;
  }
  function ask(){
    const q=draw();
    r.q=q.road?.block===2?roadPosts.draw(q):{...q,options:shuffle(q.place?window.etudeGeographyOptions(q,r.level):q.options)};
    r.phase='ask';r.bet=false;r.reply='';r.reason='';r.effect='';r.selected=null;r.reaction='';r.timedOut=false;
    r.endAt=r.clock?Date.now()+r.clock*1000:0;
    r.target=r.level;storeRun();
  }
  function standings(){
    return [...r.team].sort((a,b)=>b.points-a.points||a.id-b.id);
  }
  function places(){
    const list=standings();
    return r.team.map(p=>list.findIndex(x=>x.points===p.points)+1);
  }
  function race(ok,left){
    const prev=places();
    function add(p,right,bonus){
      p.turns++;
      if(!right)return 0;
      p.right++;p.points+=100+bonus;return 100+bonus;
    }
    const earned=add(r.team[r.turn],ok,Math.min(5,Math.ceil(5*left/(r.clock*1000))));
    if(!r.party)r.team.slice(1).forEach((p,i)=>add(p,Math.random()<[.7,.55,.81][i],1+Math.floor(Math.random()*5)));
    const now=places();
    r.team.forEach((p,i)=>p.shift=prev[i]-now[i]);
    r.effect=(ok?'+'+earned+' points':'No points this turn')+' · '+(r.party?r.team[r.turn].name+' is':'You’re')+' in '+ordinal(now[r.turn])+' place.';
  }
  function strike(ok){
    if(ok){
      const crit=(r.hero===1&&r.streak%2===0?1:0)+(r.streak%3===0?1:0);
      const dmg=1+crit+Number(r.charge)+Number(r.bet),coins=(r.hero===2?2:1)+(r.bet?2:0);
      r.enemy=Math.max(0,r.enemy-dmg);r.coins+=coins;r.charge=false;
      r.effect=(crit?'Critical hit! ':'')+dmg+' damage · +'+coins+' gold'+(!r.enemy?' · Guardian defeated':'');
    }else{
      const damage=r.bet?2:1;
      if(r.bet)r.coins-=2;
      if(r.shield){r.shield=false;r.effect='Shield broke the attack. No hearts lost.';}
      else{r.hp=Math.max(0,r.hp-damage);r.effect='Lost '+damage+(damage===1?' heart.':' hearts.');}
      if(r.bet)r.effect+=' −2 gold';
      if(!r.hp&&r.feather){r.feather=false;r.hp=1;r.effect+=' The phoenix feather revived you with 1 HP.';}
    }
  }
  function earn(q,ok){
    if(r.party)return;
    rememberGrade(q,ok);
    rollDay();
    if(ok&&!player.clear.includes(q.id)){
      player.clear.push(q.id);
      const before=rank();
      const gain=10+(player.clear.length===5?20:0);
      player.xp+=gain;r.gain+=gain;
      if(player.clear.length===5)r.effect+=(r.effect?' ':'')+'Daily goal reached! +20 bonus XP.';
      if(rank()>before)r.effect+=(r.effect?' ':'')+'Level '+rank()+' reached!'+(rank()===2?' You’ll start your next quest with a phoenix feather.':rank()===3?' You’ll start your next quest with 2 extra gold.':'');
    }
    player.best=Math.max(r.peak,player.best);save(key+'profile',player);
  }
  function grade(i){
    if(!r||!['ask','compare'].includes(r.phase))return;
    const q=r.q,self=r.kind==='echo',left=r.endAt-Date.now();
    if(self&&r.phase!=='compare')return;
    if(!self&&r.clock&&left<=0)i=-1;
    if(!self&&i!==-1&&q.options[i]===undefined)return;
    clearInterval(alarm);
    r.timedOut=i===-1;r.selected=i;
    const ok=self?i===1:i>=0&&q.options[i]===q.answer;
    r.ok=ok;r.streak=ok?r.streak+1:0;r.peak=Math.max(r.streak,r.peak);
    const row={id:q.id,ok,answer:q.answer,pick:self?r.reply:q.options[i],concept:q.place||q.bio||q.entry?.key||q.id,turn:r.turn};
    if(q.road)row.road=q.road;
    r.history.push(row);
    if(r.kind==='quest')strike(ok);
    if(r.kind==='arena')race(ok,left);
    if(r.kind==='vault'){r.energy+=ok?2:0;r.effect=ok?'+2 moves. Put them to work.':'Your board is unchanged. Try a fresh question.';}
    if(self)r.effect=ok?'Marked as explained.':'Saved for another attempt.';
    if(!r.party&&r.kind!=='retry'&&r.kind!=='arena'){
      if(!ok)r.level=Math.max(0,r.level-1);
      else if(r.streak%2===0)r.level=Math.min(6,r.level+1);
      if(r.level!==r.target)r.effect+=(r.effect&&!r.effect.endsWith('.')?'.':'')+' Next target · '+studyLevels.labels[r.level]+'.';
    }
    earn(q,ok);r.phase='feedback';storeRun();
    paint('feedback');StudyPrefs.play(ok?'right':'wrong',el('feedback'));
  }
  function next(){
    if(r.phase!=='feedback')return;
    if(r.kind==='quest'){
      if(!r.hp||(!r.enemy&&r.stage===2))return finish(!!r.hp);
      if(!r.enemy){r.phase='camp';storeRun();return;}
    }else if(r.kind==='vault'&&r.energy){r.phase='board';return;}
    else if(r.kind!=='vault'&&r.history.length===r.limit)return finish(true);
    if(r.party){r.turn=(r.turn+1)%r.team.length;r.phase='pass';return;}
    ask();
  }
  function spend(k){
    const price=[0,2,3,4][k];
    if(r.phase!=='camp'||!(price<=r.coins))return;
    if(k===1)r.hp=Math.min(heroes[r.hero][2],r.hp+2);
    if(k===2)r.charge=true;
    if(k===3)r.shield=true;
    r.coins-=price;r.stage++;battle();
  }
  function finish(won){
    if(r.phase==='end')return;
    clearInterval(alarm);r.phase='end';r.won=won;
    if(r.kind==='quest'){
      save(checkpoint(),null);
      if(won)player.crowns++;
    }
    if(r.kind==='vault')player.vaults++;
    if(r.kind==='arena'&&!r.party){
      const best=player.records.find(a=>a.scope===scope()&&a.level===r.start&&a.time===r.clock);
      r.newBest=!best||best.score<r.team[0].points;
      player.records.push({date:day(),level:r.start,scope:scope(),time:r.clock,score:r.team[0].points});
      player.records.sort((a,b)=>b.score-a.score);
      if(player.records.length>250)player.records=player.records.filter((v,i,a)=>a.findIndex(x=>x.scope===v.scope&&x.date===v.date&&x.time===v.time&&x.level===v.level)===i).slice(0,250);
    }
    if(!r.party)save(key+'profile',player);
    if(won)StudyPrefs.play('win',el('feedback')||el('board'));
  }
  // A bit represents one rune. A tap is its own inverse, so trying each subset
  // once proves a shortest solution and cannot produce an impossible board.
  const rules=['Flip the chosen rune and its neighbours above, below, left and right.',
    'Flip the chosen rune and its diagonal neighbours.','Flip every rune within one space, including diagonals and the chosen rune.'];
  const tileIds=Array.from({length:9},(_,i)=>i);
  function mask(stage,i){
    let bits=0;
    for(const j of tileIds){
      const x=Math.abs(i%3-j%3),y=Math.abs(Math.floor(i/3)-Math.floor(j/3));
      if(stage===0?x+y<=1:stage===1?i===j||x*y===1:x<=1&&y<=1)bits|=1<<j;
    }
    return bits;
  }
  const solutions=rules.map((_,stage)=>{
    const table=new Map();
    for(let s=0;s<512;s++){
      const moves=tileIds.filter(i=>s>>i&1);
      const state=moves.reduce((board,i)=>board^mask(stage,i),511);
      if(!table.has(state)||moves.length<table.get(state).length)table.set(state,moves);
    }
    return table;
  });
  function chamber(){
    const picks=Array.from(solutions[r.stage]).filter(([,path])=>path.length===r.stage+2);
    r.board=r.original=picks[Math.floor(Math.random()*picks.length)][0];
    r.energy=0;r.hint=-1;r.presses=r.presses||0;r.phase='board';
  }
  function flipTile(i){
    if(r.phase!=='board'||!r.energy||!tileIds.includes(i))return;
    r.board^=mask(r.stage,i);r.presses++;r.energy--;r.hint=-1;
    if(r.board===511){
      if(r.stage===2)return finish(true);
      r.phase='unlock';StudyPrefs.play('win',el('board'));
    }
  }
  function grid(stage,state,demo=false){
    return `<div id="ar-board" class="ar-board${demo?' demo':''}">${tileIds.map(i=>{
      const lit=(state>>i)&1,here=demo?i===4:r.hint===i;
      const label='Row '+(1+Math.floor(i/3))+', column '+(1+i%3)+(lit?', lit':', dark')+(here?', suggested move':'');
      return btn('tile-'+i,'<i></i>','ar-tile'+(lit?' lit':'')+(here?' advised':'')+(demo&&(mask(stage,4)>>i&1)?' touched':''),demo||!r?.energy,'aria-label="'+label+'" aria-pressed="'+!!lit+'" data-cell="'+i+'"');
    }).join('')}</div>`;
  }
  function ordinal(n){return n+['','st','nd','rd','th'][n];}


  function field(){
    const [foe,place,max,bg,story]=foes[r.stage], [hero,,life]=heroes[r.hero];
    const hit=r.phase==='feedback',cls=hit?(r.ok?' ar-strike':' ar-miss'):'';
    const bars=(name,v,total,style='')=>`<div class="ar-stat"><div>${esc(name)}<span>${v}/${total} HP</span></div>${bar(v,total,style)}</div>`;
    return `<div class="ar-fieldscene${cls}">${scene(bg)}
      <div class="ar-hud">${bars(hero,r.hp,life,'hp')}${bars(foe,r.enemy,max,'enemy')}</div>
      <div class="ar-fighter ally">${person(r.hero)}</div><div class="ar-fighter foe${!r.enemy?' down':''}">${person(3+r.stage)}</div>
      ${hit?'<span class="ar-hit"></span>':''}</div>
      <div class="ar-resources"><span class="ar-coins"><i></i>${r.coins} gold</span>${r.shield?pill('check','Shield'):''}${r.charge?pill('spark','Charged'):''}${r.feather?pill('flame','Revive'):''}
      <div class="ar-route">${foes.map((x,i)=>`<span class="${i<r.stage?'cleared':i===r.stage?'current':''}">${i<r.stage?icon('check',14):i+1}</span>`).join('')}<b>${place}</b></div></div>
      ${!hit&&r.phase!=='camp'&&r.enemy===max?'<p class="ar-story">'+story+'</p>':''}`;
  }
  function camp(){
    const fresh=r.hp===heroes[r.hero][2];
    return `<div class="ar-paper">${field()}<div class="ar-inner">
      <h2>Rest at camp</h2><p>${foes[r.stage][0]} fell. Choose one supply before ${foes[r.stage+1][1]}, or save your gold.</p>
      <div class="ar-stock">${btn('buy-1','<b>Healing tonic · 2 gold</b><small>'+(fresh?'Health is full':'Restore up to 2 hearts')+'</small>','ar-option',r.coins<2||fresh)}
      ${btn('buy-2','<b>Star shard · 3 gold</b><small>Deal +1 on your next hit</small>','ar-option',r.coins<3)}
      ${r.hero!==0?btn('buy-3','<b>Shield · 4 gold</b><small>Block the next attack</small>','ar-option',r.coins<4||r.shield):''}</div>
      ${btn('buy-0','Keep gold and continue','ar-main')}</div></div>`;
  }
  function ranks(){
    const rank=places();
    return `<div class="ar-ranks" aria-label="Live standings"><div class="ar-label">Live standings · ${r.party?'Local match':'Solo vs CPU'}</div>
      ${standings().map(({id,name,points,right,turns,shift})=>`<div class="ar-standing${id===r.turn?' ar-you':''}">
      <strong>${rank[id]}</strong><span>${esc(name)}${!r.party&&id?' <small>CPU</small>':''}</span>
      <small>${right}/${turns}</small><span class="ar-change">${shift?(shift>0?'Up ':'Down ')+Math.abs(shift):''}</span><b>${points}</b></div>`).join('')}</div>`;
  }
  function pass(){
    const p=r.team[r.turn],prior=r.team[(r.turn+r.team.length-1)%r.team.length];
    return `<div class="ar-split"><div class="ar-paper"><div class="ar-banner">${scene(1)}<h2>Round ${p.turns+1} of 5</h2></div>
      <div class="ar-inner">${r.reaction?'<p>'+esc(prior.name)+' says “'+esc(r.reaction)+'”</p>':''}
      <h2>Pass to ${esc(p.name)}</h2><p>You have ${r.clock} seconds. Your clock starts when you’re ready.</p>
      ${btn('ready','I’m ready','ar-main')}</div></div>${ranks()}</div>`;
  }
  function puzzle(){
    const solved=r.phase==='unlock';
    return `<div class="ar-vault ar-paper"><div class="ar-cave">${scene(2)}${grid(r.stage,r.board)}</div>
      <div class="ar-inner"><div class="ar-label">Chamber ${r.stage+1} of 3</div><h2>${solved?'The gate opens!':['Cross of light','Diagonal paths','The final seal'][r.stage]}</h2>
      <p>${solved?'All nine runes are lit. A new pattern awaits.':rules[r.stage]+' Light all nine to unlock the gate.'}</p>
      <div class="ar-row">${pill('spark',r.energy+' moves left')}${pill('grid',tileIds.filter(i=>r.board>>i&1).length+'/9 lit')}</div>
      ${solved?btn('chamber','Next chamber','ar-main'):`<p>${r.hint>=0?'Try row '+(1+Math.floor(r.hint/3))+', column '+(1+r.hint%3)+'. A shortest solution takes '+solutions[r.stage].get(r.board).length+' more moves.':r.energy?'Choose a rune. Lit runes can flip off again.':'Answer a question correctly to earn two moves.'}</p>
      <div class="ar-row">${btn('fuel','Earn moves','ar-main')}${btn('hint',icon('idea',16)+'Hint','ar-plain')}</div>`}</div></div>`;
  }
  function controlText(){
    if(r.kind==='quest'){
      if(!r.hp||!r.enemy&&r.stage===2)return 'See results';
      if(!r.enemy)return 'Visit camp';
    }else if(r.kind==='vault'){
      return r.energy?'Use moves':'Next question';
    }else if(r.history.length>=r.limit)return 'See results';
    return r.party?'Pass device':'Next question';
  }
  const quips=['You’ve got this!','Catch me if you can!','What a round!'];
  function feedback(){
    const q=r.q,ok=r.ok;
    return `<div id="ar-feedback" tabindex="-1" role="status" class="ar-feedback ${ok?'ar-yes':'ar-no'}">
      <b>${r.timedOut?'Time’s up':r.kind==='echo'?ok?'Explained':'Keep practising':ok?'Correct!':'Try this again later'} · ${esc(q.answer)}</b>
      <p>${esc(r.effect)}</p>${q.explanation?'<p>'+esc(q.explanation)+'</p>':''}${source(q)}</div>
      ${r.party&&r.history.length<r.limit?'<div class="ar-row ar-reactions">Send a cheer '+quips.map((s,i)=>btn('cheer-'+i,s,'ar-plain',false,'aria-pressed="'+(r.reaction===s)+'"')).join('')+'</div>':''}
      <div class="ar-advance"><small>Enter, Right arrow or Space to continue</small>${btn('next',controlText(),'ar-main')}</div>`;
  }
  function choiceGrid(){
    const q=r.q,given=r.phase==='feedback',flags=q.id.startsWith('pickflag-');
    return `<div class="ar-answers">${q.options.map((label,i)=>{
      const cls=given?label===q.answer?' ar-yes':r.selected===i?' ar-no':'':'';
      return btn('answer-'+i,`<span>${i+1}</span>${flags?flagGraphic({flag:flagCodes.get(label),description:label},true):'<b>'+esc(label)+'</b>'}${cls?' '+icon(label===q.answer?'check':'close',18):''}`,'ar-choice'+cls,given);
    }).join('')}</div>`;
  }
  function recall(){
    const q=r.q;
    if(r.phase==='ask')return `<div class="ar-write">
      <label>Your answer<input id="ar-reply" maxlength="280" autocomplete="off" placeholder="Recall the answer without choices"></label>
      <label>What connects it to the clue?<textarea rows="3" id="ar-reason" maxlength="1400" placeholder="Explain a cause, give an example or rule out a tempting alternative."></textarea></label>
      <div class="ar-row">${btn('compare','Compare answers','ar-main')}${btn('skip','I’m stuck','ar-plain')}</div></div>`;
    if(r.phase==='feedback')return '';
    return `<div class="ar-reflect"><section><h3>Your explanation</h3><p>${esc(r.reply)}</p><p>${esc(r.reason)}</p></section>
      <section><h3>Reference</h3><b>${esc(q.answer)}</b><p>${esc(q.explanation)}</p>${source(q)}</section></div>
      <p>Self-check · Did you identify the answer, explain a relevant connection in your own words and avoid contradictions?</p>
      <div class="ar-row">${btn('rate-0','Needs practice','')}${btn('rate-1','Yes, I explained it','ar-main',!r.reply||!r.reason)}</div>`;
  }
  function question(){
    const q=r.q,answered=r.phase==='feedback',quest=r.kind==='quest',arena=r.kind==='arena',self=r.kind==='echo';
    const number=r.history.length+(answered?0:1);
    const title=r.party?esc(r.team[r.turn].name)+' · Turn '+Math.ceil(number/r.team.length)+' of 5':
      'Question '+number+(quest||r.kind==='vault'?'':' of '+r.limit);
    const label=r.kind==='vault'?'Chamber '+(r.stage+1)+' · Earn moves':title;
    const score=r.party?'':r.streak>=2?pill('flame',r.streak+' in a row'):'';
    const timer=!answered&&r.clock?countdown.markup('ar-timer',label,r.clock*1000,Math.max(0,r.endAt-Date.now()),score):
      `<div class="ar-row"><div class="ar-label">${label}</div>${score}</div>`;
    const stake=quest&&!answered&&r.coins>=2&&r.enemy>1;
    const kind=art[r.kind];
    return `<div class="${arena?'ar-split':''}"><div class="ar-paper ar-quiz">
      ${quest?field():`<div class="ar-banner short">${scene(kind)}<strong>${esc(q.topic)}</strong>${!arena&&r.kind!=='retry'?pill('stars',studyLevels.labels[r.target]):''}</div>`}
      <div class="ar-inner">${timer}
      ${quest?`<div class="ar-line">${esc(q.topic)} · ${studyLevels.labels[r.target]} target</div>`:''}
      <h2>${esc(q.caption||q.prompt)+(self&&q.id.startsWith('pickflag-')?' Describe its colours and design.':'')}</h2>
      ${q.flag?flagGraphic(q):roadPosts.show(q)}
      ${stake?btn('wager',`<b>${r.bet?'Risk on':'Risk 2 gold'}</b><span>Hit for +1 damage and +2 gold. A miss costs 2 gold and ${r.shield?'your shield':'2 hearts'}.</span>`,'ar-bet',false,'aria-pressed="'+r.bet+'"'):''}
      ${self?recall():choiceGrid()}
      ${answered?feedback():self?'':'<small class="ar-key">Press a number to answer</small>'}
      </div></div>${arena?ranks():''}</div>`;
  }
  function resultsPage(){
    const total=r.history.length,miss=r.history.filter(h=>!h.ok),acc=Math.round(100*(1-miss.length/total));
    const arena=r.kind==='arena',quest=r.kind==='quest',top=arena&&standings().filter(p=>p.points===standings()[0].points);
    const headline=arena?top.length>1?'Tied for first':esc(top[0].name)+(top[0].id===0&&!r.party?' win!':' wins!'):
      quest?r.won?'The crown is yours!':'The guardian held its ground':r.kind==='vault'?'All three gates opened':r.kind==='echo'?'Reflection complete':'Review complete';
    const weak=new Map();
    for(const h of miss){
      const q=index.get(h.id),label=q.sourceTopic||q.topic;
      weak.set(label,(weak.get(label)||0)+1);
    }
    const weakest=[...weak].sort((a,b)=>b[1]-a[1]).slice(0,3).map(([label,n])=>esc(label)+' ('+n+')').join(' · ');
    return `<div class="ar-paper"><div class="ar-banner result">${scene(art[r.kind])}<h2>${headline}</h2></div>
      <div class="ar-inner"><div class="ar-row">${pill('check',acc+'% '+(r.kind==='echo'?'self-rated':r.party?'group accuracy':'accuracy'))}
      ${pill('quiz',(total-miss.length)+'/'+total+' correct')}${r.party?'':pill('flame',r.peak+' best streak')+pill('stars','+'+r.gain+' XP')}
      ${quest?pill('stars',r.coins+' gold'):r.kind==='vault'?pill('grid',r.presses+' moves'):''}</div>
      ${r.newBest?'<b>New personal best · '+r.team[0].points+' points</b>':''}
      ${arena?ranks():''}
      <p>${miss.length?'Practise next · '+weakest:quest&&r.won?'The stolen stars return to the sky. Dawn breaks over the valley.':'A clean round. Try a higher starting difficulty.'}</p>
      <div class="ar-row">${miss.length&&!r.party?btn('retry','Retry missed','ar-main'):''}
      ${r.kind!=='retry'?btn('again','Play again',miss.length&&!r.party?'':'ar-main'):''}${btn('home','All games','ar-plain')}</div>
      <details class="ar-review"${miss.length?' open':''}><summary>${miss.length?'Review mistakes':'Review answers'}</summary>
      ${(miss.length?miss:r.history).map(h=>{
        const q=index.get(h.id);
        return `<div>${r.party?'<small>'+esc(r.team[h.turn].name)+'</small>':''}<h3>${esc(q.prompt)}</h3>
        ${q.flag?flagGraphic(q,true):h.road?roadPosts.show({...q,road:h.road},true):''}
        <p>${h.ok?'':'Your answer · '+esc(h.pick||'No answer')+'<br>'}<strong>${esc(h.answer)}</strong> ${esc(q.explanation||'')}</p></div>`;
      }).join('')}</details></div></div>`;
  }


  function paint(focus=''){
    clearInterval(alarm);
    if(!active)return;
    rollDay();
    const page=!r?draft?setup():lobby():r.phase==='pass'?pass():r.phase==='end'?resultsPage():r.phase==='camp'?camp():
      ['board','unlock'].includes(r.phase)?puzzle():question();
    const status=r&&r.phase!=='end'?`<div class="ar-context"><b>${esc(scopeName())}</b><span>${r.kind==='quest'?'Battle '+(r.stage+1)+' of 3 · Autosave':r.party?'One device':r.clock?r.clock+' sec per question':'Untimed'}</span></div>`:'';
    app.innerHTML=`<div class="ar-shell${r?' ar-run':''}">${top()}${status}${page}</div>`;
    if(focus==='feedback'){
      el('feedback')?.focus({preventScroll:true});
      app.querySelector('.ar-advance')?.scrollIntoView({block:'nearest'});
    }
    else if(focus==='page'){
      window.scrollTo(0,0);
      const ttl=app.querySelector('h1');ttl.tabIndex=-1;ttl.focus({preventScroll:true});
    }
    if(r?.phase==='ask'&&r.clock){
      const item=r.q,until=r.endAt;
      countdown.follow('ar-timer',r.clock*1000,until);
      const tick=()=>{if(r?.phase==='ask'&&r.q===item&&Date.now()>=until)grade(-1);};
      alarm=setInterval(tick,80);tick();
    }
  }
  function prepare(kind){
    captureNames();
    draft={kind,hero:0,count:1,players:[],clock:kind==='arena'?15:0,length:5};
    r=null;
  }
  function captureNames(){
    if(draft?.kind==='arena'&&draft.count>1)for(let i=0;i<draft.count;i++)draft.players[i]=el('n'+i)?.value.trim().slice(0,16)||'Player '+(i+1);
  }
  function home(){
    r=draft=null;paint('page');
  }
  function act(command){
    if(!active)return;
    const [a,v]=command.split('-'),n=Number(v);
    let focus='page';
    if(a==='home'){
      if(r&&r.phase!=='end'&&r.kind!=='quest'){
        decide('Leave this game?','This round will end. Completed solo answers stay in your study history.','Leave game','arc:quit');return;
      }
      return home();
    }
    if(a==='quit'){modal.close();return home();}
    if(a==='resume'){
      const savedRun=saved();if(!savedRun)return;
      r=savedRun;level=r.start;draft=null;
    }else if(a==='setup')prepare(v);
    else if(a==='again'&&r?.phase==='end'){
      const old=r;prepare(r.kind);
      Object.assign(draft,{hero:old.hero,count:old.party?old.team.length:1,players:old.party?old.team.map(p=>p.name):[],clock:old.clock,length:old.limit});
    }else if(a==='retry'&&r?.phase==='end'){
      begin('retry',[...new Set(r.history.filter(x=>!x.ok).map(h=>h.id))]);
    }else if(a==='start'&&draft){
      captureNames();
      if(draft.kind==='arena'&&draft.count>1&&new Set(draft.players.slice(0,draft.count).map(s=>s.toLowerCase())).size<draft.count)return notice('Choose a different name for each player.');
      begin();
    }else if(['hero','count','clock','length'].includes(a)&&draft){
      captureNames();draft[a]=n;focus='';
    }else if(!r)return;
    else if(a==='ready'&&r.phase==='pass')ask();
    else if(a==='answer'&&r.phase==='ask'&&r.kind!=='echo')return grade(n);
    else if(a==='next'&&r.phase==='feedback')next();
    else if(a==='buy'&&r.phase==='camp')spend(n);
    else if(a==='wager'&&r.phase==='ask'&&r.kind==='quest'&&r.coins>=2){
      r.bet=!r.bet;storeRun();
      const b=app.querySelector('.ar-bet');b.setAttribute('aria-pressed',String(r.bet));b.querySelector('b').textContent=r.bet?'Risk on':'Risk 2 gold';return;
    }else if(a==='fuel'&&r.phase==='board')ask();
    else if(a==='tile'&&r.phase==='board'){
      flipTile(n);focus=r.phase==='end'?'page':'';
    }else if(a==='chamber'&&r.phase==='unlock'){r.stage++;chamber();}
    else if(a==='hint'&&r.phase==='board'){r.hint=solutions[r.stage].get(r.board)[0];focus='';}
    else if((a==='compare'||a==='skip')&&r.kind==='echo'&&r.phase==='ask'){
      r.reply=el('reply').value.trim();r.reason=el('reason').value.trim();
      if(a==='compare'&&(!r.reply||!r.reason)){
        notice('Add an answer and a connection, or choose “I’m stuck”.');
        el(r.reply?'reason':'reply').focus();return;
      }
      r.phase='compare';if(a==='skip')return grade(0);
    }else if(a==='rate'&&r.kind==='echo'&&r.phase==='compare')return grade(n);
    else if(a==='cheer'&&r.phase==='feedback'&&r.party){
      r.reaction=r.reaction===quips[n]?'':quips[n];focus='';
    }else return;
    paint(focus);
    if(!focus)app.querySelector('[data-do="arc:'+command+'"]:not(:disabled)')?.focus({preventScroll:true});
  }
  function change(e){
    if(!active||draft||r)return;
    const t=e.target;
    if(t.id==='ar-level')level=+t.value;
    if(t.id==='ar-subject'){
      if(!studyCatalog.byID.has(t.value))return;
      section=t.value;searchSubset=null;galleryFocus=gallerySuggestion=galleryQuery=galleryGroup='';
      if(section==='people')biographies.enter('');
      openLesson('All topics','game');
    }
    if(t.id==='ar-topic')openLesson(t.value,'game');
  }
  function keys(e){
    if(!r||e.repeat||e.defaultPrevented||e.isComposing||e.ctrlKey||e.altKey||e.metaKey||e.shiftKey||modal.open||StudyPrefs.isOpen||e.target.closest('input,textarea,select,summary,a'))return;
    if(r.phase==='ask'&&r.kind!=='echo'&&/^[1-4]$/.test(e.key)){
      e.preventDefault();grade(+e.key-1);
    }else if(r.phase==='feedback'&&[' ','Enter','ArrowRight'].includes(e.key)&&(!e.target.closest('button')||e.key==='ArrowRight')){
      e.preventDefault();act('next');
    }
  }
  function showPattern(e){
    if(!active||r?.phase!=='board')return;
    const cell=e.target.closest('[data-cell]');
    const bits=cell&&!['pointerout','focusout'].includes(e.type)?mask(r.stage,+cell.dataset.cell):0;
    for(const item of app.querySelectorAll('[data-cell]'))item.classList.toggle('touched',!!(bits>>+item.dataset.cell&1));
  }
  document.addEventListener('change',change);
  for(const event of ['pointerover','pointerout','focusin','focusout'])document.addEventListener(event,showPattern);
  return {enter,exit,act,keys,get active(){return active;}};
})();

