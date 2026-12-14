// A compact study workspace. The illustrated gallery and search stay on the browse route.
const studio=(()=>{
  let focus=false,drawer=false,collapsed,filter='',shelfGroup='',bandKey='',scroll=0;
  const active=()=>!inGallery&&!['studies','challenge'].includes(section)&&!(section==='learn'&&['new','All topics'].includes(topic));
  const details=(label,body,cl='')=>'<details class="study-menu '+cl+'"><summary>'+label+icon('down',15)+'</summary><div class="menu-body">'+body+'</div></details>';
  const pick=(action,label,selected,ic,note='')=>button(action,(ic?icon(ic,17):'')+'<span>'+esc(label)+(note?'<small>'+esc(note)+'</small>':'')+'</span>'+(selected?icon('check',17):''),'text menu-item',selected?'aria-current="true"':'');
  const progressBar=(known,total,description='Cards mastered')=>'<span class="topic-track" role="progressbar" aria-label="'+description+'"  aria-valuemin="0" aria-valuenow="'+known+'" aria-valuemax="'+Math.max(1,total)+'"><i style="width:'+100*known/Math.max(total,1)+'%"></i></span>';
  function daily(){
    const days=review.streak();
    return '<span class="daily" title="Rate a card or answer a question each day to keep your streak">'+icon('flame',18)+'<b>'+days+'</b><span>-day streak</span></span>';
  }
  function modeMenu(){
    return details(icon(mode,18)+modes[mode],Object.entries(modes).map(([key,name])=>pick('mode:'+key,name,mode===key,key)).join(''),'choose-mode');
  }
  function levelMenu(){
    if(!studyCatalog.byID.has(section))return '';
    const index=studyLevels.level(section), labels=studyLevels.labels;
    const busy=session&&!session.result&&(session.kind!=='quiz'||session.answers.length>0||studyLevels.seconds(section)>0);
    return details((inGallery?'Difficulty ':'')+'<i class="difficulty-dot tone-'+index+'"></i>'+labels[index],busy?'<p>Finish this round or return to subtopics to change difficulty.</p>':
      labels.map((label,i)=>pick('level:'+i,label,index===i,'',studyLevels.description(i))).join(''),'choose-level');
  }
  function options(){
    const activeSet=sets.some(s=>s.id===topic);
    let contents=mode==='cards'&&deck.length?'<div class="menu-label">Cards per session</div><div class="lengths">'+[5,10,20,50,-1].map(n=>button('cards-length:'+n,n===-1?'All':n,'text','aria-pressed="'+(review.size===n)+'"')).join('')+'</div>':'';
    if(mode==='cards'&&deck.length&&!review.state().closed){
      if(review.count(deck)&&!review.state().progress&&!review.dueOnly)contents+=pick('cards-due','Review due cards',false,'clock');
      contents+=pick('shuffle','Shuffle remaining',false,'shuffle');
      if(review.state().progress)contents+=pick('cards-finish','Finish session',false,'check');
    }
    if(isGeography()){
      const arr=section==='flags'?['Mixed','Name the country','Pick the flag']:['Mixed','Name the capital','Name the country'];
      contents+='<div class="menu-label">Question type</div>'+['mixed','forward','reverse'].map((k,i)=>pick('direction:'+k,arr[i],direction===k)).join('');
    }
    if(window.STUDY_READING[section]?.length||section==='parks')contents+=pick('reading','Further reading',false,'book');
    if(section==='canada')contents+='<a class="menu-item" href="./study/canada.pdf" target="_blank" rel="noopener">'+icon('book',17)+'Study guide</a>';
    if(!session||session.result)contents+=pick('expand','Create a related set',false,'spark');
    if(activeSet)contents+=pick('remove','Remove this set',false,'close');
    contents+=pick('settings','Settings',false,'settings');
    return '<details class="study-menu more-menu"><summary aria-label="Study options" title="Study options">'+icon('dots',21)+'</summary><div class="menu-body">'+contents+'</div></details>';
  }
  function breadcrumbs(){
    const custom=section==='learn';
    const levels=custom?button('section:learn','Learn anything','crumb text'):button('section:studies',icon('grid',15)+'General Studies','crumb home-crumb text')+icon('next',14)+button('gallery',esc(pageTitle()),'crumb text');
    return '<div class="study-path"><div class="breadcrumbs" aria-label="Study breadcrumb">'+levels+icon('next',14)+'<h1 title="'+esc(topicName())+'">'+esc(topicName())+'</h1></div>'+
      '<div class="study-meta">'+daily()+button('focus',icon('focus',17)+'Focus','text focus-start','title="Focus mode (F)"')+'</div></div>';
  }
  function shelf(){
    const item=studyCatalog.byID.get(section),all=allCards(),cards=directionCards(all);
    const groups=item?gallerySections(item,all):[];
    const options=[['','All subjects'],...groups.filter(g=>g.id!=='personal').map(g=>[g.id,g.label])];
    const choices=options.length>2?details(esc(options.find(a=>a[0]===shelfGroup)?.[1]||'All subjects'),options.map(([id,name])=>pick('shelf:'+id,name,shelfGroup)).join(''),'shelf-choose'):'';
    const saved=all.filter(q=>record(q).saved),later=all.filter(q=>record(q).review),due=all.filter(review.due);
    const entry=(id,title,rows,ic)=>{
      const completed=rows.reduce((n,q)=>n+Number(!!record(q).known),0);
      return button('filter:'+id,'<span class="topic-line">'+(ic?icon(ic,16):'')+'<span>'+esc(title)+'</span><small>'+completed+'/'+rows.length+'</small></span>'+progressBar(completed,rows.length),
        'side-topic text'+(topic===id?' selected-topic':''),'data-needle="'+esc(studyCatalog.normalize(title))+'"'+(topic===id?' aria-current="true"':''));
    };
    const pinned=(key,name,ic,rows)=>button('filter:'+key,icon(ic,16)+name+'<small>'+rows.length+'</small>','pin-topic text'+(topic===key?' selected-topic':''),rows.length?'':'disabled');
    const custom=sets.filter(s=>s.section===section);
    const list=groups.filter(g=>g.id!=='personal'&&(!shelfGroup||g.id===shelfGroup)).map(g=>{
      const body=g.items.filter(r=>r.id!=='All topics').map(r=>entry(r.id,r.label,
        r.id.startsWith('~')?r.cards:directionCards(r.cards),r.id.startsWith('@')?'grid':'')).join('');
      return body?'<div class="shelf-section">'+(!shelfGroup&&g.id!=='main'?'<h3>'+esc(g.label)+'</h3>':'')+body+'</div>':'';
    }).join('');
    return '<aside class="topic-shelf" aria-label="Topics" id="topic-shelf"><div class="shelf-head"><h2>Topics</h2>'+tool('collapse','sidebar','Collapse topics')+'</div>'+choices+
      '<div class="shelf-search">'+icon('search',16)+'<input type="search" id="find-topic" aria-label="Find a topic" placeholder="Find a topic" value="'+esc(filter)+'"></div>'+
      '<div class="shelf-list">'+entry('All topics','All topics',cards,'grid')+list+
      (custom.length?'<div class="shelf-section"><h3>Your sets</h3>'+custom.map(s=>entry(s.id,s.title,s.cards,'spark')).join('')+'</div>':'')+
      '<p class="no-topics" hidden>No matching topics</p></div>'+
      '<div class="shelf-foot">'+pinned('Due now','Due now','clock',due)+pinned('Saved','Saved','bookmark',saved)+pinned('Review later','Review later','history',later)+'</div></aside>';
  }
  function bar(){
    const s=mode==='cards'&&deck.length?review.state():null;
    const reviewCount=review.count(deck);
    return '<div class="study-bar">'+button('sidebar',icon('sidebar',18)+'Topics','text show-shelf','aria-label="Topics" aria-controls="topic-shelf"')+modeMenu()+levelMenu()+
      '<div class="bar-tail">'+(s&&reviewCount&&!s.closed&&!s.progress&&!review.dueOnly?button('cards-due',icon('clock',16)+reviewCount+' due','text due-now'):'')+
      (s?.progress&&!s.closed?button('cards-finish','Finish session','text finish-now'):'')+options()+'</div></div>';
  }
  function frame(){
    collapsed??=load('compact-shelf',false);
    if(bandKey!==section){shelfGroup='';filter='';scroll=0;bandKey=section;}
    const body=activity();
    app.innerHTML='<div class="study-frame'+(collapsed?' is-collapsed':'')+(focus?' is-focused':'')+(drawer?' has-drawer':'')+'">'+
      '<div class="focus-return">'+button('focus',icon('shrink',17)+'Exit focus','text','title="Exit focus (Esc)"')+'</div>'+
      breadcrumbs()+'<div class="study-layout">'+shelf()+
      '<div class="drawer-shade" data-do="sidebar"></div><div class="study-center">'+bar()+
      (review.canUndo&&mode==='quiz'?button('undo',icon('undo',16)+'Undo answer','text quiz-undo'):'')+
      '<div id="activity" aria-live="polite">'+body+'</div></div></div></div>';
    applyFilter();
    const list=app.querySelector('.shelf-list');
    if(list){
      list.scrollTop=scroll;
      const selected=list.querySelector('.selected-topic');
      if(selected&&selected.offsetTop>list.clientHeight+list.scrollTop)list.scrollTop=selected.offsetTop-32;
      list.addEventListener('scroll',()=>{if(list.isConnected)scroll=list.scrollTop;});
    }
    studyLevels.clock();
  }
  function applyFilter(){
    const words=studyCatalog.normalize(filter).split(' ');
    let any=false;
    for(const b of app.querySelectorAll('[data-needle]')){
      b.hidden=!words.every(w=>b.dataset.needle.includes(w));
      if(!b.hidden)any=true;
    }
    for(const g of app.querySelectorAll('.shelf-section'))g.hidden=!g.querySelector('[data-needle]:not([hidden])');
    const msg=app.querySelector('.no-topics');if(msg)msg.hidden=any;
  }
  function move(){
    const el=app.querySelector('.focus-card,.recap');
    if(!el?.getBoundingClientRect)return;
    const r=el.getBoundingClientRect();
    if(r.top<0||r.top>window.innerHeight*.44)el.scrollIntoView({block:'start'});
  }
  function setFocus(value){
    focus=value;drawer=false;
    if(inPack())packConnector.focus(value);
    document.body?.classList.toggle('studying-only',value);
    const f=app.querySelector('.study-frame');f?.classList.toggle('is-focused',value);
    f?.classList.remove('has-drawer');
    if(f&&!inPack()){f.querySelector('.study-center').inert=false;f.querySelector('.topic-shelf').inert=false;}
    window.scrollTo(0,0);
  }
  function leave(){
    drawer=false;focus=false;filter='';scroll=0;bandKey='';
    document.body?.classList.remove('studying-only');
  }
  window.addEventListener('resize',()=>{
    if(!drawer||window.matchMedia('(max-width: 940px)').matches)return;
    drawer=false;const f=app.querySelector('.study-frame');
    if(f){f.classList.remove('has-drawer');f.querySelector('.study-center').inert=false;f.querySelector('.topic-shelf').inert=false;}
  });
  function toggle(){
    const f=app.querySelector('.study-frame');
    if(window.matchMedia('(max-width: 940px)').matches){
      drawer=!drawer;f.classList.toggle('has-drawer',drawer);
      f.querySelector('.topic-shelf').inert=!drawer;
      f.querySelector('.study-center').inert=drawer;
      f.querySelector(drawer?'#find-topic':'.show-shelf')?.focus({preventScroll:true});
    }else{
      collapsed=!collapsed;save('compact-shelf',collapsed);
      f.classList.toggle('is-collapsed',collapsed);
      f.querySelector(collapsed?'.show-shelf':'.shelf-head button')?.focus({preventScroll:true});
    }
  }
  function act(a,v){
    if(a==='sidebar'){toggle();return true;}
    if(a==='focus'){setFocus(!focus);return true;}
    if(a==='shelf'){
      shelfGroup=v;filter='';scroll=0;
      const old=app.querySelector('.topic-shelf');old.outerHTML=shelf();
      app.querySelector('.shelf-choose summary')?.focus({preventScroll:true});
      return true;
    }
    if(a==='filter'){
      drawer=false;scroll=0;filter='';
      if(v.startsWith('~')){handle('study:'+v);return true;}
      if(section==='learn'&&v==='All topics'){handle('section:learn');return true;}

    }
    return false;
  }
  function answerButtons(q){
    return '<section class="coach-row" aria-label="Study help">'+coach.actions(q)+'</section>';
  }
  function cards(){
    const r=review.state();
    if(r.closed)return review.results();
    if(!r.queue.length)return '<div class="panel centre"><h2>You’re caught up</h2>'+button('cards-more','Study other cards','solid')+'</div>';
    const entry=r.queue[r.index],q=entry.q;
    const content=flipped?'<div class="eyebrow">Answer</div><h2>'+esc(q.answer)+'</h2><p>'+esc(q.explanation)+'</p>'+source(q):
      '<div class="eyebrow">'+(entry.repeat?'Try again':review.due(q)?'Due for review':'Question')+'</div><h2>'+esc(q.caption||q.prompt)+'</h2>'+
      (r.hint?'<div class="card-hint">'+icon('idea',17)+'<span>'+esc(coach.hint(q))+'</span></div>':'')+
      '<div class="face-actions">'+button('flip','Show answer <kbd>Space</kbd>','solid reveal')+
      button('hint',icon('idea',17)+(r.hint?'Hide hint':'Hint'),'text hint-btn','aria-pressed="'+r.hint+'"')+'</div>';
    const bottom=flipped?entry.done?'<div class="rated-note">Rated '+['Again','Hard','Good','Easy'][entry.grade]+'. '+button('next','Continue','text link')+'</div>':
      '<div class="rate-question">How well did you remember?</div>'+review.ratings(q):'';
    return '<article class="focus-card panel '+(flipped?'is-answer':'is-question')+'"><div class="card-utilities"><div class="card-topic">'+icon('cards',17)+'<span>'+esc(q.era||q.topic)+'</span></div><div class="row">'+
      tool('volume','listen','Read aloud')+(inPack()?'':tool('bookmark','save',record(q).saved?'Remove bookmark':'Bookmark',record(q).saved))+'</div></div>'+
      '<div class="card-scene"><div class="card-copy">'+content+'</div><div class="card-art">'+cardPicture(q,flipped)+'</div></div>'+
      bottom+'<div class="session-meter"><div class="meter-caption"><span>Card '+(r.index+1)+' of '+r.queue.length+'</span><span>'+r.progress+' reviewed</span></div>'+progressBar(r.progress,r.queue.length,'Reviewed this session')+'</div></article>'+
      '<div class="card-controls">'+button('prev',icon('prev',17)+'Previous','text')+
      '<div class="center-controls">'+button('undo',icon('undo',17)+'Undo','text','title="Undo last rating (U)"'+(review.canUndo?'':' disabled'))+
      (flipped?button('flip',icon('flip',17)+'Question','text'):tool('shuffle','shuffle','Shuffle remaining cards'))+'</div>'+
      button('next','Next'+icon('next',17),'text')+'</div>'+
      (flipped?answerButtons(q):'')+
      '<div class="key-legend"><span><kbd>Space</kbd> Reveal</span><span><kbd>1</kbd>–<kbd>4</kbd> Rate</span><span><kbd>←</kbd> <kbd>→</kbd> Navigate</span><span><kbd>F</kbd> Focus</span></div>';
  }
  document.addEventListener('input',e=>{if(e.target.id==='find-topic'){filter=e.target.value;applyFilter();}});
  document.addEventListener('click',e=>{
    const keep=e.target.closest('summary')?.parentElement;
    for(const el of app.querySelectorAll('.study-menu[open]'))if(el!==keep)el.open=false;
  },true);
  document.addEventListener('keydown',e=>{
    if(!active()||e.key!=='Escape'||StudyPrefs.isOpen||modal.open)return;
    const menu=app.querySelector('.study-menu[open]');
    if(menu?.open){menu.open=false;menu.querySelector('summary')?.focus();}
    else if(drawer)toggle();else if(focus)setFocus(false);
  });
  return {frame,cards,levelMenu,progressBar,act,leave,move,daily,active,answerButtons,get focused(){return focus;},get drawer(){return drawer;}};
})();
