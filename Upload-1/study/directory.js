// Search and filters live here so that navigating to a deck never changes its cards.
let browse = {query:'',group:'All categories',region:'All regions',sort:'featured'};
let lastCategory='';
function displayDirectory(){
  app.innerHTML='<div class="directory-controls"><div class="directory-head"><div><div class="heading-daily"><h1>General Studies</h1>'+studio.daily()+'</div><p id="totals" role="status"></p></div>'+
    '<form role="search" id="category-search">'+icon('search',22)+
    '<input type="search" id="search" aria-label="Search categories and topics" placeholder="Search categories or topics" autocomplete="off" maxlength="100" value="'+esc(browse.query)+'">'+
    button('clear-search',icon('close',18),'tool','aria-label="Clear search"')+'</form></div>'+
    '<div class="browse-bar"><select id="browse-filter" aria-label="Filter categories">'+studyCatalog.filters.map(n=>'<option>'+esc(n)+'</option>').join('')+'</select><div role="group" aria-label="Filter categories" class="regions">'+
    studyCatalog.filters.map(name=>button('region:'+name,esc(name),'region')).join('')+
    '</div><div class="select-group"><select id="regions" aria-label="Filter countries by region">'+studyCatalog.regions.map(name=>'<option>'+name+'</option>').join('')+'</select><select id="sort" aria-label="Sort categories"><option value="featured">Featured</option><option value="alpha">Name (A–Z)</option><option value="progress">Most studied</option></select></div></div></div>'+
    (review.count(studyCatalog.byID.get('everything').cards)?button('review-all',icon('clock',16)+review.count(studyCatalog.byID.get('everything').cards)+' due for review '+icon('next',15),'review-link text'):'')+knowledgeTest.shortcuts()+'<div class="study-grid" id="categories"></div>';
  document.getElementById('regions').value=browse.region;
  document.getElementById('regions').addEventListener('change',e=>{
    browse.region=e.target.value;browse.group='Countries';updateResults();
  });
  document.getElementById('sort').value=browse.sort;
  const search=document.getElementById('search');
  search.addEventListener('input',()=>{browse.query=search.value;updateResults();});
  document.getElementById('sort').addEventListener('change',e=>{browse.sort=e.target.value;updateResults();});
  document.getElementById('category-search').addEventListener('submit',e=>{
    e.preventDefault();
    if(!document.querySelector('#categories button')&&!document.getElementById('study-shortcuts').hidden)document.querySelector('[data-do="section:challenge"]').click();
    else if(document.querySelectorAll('#categories .category').length===1)document.querySelector('#categories .category').click();
    else document.querySelector('#categories button')?.focus();
  });
  updateResults();
}
function updateResults(){
  const terms=studyCatalog.normalize(browse.query).split(' ').filter(Boolean);
  document.querySelector('[data-do="clear-search"]').hidden=!browse.query;
  for(const b of app.querySelectorAll('.region'))b.setAttribute('aria-pressed',b.textContent===browse.group);
  document.getElementById('browse-filter').value=browse.group;
  document.getElementById('regions').hidden=!['Countries','All categories'].includes(browse.group);
  document.getElementById('regions').value=browse.region;
  const results=[];
  const mixed=/^(everything|study everything|all subjects|mixed|mixed practice|all categories)$/.test(terms.join(' '));
  const list=mixed?[studyCatalog.byID.get('everything')]:studyCatalog.categories;
  for(const item of list){
    if(browse.group!=='All categories'&&item.group!==browse.group&&
       !(browse.group==='History'&&item.group==='War history')&&
       !(browse.group==='Arts & culture'&&['literature','pop','food'].includes(item.id)))continue;
    const inRegion=browse.region==='All regions'||(browse.region==='Island groups'?item.isGroup:item.regions.includes(browse.region));
    if(!inRegion)continue;
    const custom=sets.filter(s=>s.section===item.id);
    const match=mixed?{rank:0}:studyCatalog.match(item,terms,custom);
    if(!match)continue;
    const available=[...item.cards,...custom.flatMap(s=>s.cards)];
    const cards=match.cards||(match.topic?available.filter(q=>studyCatalog.inTopic(item,q,match.topic.id)):available);
    const known=cards.filter(q=>record(q).known).length;
    results.push({item,match,known,cards,total:cards.length,topics:item.topics.length+custom.length});
  }
  // Prefer category names, then topic matches. Use clue text as a fallback.
  const best=Math.min(...results.map(r=>r.match.rank));
  const combined=(terms.includes('national')&&terms.some(t=>t.startsWith('park')))||terms.length===1&&['history','science','culture','sports','people','books','music'].includes(terms[0]);
  const visible=results.filter(r=>r.match.rank===best||(combined&&r.match.rank===1));
  if(terms.length)visible.sort((a,b)=>a.match.rank-b.match.rank||(a.item.group==='Geography')-(b.item.group==='Geography'));
  if(browse.sort==='alpha')visible.sort((a,b)=>a.item.name.localeCompare(b.item.name,'en'));
  if(browse.sort==='progress')visible.sort((a,b)=>b.known-a.known);
  // Country parks are also available together under Geography. Count a card once.
  const n=visible.length, sum=new Set(visible.flatMap(r=>r.cards.map(q=>q.id))).size;
  document.getElementById('totals').textContent=n+' '+(n===1?'category':'categories')+'   ·   '+sum.toLocaleString('en-CA')+(best>0&&n?' matching ':' ')+(sum===1?'question':'questions');
  const shortcuts=document.getElementById('study-shortcuts');
  const challengeQuery=/^(general knowledge( test)?|challenge|timed test|quiz challenge|test|leaderboard)$/.test(terms.join(' '));
  shortcuts.hidden=(terms.length>0||browse.group!=='All categories')&&!challengeQuery;
  if(challengeQuery&&terms.join(' ')!=='general knowledge'){
    document.getElementById('totals').textContent='General knowledge test · 25 questions';
    document.getElementById('categories').innerHTML='';return;
  }
  const content=visible.map(({item,match,known,total,topics})=>{
    const caption=match.cards?'<span class="category-match">'+icon('search',16)+match.cards.length+' matching '+(match.cards.length===1?'question':'questions')+'</span>':match.topic?'<span class="category-match">'+icon('book',16)+esc(match.topic.name)+' · '+total+'</span>':
      '<span class="category-info">'+icon('grid',15)+topics+' topics <i></i>'+total+' questions</span>';
    const earned=known?'<span class="earned" title="'+known+' of '+total+' mastered">'+icon('check',14)+known+' mastered</span>':'';
    return button('section:'+item.id,
      '<span class="picture"><span aria-hidden="true" class="art '+item.art+'"></span></span>'+
      '<span class="category-name">'+esc(item.name)+'</span>'+caption+earned+studio.progressBar(known,total),
      'category');
  }).join('');
  document.getElementById('categories').innerHTML=content||
    '<div class="no-match panel centre">'+icon('search',30)+'<h2>No matching categories</h2><p>Try a shorter name or search all regions.</p>'+button('reset-search','Show all categories','solid')+'</div>';
}
function browseAction(action){
  if(action==='reset-search'){browse.group='All categories';browse.region='All regions';browse.query='';}
  else if(action==='clear-search')browse.query='';
  else {browse.group=action.slice(7);browse.region='All regions';}
  const search=document.getElementById('search');
  search.value=browse.query;
  updateResults();
  if(!action.startsWith('region:'))search.focus();
}
document.addEventListener('keydown',event=>{
  if(section!=='studies'||modal.open||event.metaKey||event.ctrlKey||event.altKey)return;
  if(event.key==='/'&&!event.target.closest('input,select,textarea')){
    event.preventDefault();document.getElementById('search').focus();
  }
  if(event.key==='Escape'&&event.target.id==='search'){
    event.preventDefault();browseAction('clear-search');
  }
});
function readingList(){
  const links=fieldReading(section,topic);
  openDialog('Further reading','<p>'+esc(pageTitle())+'</p><div class="reading">'+
    links.map(([label,url])=>'<a class="simple" target="_blank" rel="noopener noreferrer" href="'+esc(url)+'">'+icon('book',18)+esc(label)+'</a>').join('')+'</div>');
}
