// Explore programmes independently of General Studies. Only the selected major
// materializes its questions, so browsing doesn't need to build 18,600 cards.
const university=(()=>{
  const data=window.PREP_MAJORS;
  const schema=[
    ['stem','Science, Technology, Engineering & Math','STEM','lab','406',[
      ['science','Natural & Physical Sciences',0,12,'406','1808 406 405 203 1504 1408 1401 414 1808 1807 407 1808'],
      ['math','Mathematics & Statistics',12,6,'410','410 405 410 1706 408 410'],
      ['computing','Computer & Information Sciences',18,8,'408','408 408 408 408 408 408 403 408'],
      ['engineering','Engineering',26,13,'409','102 405 409 406 205 407 408 102 1506 1810 1408 102 409']]],
    ['business','Business, Management & Economics','Business','bank','1706',[
      ['core','Core Business',39,7,'105','105 1706 606 102 1708 409 108'],
      ['finance','Finance & Accounting',46,6,'1706','1707 1706 1708 1706 1705 105'],
      ['marketing','Marketing & Operations',52,7,'402','402 401 107 1604 1604 606 604']]],
    ['health','Health Sciences & Medicine','Health sciences','heart','407',[
      ['care','Clinical & Direct Care',70,9,'407','407 1808 407 1807 405 1800 407 407 407'],
      ['allied','Allied Health & Rehabilitation',79,7,'407','109 109 407 107 407 212 407'],
      ['research','Health Systems & Research',86,7,'1808','606 407 1808 105 1808 1807 406']]],
    ['society','Social Sciences','Social sciences','person','606',[
      ['behaviour','Human Behaviour & Society',93,8,'606','407 606 106 1705 105 612 108 408'],
      ['politics','Politics, Law & Policy',101,7,'105','105 606 107 105 1704 105 409'],
      ['places','Geography & Area Studies',108,8,'104','104 415 111 612 600 601 602 603']]],
    ['humanities','Arts & Humanities','Humanities','book','613',[
      ['languages','Literature & Languages',122,13,'613','108 1701 1704 613 1702 1705 1702 602 607 601 607 602 1601'],
      ['histories','History, Philosophy & Religion',135,7,'100','100 1611 1713 613 108 1613 1614'],
      ['liberal','Interdisciplinary Humanities',142,5,'108','108 101 400 408 609']]],
    ['arts','Fine, Performing & Applied Arts','Fine arts','art','101',[
      ['visual','Visual & Studio Arts',147,8,'1711','101 1711 1713 101 400 1714 1700 1711'],
      ['design','Design & Architecture',155,7,'1509','1509 105 1714 102 101 408 415'],
      ['performing','Performing Arts',162,10,'101','402 402 1701 402 615 615 101 101 400 403']]],
    ['media','Communications & Journalism','Communications','mic','400',[
      ['news','Media & Reporting',59,6,'400','1701 401 404 408 108 400'],
      ['strategic','Strategic Communication',65,5,'404','404 107 606 400 300']]],
    ['applied','Education, Agriculture & Applied Trades','Applied studies','leaf','415',[
      ['education','Education',116,6,'108','108 1704 109 108 300 1701'],
      ['agriculture','Agriculture & Natural Resources',172,8,'411','411 411 412 1502 212 1810 1801 212'],
      ['trades','Applied & Specialized Fields',180,6,'409','205 213 409 1503 1808 1704']]]
  ];
  const aliases={
    'Computer Science':'cs programming computing','Artificial Intelligence':'ai machine learning',
    'Cybersecurity':'cyber security infosec','UX/UI Design':'user experience user interface ui ux',
    'Pre-Medicine':'premed pre med medical school','Law':'JD LLB lawyer',
    'Physical Therapy':'physiotherapy physiotherapist','Kinesiology':'exercise science',
    'Information Technology':'IT','Human Resources Management':'HR HRM',
    'Materials Science':'materials engineering','Mechatronics':'mechatronics engineering robotics',
    'Mandarin':'chinese','Library and Information Science':'librarianship librarian',
    'Music Performance':'piano instrumental vocal','Environmental Science':'ecology',
    'Agricultural Science':'agriculture farming','Music Composition':'songwriting',
    'Psychology':'psych','Hospitality and Tourism Management':'travel hotels',
    'Marketing':'digital marketing','Game Design':'video games games development',
    'Political Science':'politics','Film and Television Production':'tv movies cinema',
    'Mathematics':'math','Speech-Language Pathology':'speech therapy SLP'
  };
  const topics=['Name the concept','Define the term','Interpret an example','Choose an example'];
  const kinds=['Identify the term from a definition.','Choose the meaning of a term.','Connect a real situation to its concept.','Recognize a concept in use.'];
  const fields=[],areas=[],majors=[],nodes=new Map(),byMajor=new Map();
  const norm=s=>String(s).normalize('NFKD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[’']/g,'').replace(/[^\p{L}\p{N}]+/gu,' ').trim();
  const slug=s=>norm(s).replaceAll(' ','-');
  const root={id:'university',name:'University Prep',kind:'root',children:fields,majors,art:'108',ic:'cap'};
  nodes.set(root.id,root);
  for(const [key,name,short,ic,art,parts] of schema){
    const field={id:'field-'+key,kind:'field',name,short,ic,art,children:[],majors:[],parent:root};
    fields.push(field);nodes.set(field.id,field);
    for(const [sub,title,start,count,cover,pictures] of parts){
      const majorList=[];
      const area={id:'area-'+sub,kind:'area',name:title,ic,art:cover,children:majorList,majors:majorList,parent:field};
      field.children.push(area);areas.push(area);nodes.set(area.id,area);
      for(const [j,[name,starter,terms]] of data.slice(start,start+count).entries()){
        const id='major-'+slug(name);
        const major={id,name,starter,terms,ic,field,kind:'major',parent:area,art:pictures?.split(' ')[j]||cover,prep:true,topics,periods:[],collections:{},group:'University Prep',regions:[]};
        major.key=norm(name+' '+(aliases[name]||''));
        major.words=norm(major.key+' '+field.name+' '+field.short+' '+title);
        major.termsKey=norm(terms.map(r=>r[0]).join(' '));
        major.concepts=terms.map((_,i)=>id+'-'+i);
        // Stable progress keys are shared by the major, field mix and full mix.
        Object.defineProperty(major,'cards',{get(){return this.bank??=makeBank(this)}});
        majorList.push(major);field.majors.push(major);majors.push(major);
        byMajor.set(id,major);studyCatalog.byID.set(id,major);
      }
    }
  }
  function makeBank(m){
    const cards=[];
    m.terms.forEach(([term,def,example],i)=>{
      const words=[term,def,example],concept=m.concepts[i];
      // Use other genuinely distinct concepts in the same subject. Rotate
      // neighbours between directions instead of keeping a fixed set of four.
      const prompts=['Which term means “'+def+'”?','What does “'+term+'” mean?',
        'Which concept best fits this example? '+example,'Which example best illustrates “'+term+'”?'];
      const questions=[
        'Which expression means “'+def+'”?','What does “'+term+'” mean?',
        'Which expression fits this situation? '+example,'When would you use “'+term+'”?'];
      const language=['French','Spanish','Mandarin','Arabic','German','Japanese'].includes(m.name);
      topics.forEach((topic,t)=>{
        const col=[0,1,0,2][t],answer=words[col],options=[answer],seen=new Set([norm(answer)]);
        for(let k=0;k<25&&options.length<4;k++){
          const n=(i+1+[0,5,11,16][t]+7*k)%25;
          const text=m.terms[n][col];
          if(!seen.has(norm(text))){options.push(text);seen.add(norm(text));}
        }
        const end=s=>/[.?!。！？؟]$/.test(s)?s:s+'.';
        const explanation=term+' — '+end(def)+' '+end(example);
        cards.push({id:concept+'-'+t,topic,concept,origin:m.id,rank:i+8*t,prompt:(language?questions:prompts)[t],answer,options,explanation,prep:true,pageNum:0});
      });
    });
    return assignBands(cards);
  }
  // One balanced mixed session per collection. Use a fresh draw when the
  // learner requests another mix, with no cloned progress records.
  const mixed=new Map();
  for(const n of nodes.values()){
    const id='mix-'+n.id;
    const mix={id,name:n.name+' · Mixed practice',ic:n.ic,art:n.art,parent:n,kind:'mix',topics,periods:[],collections:{},group:'University Prep',regions:[],prep:true};
    Object.defineProperty(mix,'cards',{get(){
      if(this.bank)return this.bank;
      const source=shuffle(n.majors);
      const ordered=source.map(m=>shuffle(m.terms.map((_,i)=>i)));
      const list=[];
      for(let i=0;i<100;i++){
        const j=i%source.length,idx=ordered[j][Math.floor(i/source.length)],m=source[j];
        const q=m.cards[4*idx+i%4];
        list.push({...q,prompt:m.name+' · '+q.prompt});
      }
      return this.bank=assignBands(list);
    }});
    mixed.set(id,mix);studyCatalog.byID.set(id,mix);
  }
  function assignBands(bank){
    const sorted=[...bank].sort((a,b)=>a.rank-b.rank||a.id.localeCompare(b.id));
    sorted.forEach((q,i)=>q.band=Math.floor(7*i/sorted.length));
    return bank;
  }
  function order(cards,level,round){
    const list=round?cards:shuffle(cards);
    const sorted=list.map(q=>({q,score:q.rank||0})).sort((a,b)=>a.score-b.score);
    const seen=new Set(),first=[],later=[];
    sorted.map(({q},i)=>({q,dist:Math.abs((sorted.length===100&&q.prep?q.band:Math.floor(i*7/sorted.length))-level),when:record(q).seenAt||record(q).ratedAt||0,tie:Math.random()}))
      .sort((a,b)=>a.dist-b.dist||a.when-b.when||a.tie-b.tie)
      .forEach(({q})=>{if(q.concept&&seen.has(q.concept))later.push(q);else first.push(q);seen.add(q.concept||q.id)});
    return first.concat(later);
  }
  function picture(item){
    const n=+item.art.slice(0,-2),i=+item.art.slice(-2);
    return '<span class="watercolour collection-'+n+'" aria-hidden="true" style="--col:'+((i%4)*100/3)+'%;--row:'+(Math.floor(i/4)*100/3)+'%"></span>';
  }
  function matches(input,pool=majors,concepts=true){
    const key=norm(input),words=key.split(' ').filter(w=>!['of','the','and','in','for'].includes(w));
    if(!key)return pool;
    if(!words.length)return [];
    const score=m=>m.key===key||norm(m.name)===key?0:m.key.startsWith(key)?1:words.every(w=>(' '+m.key).includes(' '+w))?2:words.every(w=>(' '+m.words).includes(' '+w))?3:
      concepts&&key.length>2&&words.every(w=>(' '+m.words+' '+m.termsKey).includes(' '+w))?4:9;
    return pool.map(m=>[m,score(m)]).filter(x=>x[1]<9).sort((a,b)=>a[1]-b[1]).map(x=>x[0]);
  }
  return {makeBank,assignBands,nodes,fields,majors,areas,byMajor,mixed,topics,kinds,root,picture,order,matches,norm,has:id=>nodes.has(id)||byMajor.has(id)||mixed.has(id)};
})();


// The directory and major overview are browse screens. Starting practice uses
// exactly the same study workspace, timer, history and review scheduler as before.
const campus=(()=>{
  const U=university;
  const views=new Map();
  const favourites=()=>new Set(load('university:saved',[]));
  const cardStats=m=>{
    let done=0,started=false;
    for(const key of m.concepts)for(let i=0;i<4;i++){
      const s=stats[key+'-'+i];
      if(s){if(s.known)done++;if(s.known||s.review||s.seenAt||s.ratedAt)started=true;}
    }
    return {done,started};
  };
  const open=(n,label,cl='text')=>button('section:'+n.id,label,cl);
  const trail=n=>{
    let list=[];
    while(n){list.unshift(open(n,esc(n.short||n.name),'crumb text'));n=n.parent;}
    return list.length?'<div class="u-trail" aria-label="Browse University Prep">'+list.join(icon('next',13))+'</div>':'';
  };
  const pin=m=>{
    const saved=favourites().has(m.id);
    return button('u-pin:'+m.id,icon('bookmark',18,saved),'u-pin','title="'+(saved?'Remove from saved':'Save major')+'" aria-label="'+(saved?'Unsave ':'Save ')+esc(m.name)+'" aria-pressed="'+saved+'"');
  };
  function tile(n){
    const count=n.majors.length,done=n.majors.reduce((a,m)=>a+cardStats(m).done,0);
    return open(n,'<span class="u-cover">'+U.picture(n)+'</span><span class="u-label">'+esc(n.name)+(n.short==='STEM'?' (STEM)':'')+'</span><span class="u-note">'+count+' majors'+(n.kind==='field'?' · '+n.children.length+' areas':'')+(done?' · '+done+' mastered':'')+'</span>'+studio.progressBar(done,count*100),'u-card');
  }
  function majorRow(m){
    const {done,started}=cardStats(m);
    return '<div class="u-major">'+open(m,'<span class="u-mini">'+U.picture(m)+'</span><span class="u-entry"><b>'+esc(m.name)+'</b><span>'+esc(m.parent.name)+'</span><small>'+(started?done+' of 100 mastered':'100 questions')+'</small>'+studio.progressBar(done,100)+'</span>','u-open')+pin(m)+'</div>';
  }
  function resources(){
    return '<details class="u-resources"><summary>Explore university programmes</summary><p>These are introductory study paths. Degree names, prerequisites and professional routes vary by university. Check the programme listing for your year.</p><div>'+
      [['Ontario Universities’ Info','https://ouinfo.ca/programs/'],['University of Toronto','https://future.utoronto.ca/undergraduate-programs'],['York University','https://futurestudents.yorku.ca/program-search'],['The Princeton Review','https://www.princetonreview.com/majors/all'],['Sallie','https://www.sallie.com/colleges/majors'],['Arizona State University (PDF)','https://admission.asu.edu/sites/g/files/litvpz146/files/majors_by_alphabet.pdf']].map(([t,url])=>'<a target="_blank" rel="noopener noreferrer" href="'+url+'">'+t+'</a>').join('')+'</div></details>';
  }
  function browse(n){
    const home=n===U.root,leaf=n.kind==='area';
    let state=views.get(n.id)||{view:leaf?'all':'fields',q:''};
    views.set(n.id,state);
    const tabs=[...(!leaf?[['fields',home?'Fields':'Areas']]:[]),['all','All majors'],['saved','Saved'],['started','In progress']];
    const recent=U.byMajor.get(load('university:last',''));
    app.innerHTML='<section class="uni">'+trail(n.parent)+'<div class="u-top"><div><div class="heading-daily"><h1>'+esc(n.name)+'</h1>'+(home?studio.daily():'')+'</div><p>'+(home?'8 fields · 24 areas · ':!leaf?n.children.length+' areas · ':'')+n.majors.length+' majors · '+(n.majors.length*100).toLocaleString('en-CA')+' practice questions</p></div>'+
       '<form id="u-find" role="search">'+icon('search',21)+'<input placeholder="Search majors or concepts" aria-label="Search majors or concepts" id="u-query" autocomplete="off" type="search" maxlength="90" value="'+esc(state.q)+'"></form></div>'+
       '<div class="u-nav"><div class="u-tabs" role="group" aria-label="Show majors">'+tabs.map(([id,label])=>button('u-tab:'+id,label,'text','data-view="'+id+'"')).join('')+'</div>'+
       open(U.mixed.get('mix-'+n.id),icon('shuffle',16)+'Mixed practice','u-mix')+'</div>'+
       (home&&recent?'<div id="u-last">'+open(recent,icon('history',17)+'Continue '+esc(recent.name),'text link')+'</div>':'')+
       '<div id="u-list" aria-live="polite"></div>'+resources()+'</section>';
    const form=document.getElementById('u-find'),input=document.getElementById('u-query'),list=document.getElementById('u-list');
    function refresh(){
      const query=state.q.trim(),view=query&&state.view==='fields'?'all':state.view;
      const pinned=favourites();
      app.querySelectorAll('[data-view]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.view===view));
      if(document.getElementById('u-last'))document.getElementById('u-last').hidden=!!query||view!=='fields';
      if(view==='fields'){
        list.innerHTML='<div class="u-grid">'+n.children.map(tile).join('')+'</div>';
        return;
      }
      const pool=n.majors.filter(m=>view==='saved'?pinned.has(m.id):view==='started'?cardStats(m).started:true);
      const rows=U.matches(query,pool);
      if(!query)rows.sort((a,b)=>a.name.localeCompare(b.name,'en'));
      const empty=query?'No matching majors':view==='saved'?'No saved majors yet':'No majors in progress yet';
      const help=query?'Try a different term or browse all majors.':view==='saved'?'Use the bookmark beside a major to find it here.':'Study a card or answer a question to track your progress here.';
      list.innerHTML=rows.length?'<p class="u-found">'+rows.length+(rows.length===1?' major':' majors')+'</p><div class="u-rows">'+rows.map(majorRow).join('')+'</div>':
        '<div class="panel centre u-empty"><h2>'+empty+'</h2><p>'+help+'</p>'+button('u-tab:all','Browse all majors','solid')+'</div>';
    }
    input.oninput=()=>{state.q=input.value;refresh()};
    form.onsubmit=e=>{e.preventDefault();list.querySelector('button.u-open,button.u-card')?.click()};
    refresh();
    app.querySelectorAll('[data-view]').forEach(b=>b.onclick=()=>{state.view=b.dataset.view;state.q='';input.value='';refresh()});
    list.onclick=e=>{
      const b=e.target.closest('[data-do="u-tab:all"]');
      if(b)app.querySelector('[data-view="all"]').click();
    };
  }
  const labels=['cards','quiz','test','podcast','game'];
  function overview(m){
    const mix=m.kind==='mix',bank=allCards(),total=bank.length,known=bank.filter(q=>record(q).known).length;
    const pending=review.count(bank);
    const modesHTML=labels.map((k,i)=>button('u-begin:'+k,icon(k,18)+(i===0?'Flashcards':modes[k]),i===0?'solid':'')).join('');
    const userSets=gallerySections(m,bank).find(g=>g.id==='personal')?.items||[];
    const statsHTML=known+' of '+total+' mastered'+(pending?' · '+pending+' due':'');
    app.innerHTML='<section class="uni u-overview">'+trail(m.parent)+
      '<div class="u-feature"><div class="u-wide">'+U.picture(m)+'</div><div class="u-body"><div class="u-head"><h1>'+esc(m.name)+'</h1>'+(mix?'':pin(m))+'</div>'+
      (mix?'<p>100 questions drawn from '+m.parent.majors.length+' majors. Each answer counts toward its original major.</p>':'<p class="u-preview">'+esc(m.terms.filter((_,i)=>i%6===0).slice(0,4).map(row=>row[0]).join(' · '))+'</p>')+
      '<div class="u-progress"><span>'+statsHTML+'</span>'+studio.progressBar(known,total)+'</div><div class="u-level">'+studio.levelMenu()+(mix?button('u-remix','New mix','text link'):'')+'</div></div></div>'+
      '<div class="u-modes"><h2>All topics</h2><div>'+modesHTML+'</div></div>'+
      (userSets.length?'<div class="u-personal">'+userSets.map(row=>button('study:'+row.id,esc(row.label)+' · '+row.cards.length,'')).join('')+'</div>':'')+
      '<div class="u-practice">'+U.topics.map((t,i)=>{const qs=bank.filter(q=>q.topic===t);return button('study:'+t,icon(['idea','book','search','check'][i],22)+'<b>'+t+'</b><span>'+U.kinds[i]+'</span><small>'+qs.length+' questions</small>'+studio.progressBar(qs.filter(q=>record(q).known).length,qs.length),'u-practice-tile')}).join('')+'</div>'+
      (mix?'':'<section class="u-project"><div><h2>Try a first project</h2><p>'+esc(m.starter)+'</p></div><div><label for="u-note">Your notes</label><textarea id="u-note" rows="3" maxlength="5000" placeholder="Sketch your approach…">'+esc(load('uni:notes:'+m.id,''))+'</textarea><p id="u-status">Saved in this browser</p></div></section>'+
       '<details class="u-guide"><summary>Study guide · 25 concepts</summary><div>'+m.terms.map(([term,d,ex])=>'<article><h3>'+esc(term)+'</h3><p>'+esc(d)+'</p><p>'+esc(ex)+'</p></article>').join('')+'</div></details>')+resources()+'</section>';
    const note=document.getElementById('u-note');
    if(note)note.oninput=()=>{document.getElementById('u-status').textContent=save('uni:notes:'+m.id,note.value)?'Saved in this browser':'Storage unavailable'};
  }
  function act(a,key){
    if(a==='u-tab')return;
    if(a==='u-pin'){
      const s=favourites();s.has(key)?s.delete(key):s.add(key);
      if(!save('university:saved',[...s]))return;
      const b=app.querySelector('[data-do="u-pin:'+key+'"]');
      if(views.get(section)?.view==='saved'&&!s.has(key)){browse(U.nodes.get(section));}
      else if(b){b.outerHTML=pin(U.byMajor.get(key));app.querySelector('[data-do="u-pin:'+key+'"]')?.focus({preventScroll:true});}
      notice(s.has(key)?'Major saved':'Removed from saved majors');
    }
    if(a==='u-remix'){delete U.mixed.get(section).bank;overview(U.mixed.get(section));notice('New mix ready');}
    if(a==='u-begin'&&labels.includes(key))openLesson('All topics',key);
  }
  return {browse,overview,act};
})();
