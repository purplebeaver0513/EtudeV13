// Regenerate a round from its seed. Only the picks and the current position need saving.
const bigQuiz=(()=>{
  const gs=studyCatalog.byID.get('everything').cards, subjects=studyCatalog.categories;
  const topicCount=subjects.reduce((n,c)=>n+c.topics.length,0);
  const fmt=n=>n.toLocaleString('en-CA');
  const modes={
    topics:{name:'Every topic',count:topicCount+university.majors.length,desc:'One question from each of '+topicCount+' General Studies topics and '+university.majors.length+' majors.'},
    mix:{name:'Quick mix',count:100,desc:'All '+subjects.length+' subjects, the 19 trivia topics and all eight University Prep fields in one round.'},
    trivia:{name:'Everyday trivia',count:everyday.cards.length,desc:'All 19 trivia topics, from classic films to the periodic table.'},
    marathon:{name:'Every question',count:gs.length+100*university.majors.length,desc:'Every General Studies question and every University Prep prompt, shuffled together.'}
  };
  const prefix='big-quiz-v18-';
  const cache=new Map();
  let active='',list=[],game=null,confirming=false;
  function read(key){
    if(cache.has(key))return cache.get(key);
    const s=load(prefix+key,null);
    cache.set(key,s&&s.seed&&typeof s.picks==='string'&&s.picks.length<=modes[key].count?s:null);
    return cache.get(key);
  }
  function write(){
    cache.set(active,game);
    save(prefix+active,game);
  }
  function random(seed){
    let x=seed>>>0;
    return ()=>{x^=x<<13;x^=x>>>17;x^=x<<5;return (x>>>0)/4294967296;};
  }
  function mix(items,rng){
    const a=items.slice();
    for(let i=a.length-1;i>0;i--){
      const j=Math.floor(rng()*(i+1));
      [a[i],a[j]]=[a[j],a[i]];
    }
    return a;
  }
  function draw(key,seed){
    const rng=random(seed);
    if(key==='trivia')return mix(everyday.cards,rng);
    if(key==='marathon')return mix(gs.concat(university.majors.flatMap(m=>m.cards)),rng);
    const result=[],used=new Set();
    function take(pool){
      const eligible=pool.filter(q=>!used.has(q.id));
      const q=eligible[Math.floor(rng()*eligible.length)];
      if(q){result.push(q);used.add(q.id);}
    }
    if(key==='topics'){
      // Country park sets and the national parks shelves share card IDs.
      for(const c of subjects)for(const t of c.topics)take(c.cards.filter(q=>q.topic===t));
      for(const m of university.majors)take(m.cards);
    }else{
      for(const t of everyday.topics)take(everyday.cards.filter(q=>q.topic===t));
      for(const c of subjects)take(c.cards.filter(q=>!q.everyday));
      for(const f of university.fields)take(f.majors[Math.floor(rng()*f.majors.length)].cards);
      for(const c of mix(subjects,rng).slice(0,100-result.length))take(c.cards);
    }
    return mix(result,rng);
  }
  function current(){
    const q=list[game.i];
    // In matching questions, image numbers must always align with answer positions.
    if(q.road?.block===2){
      const order=mix([0,1,2,3],random((game.seed^Math.imul(game.i+1,0x9e3779b9))||1));
      const options=order.map((j,i)=>q.road.pole?q.options[i]:q.options[j].replace(/^Post [1-4]/,'Post '+(i+1)));
      return {...q,road:{...q.road,ids:order.map(i=>q.road.ids[i])},options,answer:options[order.indexOf(q.options.indexOf(q.answer))]};
    }
    return {...q,options:mix(q.options,random((game.seed^Math.imul(game.i+1,0x9e3779b9))||1))};
  }
  function preferred(){
    const k=load(prefix+'last','topics');
    return Object.hasOwn(modes,k)?k:'topics';
  }
  function tile(){
    const saved=read(preferred());
    const badge=saved&&!saved.done?'<span class="earned">'+fmt(saved.picks.length)+' answered</span>':'';
    return button('section:everything-quiz',
      '<span class="picture">'+everyday.art(0)+'</span><span class="category-name">Everything Quiz</span>'+
      '<span class="category-info">'+icon('shuffle',15)+'All subjects <i></i> 4 formats</span>'+badge+
      studio.progressBar(saved?.picks.length||0,saved?.length||modes.topics.count,'Questions answered'),
      'category');
  }
  function formats(){
    const art={topics:0,mix:13,trivia:1,marathon:16};
    const cards=Object.entries(modes).map(([key,m])=>{
      const saved=read(key);
      const action=!saved?'Start quiz':saved.done?'See results':'Resume · '+fmt(saved.i+1)+' / '+fmt(saved.length);
      return button('big:'+key,'<span class="picture">'+everyday.art(art[key])+'</span>'+
        '<span class="category-name">'+m.name+'</span>'+
        '<span class="bq-size">'+fmt(m.count)+' questions</span>'+
        '<span class="bq-description">'+esc(m.desc)+'</span><span class="category-info">'+icon(saved?.done?'check':'play',16)+action+'</span>'+
        studio.progressBar(saved?.picks.length||0,saved?.length||m.count,'Questions answered'),'category');
    }).join('');
    app.innerHTML='<div class="gallery bq-formats">'+
      button('section:studies',icon('grid',16)+'Browse categories','text link browse-back')+
      '<div class="directory-head"><div><h1>Everything Quiz</h1><p>Choose a format. Each quiz is untimed and saves your place on this device.</p></div></div>'+
      '<div class="study-grid">'+cards+'</div></div>';
  }
  function open(k,fresh=false,missed=null){
    if(!Object.hasOwn(modes,k))k='topics';
    const old=fresh?null:read(k);
    active=k;confirming=false;
    const seed=old?.seed||(missed&&game.seed)||1+Math.floor(Math.random()*4294967294);
    const filter=old?.filter||missed;
    list=draw(k,seed);
    if(filter){
      const allowed=new Set(filter);
      list=list.filter(q=>allowed.has(q.id));
    }
    game=old||{seed,length:list.length,filter,score:0,i:0,picks:'',done:false};
    save(prefix+'last',active);
    write();
    if(section!=='big-quiz')chooseSection('big-quiz');
    else{render();focusPage();}
  }
  function topicLabel(q){
    if(q.prep)return studyCatalog.byID.get(q.origin).name;
    return q.sourceTopic||q.topic;
  }
  function results(){
    const weak=new Map(),missed=[];
    list.forEach((q,i)=>{
      if(game.picks[i]<'4')return;
      missed.push(q.id);
      const label=topicLabel(q);
      weak.set(label,(weak.get(label)||0)+1);
    });
    const top=[...weak].sort((a,b)=>b[1]-a[1]).slice(0,5);
    return '<article class="panel bq-results">'+everyday.art(0)+'<p class="eyebrow">Everything Quiz · '+(game.filter?'Review':modes[active].name)+'</p>'+
      '<h1>'+Math.round(game.score*100/list.length)+'% correct</h1><p>'+fmt(game.score)+' of '+fmt(list.length)+' correct'+(missed.length?' · '+fmt(missed.length)+' to review':' · Perfect round!')+'</p>'+
      (top.length?'<h2>Review next</h2><ul>'+top.map(([label,n])=>'<li>'+esc(label)+' <b>'+n+' missed</b></li>').join('')+'</ul>':'')+
      '<div class="bq-actions">'+(missed.length?button('big:retry','Retry missed questions','solid'):'')+
      button('big:fresh','New full round',missed.length?'':'solid')+button('section:studies','All topics','text link')+'</div></article>';
  }
  function render(){
    if(!game){open(preferred());return;}
    if(game.done){app.innerHTML=results();return;}
    const q=current(),answered=game.picks.length>game.i,pick=Number(game.picks[game.i])%4;
    const correct=answered&&q.options[pick]===q.answer;
    const opts=choices({i:0,list:[q],answers:answered?[q.options[pick]]:[]},answered);
    const content=q.everyday?everyday.quiz(q,opts):q.road?roadQuiz(q,opts,false,answered):
      q.gameInfo?videoGames.quiz(q,opts,false):questionHeading(q)+opts;
    app.innerHTML='<div class="bq-wrap"><div class="bq-head"><h1>Everything Quiz</h1>'+
      button('section:studies','Save &amp; exit','')+'</div>'+
      '<article class="panel exercise bq-game"><div class="bq-meta"><span>'+esc(game.filter?'Review':modes[active].name)+' · '+fmt(game.i+1)+' of '+fmt(list.length)+'</span><span>'+fmt(game.score)+' correct</span></div>'+
      progress(game.picks.length,list.length)+'<div class="eyebrow">'+esc(topicLabel(q))+'</div>'+content+
      (answered?'<div role="status" class="feedback '+(correct?'positive':'negative')+'"><strong>'+(correct?'✓ Correct!':'Correct answer · '+esc(q.answer))+'</strong><p>'+esc(q.explanation)+'</p>'+source(q)+'</div>'+advanceControl(game.i===list.length-1):'<p class="bq-key">Choose an answer or press 1–4</p>')+
      '</article><div class="bq-bottom"><p>'+esc(game.filter?'Another pass through your missed questions.':modes[active].desc)+'</p>'+
      (confirming?'<div class="bq-actions"><span>Replace this round?</span>'+button('big:fresh','Restart')+button('big:cancel','Cancel')+'</div>':button('big:confirm','Restart','text'))+'</div></div>';
  }
  function act(value){
    if(section==='everything-quiz'&&Object.hasOwn(modes,value)){open(value);return;}
    if(section!=='big-quiz'||!game)return;
    if(value==='fresh'){open(active,true);return;}
    if(game.done){
      if(value==='retry')open(active,true,list.filter((q,i)=>game.picks[i]>='4').map(q=>q.id));
      return;
    }
    if(value==='confirm'||value==='cancel'){confirming=value==='confirm';render();return;}
    confirming=false;
    if(value==='next'){
      if(game.picks.length<=game.i)return;
      if(game.i+1===list.length)game.done=true;
      else game.i++;
      write();render();focusPage();return;
    }
    if(!/^[0-3]$/.test(value)||game.picks.length>game.i)return;
    const q=current(),correct=q.options[+value]===q.answer;
    // One character stores both the chosen index and the result.
    game.picks+=String(+value+(correct?0:4));
    if(correct)game.score++;
    write();rememberGrade(q,correct);
    StudyPrefs.play(correct?'right':'wrong');
    render();
    app.querySelector('.advance-control button')?.focus({preventScroll:true});
    app.querySelector('.advance-control')?.scrollIntoView({block:'nearest'});
  }
  function keys(e){
    if(!game||game.done||StudyPrefs.isOpen||modal.open||e.ctrlKey||e.metaKey||e.altKey||e.repeat||e.target.closest('input,textarea,select,a,summary'))return;
    if(game.picks.length===game.i&&/^[1-4]$/.test(e.key)){e.preventDefault();act(String(+e.key-1));}
    else if(game.picks.length>game.i&&['Enter','ArrowRight',' '].includes(e.key)&&
      !(e.target.closest('button')&&!e.target.closest('.advance-control'))){e.preventDefault();act('next');}
  }
  return {tile,formats,render,act,keys,draw};
})();
