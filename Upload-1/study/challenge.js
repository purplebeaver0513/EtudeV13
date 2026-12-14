// The timed general knowledge test is independent of the levels and round length
// selected for individual study decks. It never uploads a player's name or score.
const knowledgeTest=(()=>{
  const size=25,limit=15000;
  const trophy='<svg aria-hidden="true" width="32" height="32" viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"><path d="M8 5h16v7c0 5-4 10-8 10s-8-5-8-10ZM8 7H3c0 6 2 9 7 9m14-9h5c0 6-2 9-7 9m-6 6v5m-6 1h12"/><path d="m16 9 1 2 2 .4-1.5 1.6.4 2.1-1.9-1-1.9 1 .4-2.1-1.5-1.6 2-.4Z" fill="currentColor" stroke-width="1"/></svg>';
  const routes=[
    [4,['canada','china','usa','egypt','italy','france','spain','portugal','north-korea','south-korea','russia','indonesia','australia','poland','mexico','brazil','belgium','pacific','caribbean']],
    [4,['ww1','ww2','korean-war','other-wars','ancient','explorers']],
    [4,['capitals','flags','parks','unesco','currencies','mountains','water','oceans']],
    [4,['nature','dinosaurs','tectonics','wonders','biomes']],
    [2,['science','astronomy']],
    [4,['astrology','pop','languages','religions','paintings','literature','food','general']],
    [3,['fifa','nba','nfl','nhl','wnba','mlb','international']]
  ];
  let game=null,interval=0,advance=0,memory=null,historyCache=null,saved=true;
  function shortcuts(){
    return '<div class="study-shortcuts" id="study-shortcuts"><div class="cup">'+trophy+'</div>'+
      '<div class="test-caption"><strong>General knowledge test</strong><p>25 difficult questions · 15 seconds each</p></div>'+
      button('section:challenge','Take the test '+icon('next',16),'solid')+
      button('section:everything',icon('shuffle',17)+'Study everything','mix-link')+'</div>';
  }
  function draw(){
    const cache=load('challenge-recent',memory||[]);
    const past=Array.isArray(cache)?cache:[];
    const recency=new Map(past.map((id,i)=>[id,i+1]));
    const previous=new Set(past.slice(-size));
    const round=[],places=new Set();
    for(const [count,ids] of routes){
      const candidates=shuffle(ids).filter(id=>studyCatalog.byID.has(id));
      for(const id of candidates.slice(0,count)){
        const deck=studyCatalog.byID.get(id);
        const options=deck.cards.filter(q=>studyLevels.band(q)>=5&&q.prompt.length<=210&&!previous.has(q.id)&&
          (id==='parks'||!q.id.startsWith('park-'))&&(!q.place||!places.has(q.place))&&
          !round.some(p=>p.answer===q.answer||p.id===q.id));
        const pool=options.length?options:deck.cards.filter(q=>!previous.has(q.id)&&!round.some(p=>p.id===q.id));
        const q=shuffle(pool).sort((a,b)=>(recency.get(a.id)||0)-(recency.get(b.id)||0))[0];
        if(q.place)places.add(q.place);
        round.push({...q,origin:id,category:deck.name,options:shuffle(q.options)});
      }
    }
    const list=shuffle(round);
    memory=[...past,...list.map(q=>q.id)].slice(-2400);
    save('challenge-recent',memory);
    return list;
  }
  function scores(){
    const data=historyCache||load('challenge-scores',[]);
    return Array.isArray(data)?data.filter(a=>typeof a?.name==='string'&&Number.isInteger(a.score)&&a.score>=0&&a.score<=size):[];
  }
  const playerKey=name=>name.trim().replace(/\s+/g,' ').normalize('NFC').toLowerCase();
  const average=rows=>rows.reduce((sum,row)=>sum+row.score,0)/rows.length;
  function standings(rows){
    const unique=new Map();
    for(const r of rows)unique.set(playerKey(r.name),r);
    return [...unique.values()].sort((a,b)=>b.score-a.score);
  }
  function compare(entry,all){
    const others=standings(all).filter(r=>playerKey(r.name)!==playerKey(entry.name));
    const previous=all.slice(0,-1).filter(r=>playerKey(r.name)===playerKey(entry.name));
    const group=others.length?others:previous;
    if(!group.length)return 'Use a different nickname for each player.';
    const avg=average(group),diff=entry.score-avg;
    const desc=others.length?'the average of the other players here':'your previous average';
    const relative=Math.abs(diff)*100/avg;
    const magnitude=relative<0.05?'less than 0.1':String(+relative.toFixed(1));
    const result=diff===0?'equal to':(avg===0?entry.score+' points':magnitude+'%')+(diff>0?' above':' below');
    return 'You scored '+result+' '+desc+' ('+(+avg.toFixed(2))+'/25).';
  }
  // Use the local calendar, including 23- and 25-hour days. Filter before
  // grouping so an attempt on a different day cannot replace today's result.
  function dayWindow(at){
    const d=new Date(at);
    const start=d.setHours(0,0,0,0);
    const end=d.setDate(d.getDate()+1);
    return {start,end};
  }
  function dailyScores(all,at){
    const {start,end}=dayWindow(at);
    return all.filter(r=>Number.isFinite(r.time)&&r.time>=start&&r.time<end);
  }
  function rankings(rows){
    const players=standings(rows);
    const total=players.length;
    // Count strictly lower scores. One equal-score group gets one rank and
    // one percentile. With 100 players a sole first-place finisher beats 99%.
    for(let i=0;i<total;){
      let j=i+1;
      while(j<total&&players[j].score===players[i].score)j++;
      const lower=total-j;
      const precision=Math.max(1,Math.ceil(Math.log10(total))-2);
      const percentile=total>1?Number((100*lower/total).toFixed(precision)):null;
      for(let k=i;k<j;k++){
        players[k]={...players[k],rank:i+1,total,lower,percentile,tied:j-i>1};
      }
      i=j;
    }
    return players;
  }
  const shortDate=ms=>new Date(ms).toLocaleDateString('en-CA',{month:'short',day:'numeric'});
  const showPercentile=p=>p.percentile===null?'<span aria-label="Waiting for another player">—</span>':String(p.percentile);
  let period='today',midnight=0,resetAt=0;
  function boardBody(all,latest,at){
    const today=period==='today',attempts=today?dailyScores(all,at):all;
    const ranked=rankings(attempts);
    const active=latest&&playerKey(latest.name);
    const periodName=today?'Today':'All time';
    const count=ranked.length+' player'+(ranked.length===1?'':'s');
    const tab=(id,label,ic)=>button('knowledge:'+id,icon(ic,17)+label,'text period-button',
      'aria-pressed="'+(period===id)+'" aria-controls="score-list"');
    const table='<div class="ranking-scroll"><table class="rankings" aria-label="'+periodName+' leaderboard">'+
      '<thead><tr><th scope="col">Rank</th><th scope="col">Player</th><th scope="col">Score</th><th scope="col">Percentile</th></tr></thead><tbody>'+
      ranked.map(p=>{
        const me=active===playerKey(p.name);
        return '<tr'+(me?' class="is-me"':'')+'><td><span class="place place-'+p.rank+'">'+p.rank+'</span></td>'+
          '<th scope="row"><bdi>'+esc(p.name)+'</bdi>'+(me?' <small class="you-label">You</small>':'')+'</th>'+
          '<td><strong>'+p.score+'/25</strong><small>'+p.score*4+'%</small></td>'+
          '<td><strong class="percentile-value">'+showPercentile(p)+'</strong></td></tr>';
      }).join('')+'</tbody></table></div>';
    return '<div class="board-heading"><h2>Leaderboard</h2><span>'+icon('calendar',16)+
      (today?shortDate(at):'All dates')+'</span></div>'+
      '<div class="board-tabs" role="group" aria-label="Leaderboard period">'+tab('today','Today','sun')+tab('all','All time','history')+'</div>'+
      '<div id="score-list"><p class="board-scope" role="status">'+count+' in this browser · Latest score per nickname</p>'+
      (ranked.length?table:'<div class="empty-board"><div class="cup">'+trophy+'</div><h3>'+
        (today?'No scores yet today':'No scores yet')+'</h3><p>Finish the test to take the first spot.</p></div>')+
      (ranked.length===1?'<p class="waiting">Percentiles appear when another player finishes'+(today?' today':'')+'.</p>':'')+
      (ranked.length?'<details class="ranking-info"><summary>How rankings work</summary><p>A percentile is the percentage of players who scored lower. Your score counts toward the number of players. Tied scores share a rank and a percentile.</p><p>Each nickname has one spot. A new test replaces its previous score. Today resets at local midnight.</p></details>':'')+
      (attempts.length>1?'<details class="attempts"><summary>'+(today?'Today’s attempts':'All attempts')+' ('+attempts.length+')</summary><ol>'+
        attempts.slice().reverse().map(p=>'<li><bdi>'+esc(p.name)+'</bdi><time>'+
          (Number.isFinite(p.time)?(today?new Date(p.time).toLocaleTimeString('en-CA',{hour:'numeric',minute:'2-digit'}):new Date(p.time).toLocaleDateString('en-CA')):'')+
          '</time><b>'+p.score+'/25</b></li>').join('')+'</ol></details>':'')+'</div>';
  }
  function board(all,latest){
    return '<section class="panel leaderboard" id="test-rankings">'+boardBody(all,latest,Date.now())+'</section>';
  }
  function refreshBoard(focus=false){
    if(section!=='challenge'||game&&!game.finished)return;
    const panel=document.getElementById('test-rankings');
    if(!panel)return;
    const now=Date.now(),history=scores(),entry=game?.entry;
    const latest=entry&&history.findLast(r=>playerKey(r.name)===playerKey(entry.name));
    panel.innerHTML=boardBody(history,latest&&latest.time===entry.time?entry:null,now);
    if(focus)panel.querySelector('[aria-pressed="true"]')?.focus({preventScroll:true});
    if(entry){
      // Results describe the instant the test ended, even if left open overnight.
      const snapshot=document.getElementById('result-ranks');
      if(snapshot)snapshot.innerHTML=resultRanks(game.history,entry,now);
    }
    scheduleReset();
  }
  function scheduleReset(){
    clearTimeout(midnight);
    const now=Date.now();
    resetAt=dayWindow(now).end;
    midnight=setTimeout(()=>refreshBoard(),resetAt-now+20);
  }
  window.addEventListener('storage',e=>{
    if(e.key===prefix+'challenge-scores'&&!historyCache)refreshBoard();
  });
  document.addEventListener('visibilitychange',()=>{
    if(!document.hidden&&resetAt&&dayWindow(Date.now()).end!==resetAt)refreshBoard();
  });
  function resultRanks(history,entry,now){
    const key=playerKey(entry.name);
    const standing=rows=>rankings(rows).find(r=>playerKey(r.name)===key);
    const daily=standing(dailyScores(history,entry.time));
    const overall=standing(history);
    const current=dayWindow(entry.time).start===dayWindow(now).start;
    const date=current?'Today':shortDate(entry.time);
    const peers=current?'today’s players':'players on '+date;
    let message,explanation;
    if(daily.percentile===null){
      message=current?'You’re the first player today.':'You were the only player on '+date+'.';
      explanation=current?'The daily board needs one more player to show percentiles.':'There were no other scores to compare.';
    }else if(daily.lower===0){
      message=(daily.tied?'You tied for ':'You finished ')+(daily.rank===1?'first':'#'+daily.rank)+(current?' today.':' on '+date+'.');
      explanation=daily.rank===1?(daily.total===2?'Both players':'All '+daily.total+' players')+' had the same score.':'0% of '+peers+' scored lower.';
    }else{
      message='You scored better than <strong>'+daily.percentile+'%</strong> of '+peers+'.';
      explanation=daily.lower+' of '+daily.total+' players scored lower.';
    }
    const row=(label,p)=>'<tr><th scope="row">'+label+'</th><td>'+(p.tied?'Tied ':'')+'#'+p.rank+' of '+p.total+
      '</td><td>'+showPercentile(p)+'</td></tr>';
    return '<div class="daily-result"><h3>'+message+'</h3><p>'+explanation+'</p></div>'+
      '<table class="my-ranking" aria-label="Your rankings when you finished"><thead><tr><th scope="col">In this browser</th><th scope="col">Rank</th><th scope="col">Percentile</th></tr></thead>'+
      '<tbody>'+row(date,daily)+row('All time',overall)+'</tbody></table>';
  }
  function exit(){
    clearInterval(interval);clearTimeout(advance);clearTimeout(midnight);
    interval=advance=midnight=resetAt=0;period='today';game=null;
  }
  function lobby(){
    const last=scores().at(-1);
    return '<div class="competition"><div class="intro panel"><div class="cup">'+trophy+'</div><h1>General knowledge test</h1>'+
    '<p>Take on 25 difficult questions from 25 categories. Choose one of four answers in 15 seconds. The test moves on after you answer or time runs out.</p>'+
    '<p>You earn one point per correct answer. Review every explanation at the end.</p>'+
    '<label for="nickname">Player name</label><input type="text" id="nickname" maxlength="24" autocomplete="off" placeholder="Player 1" value="'+esc(last?.name||'')+'">'+
    '<p class="byline">Use a different nickname for each player. Your score joins today’s and all-time rankings in this browser.</p>'+
    button('knowledge:start','Start test '+icon('play',17),'solid')+'</div>'+board(scores())+'</div>';
  }
  function start(){
    const name=(document.getElementById('nickname')?.value||'').trim().replace(/\s+/g,' ').slice(0,24)||'Player 1';
    exit();
    game={name,list:draw(),i:0,answers:[],score:0,finished:false,locked:false};
    next();
  }
  function next(){
    game.locked=false;
    game.deadline=Date.now()+limit;
    render();
    const prompt=app.querySelector('.timed-question h2');
    if(prompt){prompt.tabIndex=-1;prompt.focus({preventScroll:true});}
    window.scrollTo(0,0);
    tick();interval=setInterval(tick,60);
  }
  function tick(){
    if(!game||game.finished||game.locked)return;
    if(Date.now()>=game.deadline)grade(-1);
  }
  function grade(index){
    if(!game||game.finished||game.locked)return;
    game.leftMs=Math.max(0,game.deadline-Date.now());
    if(!game.leftMs)index=-1;
    const q=game.list[game.i];
    const value=q.options[index]??null;
    game.answers.push(value);game.locked=true;clearInterval(interval);
    if(game.i===game.list.length-1)game.completedAt=Date.now();
    if(value===q.answer)game.score++;
    render();
    StudyPrefs.play(value===q.answer?'right':'wrong',app.querySelector('.timed-question .choice:is(.right,.wrong)')||app.querySelector('.test-tick'));
    advance=setTimeout(()=>{
      if(++game.i===game.list.length)finish();else next();
    },650);
  }
  function finish(){
    game.finished=true;
    const entry={name:game.name,score:game.score,time:game.completedAt};
    const history=[...scores(),entry];
    saved=save('challenge-scores',history);
    historyCache=saved?null:history;
    game.history=history;
    game.entry=entry;
    review.log(game.list.length);
    game.list.forEach((q,i)=>rememberGrade(q,q.answer===game.answers[i],false));save('progress',stats);
    render();focusPage();
    if(game.score===size)StudyPrefs.play('win',app.querySelector('.score-ring'));
  }
  function question(){
    const s=game,q=s.list[s.i],value=s.answers[s.i];
    const flagged=q.id.startsWith('pickflag-');
    const buttons=q.options.map((o,i)=>{
      const picture=flagged?flagGraphic({flag:flagCodes.get(o),description:o},true):esc(o);
      return button('knowledge:'+i,'<b>'+letters[i]+'</b>'+picture,'choice '+(s.locked&&o===value?(value===q.answer?'right':'wrong'):''),
        s.locked?'disabled':'aria-keyshortcuts="'+(i+1)+'"');
    }).join('');
    return '<div class="test-wrap"><div class="between"><strong>General knowledge test</strong>'+button('section:studies','Leave test','text')+'</div>'+
      '<article class="panel exercise timed-question">'+
      countdown.markup('quiz-countdown','Question '+(s.i+1)+' of '+size,limit,s.locked?s.leftMs:limit,
        '<span class="tag">'+s.score+' correct</span>')+
      questionHeading(q)+'<div class="choices'+(flagged?' flag-options':'')+'">'+buttons+'</div>'+
      '<div class="test-tick" role="status">'+(s.locked?(value===null?'Time’s up':value===q.answer?'Correct!':'Incorrect'):'Choose an answer or press 1–4')+'</div></article></div>';
  }
  function summary(){
    const s=game,history=s.history,player=s.entry;
    return '<div class="competition"><div class="panel intro results-card"><div class="result-head">'+
      '<div class="score-ring" style="--score:'+s.score*4+'%"><strong>'+s.score*4+'%</strong></div>'+
      '<div><span class="eyebrow">Test complete</span><h1>'+s.score+' / 25 correct</h1></div></div>'+
      '<div id="result-ranks">'+resultRanks(history,player,Date.now())+'</div>'+
      '<p class="versus-average">'+compare(player,history)+'</p>'+
      (saved?'':'<p>Storage unavailable. This result is temporary.</p>')+
      '<div class="actions">'+button('knowledge:again','New test','solid')+button('section:everything','Study everything')+'</div></div>'+board(history,player)+'</div>'+
      '<article class="panel answer-review"><h2>Answer review</h2>'+s.list.map((q,i)=>{
        const right=q.answer===s.answers[i];
        return '<section class="review"><div class="eyebrow">'+(i+1)+' · '+esc(q.category)+'</div><strong>'+(right?'✓ Correct':'× '+(s.answers[i]?'Incorrect':'Time expired'))+' · '+esc(q.prompt)+'</strong>'+
          (q.flag?flagGraphic(q,true):'')+(right?'':'<p>Your answer · '+esc(s.answers[i]||'No answer')+'</p>')+'<b>Answer · '+esc(q.answer)+'</b><p>'+esc(q.explanation)+'</p>'+source(q)+'</section>';
      }).join('')+'</article>';
  }
  function render(){
    const back=button('section:studies',icon('grid',16)+'Browse categories','text link browse-back');
    app.innerHTML=!game?back+lobby():game.finished?back+summary():question();
    if(!game||game.finished)scheduleReset();
    if(game&&!game.finished&&!game.locked)countdown.follow('quiz-countdown',limit,game.deadline);
  }
  function act(which){
    if(which==='start'&&!game)start();
    else if(which==='again'&&game?.finished){exit();render();focusPage();}
    else if(['today','all'].includes(which)&&(!game||game.finished)){period=which;refreshBoard(true);}
    else if(/^[0-3]$/.test(which))grade(+which);
  }
  document.addEventListener('keydown',e=>{
    if(section!=='challenge'||StudyPrefs.isOpen||modal.open||e.repeat||e.ctrlKey||e.altKey||e.metaKey)return;
    if(!game&&e.target.id==='nickname'&&e.key==='Enter'){e.preventDefault();start();}
    else if(game&&!game.finished&&/^[1-4]$/.test(e.key)){e.preventDefault();grade(+e.key-1);}
  });
  return {render,act,exit,shortcuts,draw,compare,standings,rankings,dailyScores,get running(){return !!game&&!game.finished;}};
})();
