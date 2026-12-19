// Each biography owns 30 cards. The identification clues have their own
// topic so the lesson title and the mixed quiz never give away a name.
const biographies=(()=>{
  const people=window.ETUDE_PEOPLE;
  const mystery='Who am I?', topics=[...people.map(p=>p.name),mystery];
  const fields=['Canadian music','Global hitmakers','Classical composers','Inventors & scientists','Business & technology','Rulers & U.S. presidents','Canadian prime ministers','Ancient & early modern philosophy','Modern philosophy'];
  const aliases={12:'Ye',22:'Fredric Chopin Fryderyk Szopen',26:'Rachmaninov Rachmanioff Sergei Rakhmaninov',37:'Carl Benz',63:'Octavian',84:'Lao Tzu',92:'Soren Kierkegaard'};
  const field=id=>id<=20?([1,3,7,14,15,16,17,18,19,20].includes(id)?0:1):id<=28?2:id<=46?3:id<=61?4:id<=71?5:id<=79?6:id<=89?7:8;
  const cards=[], byProfile=new Map();
  const chapters=[
    {key:'essentials',label:'Essentials',symbol:'book'},
    {key:'origins',label:'Early life & influences',symbol:'sun'},
    {key:'turns',label:'Turning points & achievements',symbol:'history'},
    {key:'legacy',label:'Contributions & legacy',symbol:'stars'}
  ];
  const ranks=[1,2,3,4,5,6,1,2,3,4,5,6,7,7,1,2,3,3,4,5,6,7,7];
  function chapterTitle(part,id){
    return id===16&&part.key==='origins'?'Formation & influences':part.label;
  }
  function validPart(name,part){
    if(!people.some(p=>p.name===name))return '';
    return part==='full'||chapters.some(c=>c.key===part)?part:'';
  }
  const tidy=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/ø/g,'o').replace(/ł/g,'l').replace(/[’'.]/g,'').replace(/[^a-z0-9]+/g,' ').trim();
  const byID=new Map(), index=new Map();
  for(const p of people){
    const n=p.id, group=field(n);
    const key=[p.name,p.full,aliases[n]||''].join(' ');
    byID.set(n,p);
    byProfile.set(n,[]);
    index.set(n,tidy([key,fields[group],p.role,p.short,p.place,p.base,p.story.join(' '),p.deep.map(r=>r[0]+' '+r[1]+' '+r[5]).join(' ')].join(' ')));
    const peers=people.filter(x=>x.id!==n&&field(x.id)===group);
    const options=(col,others=peers)=>{
      const values=[p[col]];
      for(const x of [...others,...people]){
        if(!values.some(v=>v.split(',')[0]===x[col].split(',')[0]))values.push(x[col]);
        if(values.length===4)break;
      }
      return values;
    };
    const near=[...peers.slice(n%peers.length),...peers.slice(0,n%peers.length)];
    function make(i,rank,row,topic=p.name,part=0){
      const [prompt,answer,b,c,d,explanation]=row;
      const id=(part?'life24-':'life23-')+n+'-'+i;
      const card={id,origin:'people',bio:n,topic,rank,prompt,answer,options:[answer,b,c,d],explanation,part:topic===mystery?'identity':chapters[part].key};
      cards.push(card);
      if(topic!==mystery)byProfile.get(n).push(card);
    }
    p.quiz.forEach((row,i)=>make(i+1,[1,2,3,5,6][i],row));
    let dates=options('born',near);
    if(n===16)dates=['1995','1989','1998','2001'];
    if(n===62)dates=[p.born,...['Early 11th','Late 12th','Early 15th'].map(x=>x+' century, exact date unknown')];
    if(n===84)dates=[p.born,...['10th century BCE','2nd century BCE','3rd century CE'].map(x=>'Unknown, traditionally '+x)];
    if(n===29)dates=[p.born,'c. 475 BCE','c. 385 BCE','c. 125 BCE'];
    if(n===30)dates=[p.born,'c. 1280','c. 1490','c. 1530'];
    const location=options('place',near);
    // Exclude London neighbourhoods as alternatives for other London births.
    if([33,34,46].includes(n))location.splice(0,4,p.place,'Edinburgh, Scotland','Cambridge, England','York, England');
    if(n===58)location.splice(0,4,'Taiwan','Singapore','Canada','Malaysia');
    if(n===62)location.splice(0,4,'West Africa','East Africa','Central Asia','Southern Europe');
    if(n===84)location.splice(0,4,'State of Chu','State of Qin','State of Zhao','State of Han');
    if(n===16)location.splice(0,4,p.place,'Red Deer, Alberta, Canada','Kelowna, British Columbia, Canada','Kingston, Ontario, Canada');
    const when=n===16?'When did Nickelback form?':n===22?'Which birth date did Frédéric Chopin’s family observe?':n===84?'When does tradition place Laozi’s birth?':n===62?'What is known about Mansa Musa’s birth date?':'When was '+p.name+' born?';
    const where=n===16?'Where did Nickelback form?':n===62?'In which region was Mansa Musa likely born?':n===84?'Which state is traditionally associated with Laozi’s birth?':n===58?'On which island was Jensen Huang born?':n===81?'Which places have been proposed as Plato’s birthplace?':'Where was '+p.name+' born?';
    const fact=(n===16?'Band formed':/disputed|tradition|unknown|probably|^c\.|family date/i.test(p.born+' '+p.place)?'Historical accounts':'Born')+' · '+p.born+' · '+p.place+'.';
    make(6,4,[where,...location,fact]);
    make(7,7,[when,...dates,fact]);
    make(8,1+((n-1)%7),['Who am I? '+p.clue,...options('name',near),p.short],mystery);
    p.deep.forEach((row,i)=>make(i+1,ranks[i],row,p.name,i<6?1:i<14?2:3));
  }
  const art=id=>'<span aria-hidden="true" class="bio-art sheet-'+Math.floor(id/25)+'" style="--x:'+id%5*25+'%;--y:'+Math.floor(id%25/5)*25+'%"></span>';
  function quiz(q,opts){return '<div class="ev-stage bio-stage">'+art(q.bio)+'<h2>'+esc(q.prompt)+'</h2></div>'+opts;}
  function reference(q){return '<a class="simple" href="./index.html?app=people&amp;person='+q.bio+'" target="_blank" rel="noopener">'+icon('book',16)+'Read the biography ↗</a>';}
  const favKey='people:reading-list';
  let selected=0,query='',filter=-1,onlySaved=false,library=false;
  function saved(){
    const ids=load(favKey,[]);
    return new Set(Array.isArray(ids)?ids:[]);
  }
  function matching(value=query){
    const tokens=tidy(value).split(' ').filter(Boolean),bookmarks=saved();
    return people.filter(p=>(!onlySaved||bookmarks.has(p.id))&&(filter<0||filter===field(p.id))&&tokens.every(t=>(' '+index.get(p.id)).includes(' '+t)));
  }
  function findName(terms){
    return people.find(p=>{
      const words=tidy([p.name,p.full,aliases[p.id]||''].join(' ')).split(' ');
      return terms.every(t=>words.some(w=>w.startsWith(t)));
    });
  }
  function enter(value=''){
    selected=0;filter=-1;onlySaved=library=false;query='';
    if(value&&matching(value).length)query=value;
  }
  function restore(id){selected=byID.has(+id)?+id:0;library=false;}
  function bookmark(p){
    const on=saved().has(p.id);
    return button('bio:save-'+p.id,icon('bookmark',18,on)+(on?'Saved':'Save profile'),'bio-save text','aria-pressed="'+on+'"');
  }
  function breadcrumb(p){
    return '<div class="bio-nav">'+button('section:studies',icon('grid',16)+'General Studies','text link')+icon('next',14)+
      (p||library?button('bio:back','People &amp; Biographies','text link'):'<span>People &amp; Biographies</span>')+
      '<div class="bio-tools">'+(p?bookmark(p):'')+studio.levelMenu()+'</div></div>';
  }
  function progressFor(p){
    const qs=byProfile.get(p.id),known=qs.filter(q=>record(q).known).length;
    return '<div class="bio-progress"><span>'+known+' / '+qs.length+' mastered</span>'+studio.progressBar(known,qs.length)+'</div>';
  }
  function tile(p){
    return button('bio:open-'+p.id,art(p.id)+'<span class="bio-meta">'+esc(fields[field(p.id)])+'</span><strong>'+esc(p.name)+'</strong><span class="bio-role">'+esc(p.role)+'</span>'+progressFor(p),'bio-card');
  }
  function refresh(){
    const rows=matching();
    document.getElementById('bio-list').innerHTML=rows.length?rows.map(tile).join(''):'<div class="panel"><h2>'+(onlySaved?'No saved profiles match':'No profiles match')+'</h2><p>'+(onlySaved?'Open a profile and select Save profile.':'Try a different name or field.')+'</p>'+button('bio:reset','Show all profiles','text link')+'</div>';
    const count=rows.reduce((n,p)=>n+byProfile.get(p.id).length,0);
    document.getElementById('bio-count').textContent=rows.length+(rows.length===1?' profile':' profiles')+' · '+count.toLocaleString('en-CA')+' questions + '+rows.length+(rows.length===1?' clue':' clues');
    document.getElementById('bio-start').innerHTML=rows.length?button('bio:mix',icon('shuffle',17)+(rows.length===people.length?'Quiz all':'Quiz selection'),'solid')+button('bio:guess',icon('person',18)+'Who am I?','',rows.length===1?'disabled title="Select at least two profiles"':''):'';
  }
  function directory(){
    app.innerHTML='<section class="bio">'+breadcrumb()+
      '<div class="bio-head"><div><h1>People &amp; Biographies</h1><p>Study 30 questions per profile or identify someone from a single clue.</p></div><div id="bio-start"></div></div>'+
      '<div class="bio-filters"><label>'+icon('search',19)+'<input type="search" id="topic-search" maxlength="100" placeholder="Search names, places or works" aria-label="Search profiles" value="'+esc(query)+'"></label>'+
      '<select id="bio-field" aria-label="Filter by field"><option value="-1">All fields</option>'+fields.map((f,i)=>'<option value="'+i+'" '+(filter===i?'selected':'')+'>'+esc(f)+'</option>').join('')+'</select>'+
      button('bio:saved',icon('bookmark',16,onlySaved)+'Saved'+(saved().size?' · '+saved().size:''),onlySaved?'solid':'','aria-pressed="'+onlySaved+'"')+
      button('bio:reset','Reset','text link')+'</div>'+
      '<div class="bio-count"><span id="bio-count" role="status"></span>'+button('bio:library',icon('cards',17)+'Study sets & review','text link')+'</div>'+
      '<div class="bio-list" id="bio-list"></div></section>';
    document.getElementById('topic-search').oninput=e=>{query=e.target.value;refresh();};
    document.getElementById('bio-field').onchange=e=>{filter=+e.target.value;refresh();};
    refresh();
  }
  function guide(p){
    return '<section class="life-guide" id="life-guide" tabindex="-1"><h2>Study by chapter</h2><p>Open a chapter to read the answers, or go straight to its quiz.</p>'+
      chapters.map((part,i)=>{
        const rows=byProfile.get(p.id).filter(q=>q.part===part.key), label=chapterTitle(part,p.id);
        const mastered=rows.filter(q=>record(q).known).length;
        const notes=rows.map(q=>'<li><strong>'+esc(q.prompt)+'</strong><div>'+esc(q.answer)+'</div><p>'+esc(q.explanation)+'</p></li>').join('');
        return '<div class="life-chapter"><details><summary><span class="life-symbol">'+icon(part.symbol,19)+'</span><span class="life-title">'+esc(label)+'<small>'+mastered+' / '+rows.length+' mastered</small></span>'+icon('down',18)+'</summary><ol>'+notes+'</ol></details>'+
          button('bio:part-'+part.key,icon('quiz',16)+'Quiz · '+rows.length,'life-practice','aria-label="Quiz on '+esc(label)+', '+rows.length+' questions"')+'</div>';
      }).join('')+'</section>';
  }
  function profile(p){
    document.title=p.name+' · People & Biographies · Étude';
    const current=matching(),rows=current.some(x=>x.id===p.id)?current:people;
    const i=rows.indexOf(p);
    const controls=button('bio:quiz',icon('quiz',18)+'Quiz all '+byProfile.get(p.id).length,'solid')+button('bio:cards',icon('cards',17)+'Flashcards');
    const links=p.sources.map(([name,url])=>'<a href="'+esc(url)+'" rel="noopener noreferrer" target="_blank">'+esc(name)+' ↗</a>').join('');
    const band=p.id===16;
    const excerpt=p.excerpt?'<blockquote class="bio-quote"><p>“'+esc(p.excerpt[0])+'”</p><cite><a href="'+esc(p.excerpt[2])+'" target="_blank" rel="noopener noreferrer">'+esc(p.excerpt[1])+' ↗</a></cite></blockquote>':'';
    app.innerHTML='<article class="bio">'+breadcrumb(p)+
      '<div class="bio-profile"><div class="bio-intro"><div class="bio-meta">'+esc(fields[field(p.id)])+'</div><h1>'+esc(p.name)+'</h1><b>'+esc(p.role)+'</b><p>'+esc(p.short)+'</p><div class="bio-actions">'+controls+button('bio:guide',icon('down',16)+'Study by chapter','text link')+'</div></div>'+art(p.id)+'</div>'+
      '<div class="bio-body"><div class="bio-story"><h2>'+(band?'The band’s story':'Life & work')+'</h2>'+p.story.map(t=>'<p>'+esc(t)+'</p>').join('')+excerpt+
      guide(p)+'<aside class="bio-next"><strong>'+icon('idea',18)+'Study prompt</strong><p>'+esc(p.next)+'</p></aside><div class="bio-actions">'+controls+'</div></div>'+
      '<aside class="bio-aside"><h2>At a glance</h2><dl>'+[[band?'Group':'Full name',p.full],[band?'Formed':'Born',p.born,p.place],...(p.died?[['Died',p.died,p.deathPlace]]:[]),['Places of work',p.base]].map(([label,v,w])=>'<dt>'+label+'</dt><dd>'+esc(v)+(w?'<span>'+esc(w)+'</span>':'')+'</dd>').join('')+'</dl>'+
      progressFor(p)+'<h3>Sources & further reading</h3>'+links+'</aside></div>'+
      '<div class="bio-pager">'+button('bio:back',icon('grid',17)+'Back to profiles','text link')+(rows.length>1?'<span>'+(i+1)+' of '+rows.length+'</span>'+button('bio:open-'+rows[(i+rows.length-1)%rows.length].id,'Previous')+button('bio:open-'+rows[(i+1)%rows.length].id,'Next profile'+icon('next',15)):'')+'</div></article>';
  }
  function render(){if(selected)profile(byID.get(selected));else directory();}
  function act(value){
    const [what,id]=value.split('-');
    if(what==='save'){
      const marked=saved();
      if(marked.has(+id))marked.delete(+id);else marked.add(+id);
      if(!save(favKey,[...marked]))return;profile(byID.get(+id));app.querySelector('.bio-save')?.focus({preventScroll:true});return;
    }
    if(what==='guide'){
      const el=document.getElementById('life-guide');
      el.focus({preventScroll:true});el.scrollIntoView({block:'start'});return;
    }
    if(what==='part')return openLesson(byID.get(selected).name,'quiz',id);
    if(what==='cards'||what==='quiz')return openLesson(byID.get(selected).name,what,what==='quiz'?'full':'');
    if(what==='mix'||what==='guess'){
      const ids=new Set(matching().map(p=>p.id)),guess=what==='guess';
      if(ids.size===people.length)return openLesson(guess?mystery:'All topics','quiz');
      const selection=cards.filter(q=>ids.has(q.bio)&&(!guess||q.topic===mystery));
      if(!selection.length)return;
      searchSubset={label:guess?mystery:'Selected biographies',cards:selection};
      return openLesson('Search results','quiz');
    }
    if(what==='library'){library=true;displayGallery();focusPage();return;}
    if(what==='reset')enter();
    if(what==='saved')onlySaved=!onlySaved;
    const prev=selected;
    if(what==='back'||what==='open'){
      restore(id);updateTopicURL(true);
    }
    render();
    const target=prev&&!selected&&app.querySelector('[data-do="bio:open-'+prev+'"]');
    if(target)target.focus();else focusPage();
  }
  return {people,topics,cards,fields,chapters,chapterTitle,validPart,art,quiz,reference,render,act,enter,restore,matching,findName,get selected(){return selected;},get library(){return library;}};
})();
