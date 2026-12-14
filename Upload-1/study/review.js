// Due dates are absolute instants. Daily streaks use the learner's local calendar.
const review=(()=>{
  const minute=60000,day=86400000;
  let run=null,quizUndo=null,scope='smart',amount=0,custom=null;
  const names=['Again','Hard','Good','Easy'];
  const days=()=>load('days',{});
  const key=t=>{
    const d=new Date(t);
    return [d.getFullYear(),d.getMonth()+1,d.getDate()].join('-');
  };
  function log(change=1,at=Date.now()){
    const dates=days(),k=key(at);
    dates[k]=(dates[k]||0)+change;
    if(dates[k]<=0)delete dates[k];
    save('days',dates);
  }
  function streak(){
    const dates=days(),d=new Date(Date.now());
    d.setHours(12,0,0,0);
    if(!dates[key(d)])d.setDate(d.getDate()-1);
    let total=0;
    while(dates[key(d)]){total++;d.setDate(d.getDate()-1);}
    return total;
  }
  const due=q=>!!record(q).dueAt&&record(q).dueAt<=Date.now();
  const count=cards=>cards.reduce((total,q)=>total+Number(due(q)),0);
  function dueIn(q,n){
    const before=record(q),prior=before.interval||0;
    // Reviewing early doesn't multiply an unearned interval.
    const elapsed=before.ratedAt?Math.max(0,Date.now()-before.ratedAt):0;
    const base=Math.min(prior,elapsed+day/4);
    if(n===0)return minute;
    if(n===1)return base<day?10*minute:Math.max(1,Math.round(base/day*0.7))*day;
    return Math.min(365,Math.max(n===2?1:4,Math.round(base/day*(n===2?2.5:4))))*day;
  }
  const intervalText=t=>t<day?(t/minute)+' min':t===day?'1 day':(t/day)+' days';
  function ranked(cards){
    const score=q=>due(q)?0:record(q).dueAt?4:record(q).review?1:record(q).known?3:2;
    return [...cards].sort((a,b)=>score(a)-score(b)||
      (record(a).dueAt||0)-(record(b).dueAt||0));
  }
  function begin(list=deck){
    const base=custom||(topic==='Due now'?list.filter(due):list);
    let pool=scope==='due'?base.filter(due):ranked(base);
    const n=amount||StudyPrefs.round;
    if(n>0)pool=pool.slice(0,n);
    run={queue:pool.map(q=>({q})),index:0,history:[],closed:false,hint:false,initial:pool.length,progress:0};
    sync();
  }
  function sync(){
    flipped=false;
    run.hint=false;
    const curr=run.queue[run.index];
    if(curr)position=deck.indexOf(curr.q);
  }
  function reset(){
    run=null;quizUndo=null;custom=null;scope='smart';
  }
  function state(){if(!run)begin();return run;}
  function current(){return run?.queue[run.index]?.q||deck[position];}
  function advance(){
    const start=run.index;
    let i=run.queue.findIndex((item,i)=>i>start&&!item.done);
    if(i<0)i=run.queue.findIndex(item=>!item.done);
    if(i<0){run.closed=true;return;}
    run.index=i;sync();
  }
  function rate(n){
    const r=state(),entry=r.queue[r.index];
    if(!entry||entry.done||!flipped||r.closed||!names[n])return;
    stop();
    const q=entry.q,old=stats[q.id],now=Date.now(),interval=dueIn(q,n);
    const previous={entry,old,at:now,grade:n};
    entry.done=true;entry.grade=n;r.progress++;
    // Give a miss another turn after two intervening cards, at most once in
    // this session. An unresolved miss remains scheduled for the next session.
    if(n===0&&!entry.repeat&&r.queue.length>1){
      previous.inserted={q,repeat:true};
      r.queue.splice(Math.min(r.index+3,r.queue.length),0,previous.inserted);
    }
    r.history.push(previous);
    mark(q,{known:n>=2,review:n<=1,seenAt:now,ratedAt:now,interval,dueAt:now+interval,
      rating:names[n],reviews:(old?.reviews||0)+1});
    if(q.packId)packConnector.mark(q.packCard,n>=2);
    log(1,now);
    advance();render();
    StudyPrefs.play(n===0?'wrong':r.closed?'win':'right',app.querySelector('.session-meter')||app.querySelector('.recall-score'));
    studio.move();
  }
  function restore(q,old,at){
    const kept=record(q).saved;
    if(!old&&!kept)delete stats[q.id];
    else stats[q.id]={...old,saved:kept};
    save('progress',stats);if(q.packId)packConnector.mark(q.packCard,!!old?.known);log(-1,at);
  }
  function undo(){
    if(mode==='quiz'){
      const s=session,last=quizUndo;
      if(!s||s.kind!=='quiz'||!last||last.session!==s)return;
      stop();restore(last.q,last.old,last.at);
      s.i=last.i;s.streak=last.streak;s.answers.length=last.i;s.result=false;quizUndo=null;
      render();return;
    }
    const r=run,last=r?.history.pop();
    if(!last)return;
    stop();
    if(last.inserted)r.queue.splice(r.queue.indexOf(last.inserted),1);
    r.index=r.queue.indexOf(last.entry);r.closed=false;r.progress--;
    last.entry.done=false;delete last.entry.grade;
    restore(last.entry.q,last.old,last.at);sync();flipped=true;render();studio.move();
  }
  function captureQuiz(s,q){
    quizUndo={session:s,q,old:stats[q.id],i:s.i,streak:s.streak,at:Date.now()};
  }
  function jump(n){
    const r=state();
    if(!r.queue.length||r.closed)return;
    stop();r.index=(r.index+n+r.queue.length)%r.queue.length;sync();render();studio.move();
  }
  function shuffleRemaining(){
    const r=state();if(r.closed)return;
    const pool=shuffle(r.queue.filter(item=>!item.done));
    r.queue=r.queue.map(item=>item.done?item:pool.pop());
    r.index=r.queue.findIndex(item=>!item.done);
    sync();render();studio.move();
  }
  function start(type='smart',size=amount,items=null){
    stop();custom=items;scope=type;amount=size;session=null;mode='cards';
    begin();render();studio.move();
  }
  function ratings(q){
    return '<div class="rating-options" role="group" aria-label="How well did you remember?">'+
      names.map((name,i)=>button('rate:'+i,'<span><kbd>'+(i+1)+'</kbd>'+name+'</span><small>'+
        (i===0&&run.initial>1&&!run.queue[run.index].repeat?'This session':intervalText(dueIn(q,i)))+'</small>','rate rate-'+i)).join('')+'</div>';
  }
  function weakest(data){
    const byTopic=new Map();
    for(const {q,weak} of data){
      const name=q.sourceTopic?q.topic+' · '+q.sourceTopic:q.topic;
      if(!byTopic.has(name))byTopic.set(name,{name,total:0,missed:0});
      const obj=byTopic.get(name);
      obj.total++;if(weak)obj.missed++;
    }
    return [...byTopic.values()].filter(x=>x.missed).sort((a,b)=>b.missed/b.total-a.missed/a.total||b.missed-a.missed).slice(0,4);
  }
  function recommendations(data){
    const topics=weakest(data);
    return topics.length?'<div class="weak-areas"><h3>What to review next</h3>'+
      topics.map(x=>'<p><span>'+esc(x.name)+'</span><strong>'+x.missed+' of '+x.total+' to revisit</strong></p>').join('')+'</div>':
      '<p>Strong recall across this set. Try a different topic or move up a difficulty level.</p>';
  }
  function results(){
    const r=run;
    const first=r.history.filter(x=>!x.entry.repeat);
    const data=first.map(({entry,grade})=>({q:entry.q,weak:grade<2}));
    const recalled=first.filter(x=>x.grade!==0).length;
    const percent=Math.round(recalled*100/Math.max(1,first.length));
    const weak=data.filter(x=>x.weak).length;
    const earliest=Math.min(...first.map(x=>record(x.entry.q).dueAt).filter(Boolean));
    const dates=Number.isFinite(earliest)?'<p>Next review '+(earliest<=Date.now()?'is due now.':new Date(earliest).toLocaleString(undefined,{month:'short',day:'numeric',hour:'numeric',minute:'2-digit'})+'.')+'</p>':'';
    return '<article class="panel recap"><div class="recap-title"><div class="recall-score" style="--value:'+percent+'%"><b>'+percent+'%</b></div>'+
      '<div><span class="eyebrow">Session summary</span><h2>'+recalled+' of '+first.length+' recalled</h2>'+
      '<p>First-try accuracy · Hard, Good and Easy count as recalled.</p></div></div>'+
      '<div class="grade-counts">'+names.map((name,i)=>'<span class="rate-'+i+'"><b>'+first.filter(x=>x.grade===i).length+'</b> '+name+'</span>').join('')+'</div>'+
      recommendations(data)+dates+'<div class="actions">'+
      (weak?button('cards-retry','Practise '+weak+' weak '+(weak===1?'card':'cards'),'solid'):'')+
      button('cards-more','Next session',weak?'':'solid')+button('undo',icon('undo',17)+'Undo last rating','text')+
      (inStudyCategory()?button('gallery','Browse subtopics','text link'):'')+'</div></article>';
  }
  function inStudyCategory(){return !inPack()&&studyCatalog.byID.has(section);}
  function practise(){
    const missed=run.history.filter(x=>!x.entry.repeat&&x.grade<2).map(x=>x.entry.q);
    start('smart',amount,missed);
  }
  function end(){
    if(run?.progress){stop();run.closed=true;render();studio.move();}
  }
  function change(action,value){
    if(action==='undo'){undo();return true;}
    if(mode!=='cards')return false;
    switch(action){
      case 'rate':rate(+value);break;
      case 'cards-finish':end();break;
      case 'cards-retry':practise();break;
      case 'cards-more':if(topic==='Due now'&&!deck.some(due)){topic='All topics';reset();}else start();break;
      case 'cards-length':start(scope,+value);break;
      case 'cards-due':start('due');break;
      case 'shuffle':stop();shuffleRemaining();break;
      case 'prev':case 'next':jump(action==='prev'?-1:1);break;
      case 'hint':state().hint=!run.hint;render();break;
      case 'flip':if(!run?.closed&&state().queue.length){stop();flipped=!flipped;render();studio.move();}break;
      default:return false;
    }
    return true;
  }
  return {state,current,ratings,results,reset,count,due,log,streak,change,recommendations,captureQuiz,begin,start,
    get size(){return amount||StudyPrefs.round},get dueOnly(){return scope==='due'},
    get canUndo(){return mode==='quiz'?quizUndo?.session===session&&!!session:!!run?.history.length}};
})();
