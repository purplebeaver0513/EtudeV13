// Difficulty is relative to a subject. Cards keep their original progress keys.
const studyLevels=(()=>{
  const labels=['Easy','Medium','Hard','Expert','Master','Grandmaster','Purplebeaver'];
  const limits=labels.map(name=>name==='Purplebeaver'?7:0);
  const notes=['Core facts','Familiar details','Specific facts','In-depth knowledge','Specialist topics','Rare details','Toughest questions'];
  const description=i=>notes[i]+' · '+(limits[i]?limits[i]+'s per question':'Untimed');
  const bands=new Map(),scores=new Map();
  function score(q){
    // For equal ratings, distinguish questions with similar choices or exact
    // dates. Keep each tie-breaker small enough to preserve the editorial order.
    const rating=window.ETUDE_DIFFICULTY[q.id]??4;
    const words=new Set(studyCatalog.normalize(q.answer).split(' ').filter(w=>w.length>2));
    const similar=q.options.filter(a=>a!==q.answer&&studyCatalog.normalize(a).split(' ').some(w=>words.has(w))).length;
    const dates=q.options.every(a=>/^\d{3,4}$/.test(a));
    return rating+(window.etudeSubjects.hard.has(q.id)?0.07:0)+(dates?0.03:0)+Math.min(similar,3)*0.01;
  }
  function distribute(cards,destination){
    const sorted=cards.map(q=>({q,score:scores.get(q.id)??score(q)}))
      .sort((a,b)=>a.score-b.score||a.q.prompt.localeCompare(b.q.prompt)||a.q.answer.localeCompare(b.q.answer));
    sorted.forEach(({q},i)=>{
      const band=sorted.length<7?Math.round(6*i/Math.max(1,sorted.length-1)):Math.floor(7*i/sorted.length);
      destination.set(q.id,band);
    });
    return destination;
  }
  for(const c of studyCatalog.categories){
    // Shared park cards get their level in National Parks, including in Everything.
    const own=c.cards.filter(q=>c.id==='parks'||!q.id.startsWith('park-'));
    for(const q of own)scores.set(q.id,score(q));
    distribute(own,bands);
  }
  let interval=0,deadline=0,active='';
  const prefs=Object.create(null);
  function level(id){
    if(!studyCatalog.byID.has(id))return 0;
    if(prefs[id]===undefined){
      const n=load('level:'+id,0);
      prefs[id]=Number.isInteger(n)&&n>=0&&n<7?n:0;
    }
    return prefs[id];
  }
  function order(cards,id,round=false){
    const subject=studyCatalog.byID.get(id);
    if(!subject||cards.length<2)return cards;
    const target=level(id);
    // Subtopics, saved cards and search results can all lie in the same band
    // in the full subject. Rank that selection locally without changing the test.
    const grades=cards.length<subject.cards.length?distribute(cards,new Map()):bands;
    const sampled=cards.map(q=>({
      q,dist:Math.abs((grades.get(q.id)??target)-target),seen:round?record(q).seenAt||0:0
    }));
    return sampled.sort((a,b)=>a.dist-b.dist||a.seen-b.seen).map(a=>a.q);
  }
  function seconds(id){return limits[level(id)];}
  function change(n){
    if(!Number.isInteger(n)||n<0||n>6||!studyCatalog.byID.has(section)||session&&!session.result&&(session.kind!=='quiz'||session.answers.length>0||seconds(section)>0))return;
    prefs[section]=n;save('level:'+section,n);
    if(inGallery)displayGallery();else reset();
    app.querySelector('.choose-level summary')?.focus({preventScroll:true});
  }
  function ready(){
    const n=level(section);
    return '<div class="panel setup"><div><span class="tag">'+esc(topicName())+'</span><h2>'+labels[n]+' round</h2><p>'+Math.min(StudyPrefs.round,deck.length)+' questions · '+limits[n]+' seconds each</p><p>Choose before the clock runs out. Read the explanation before moving on.</p>'+button('timed-quiz','Start round','solid')+'</div><div class="art '+studyCatalog.byID.get(section).art+'"></div></div>';
  }
  function focus(){app.querySelector('#activity .exercise')?.scrollIntoView({block:'nearest'});}
  function stop(){clearInterval(interval);interval=0;deadline=0;active='';}
  function remaining(){return Math.max(0,deadline-Date.now());}
  function clock(){
    const el=document.getElementById('round-clock');
    if(!el||session?.kind!=='quiz'||session.result||session.answers[session.i]!==undefined||!seconds(section)){stop();return;}
    clearInterval(interval);
    const key=session.list[session.i].id;
    if(active!==key){active=key;deadline=Date.now()+seconds(section)*1000;}
    countdown.follow('round-clock',seconds(section)*1000,deadline);
    function tick(){
      if(!el.isConnected){clearInterval(interval);return;}
      if(!remaining())answer(-1);
    }
    interval=setInterval(tick,100);tick();
  }
  return {labels,limits,description,change,ready,order,level,seconds,focus,clock,stop,remaining,band:q=>bands.get(q.id)};
})();
