// Subtopic illustrations are indexed left to right on the watercolour sheets.
const galleryArt = (() => {
  const illustrations=new Map();
  function sheet(n,rows){
    rows.forEach((names,i)=>{
      for(const title of names.split('|'))if(title)illustrations.set(title,[n,i]);
    });
  }
  sheet(1,[
    'History|World history','Arts & culture|Arts & music','Inventions & ideas','Notable people|Characters & authors',
    'Geography|World geography','Society & landmarks|People & government','Athlete biographies','Influential figures',
    'Books & writers|Books & language','Science & sports','Symbols & everyday life','Indigenous histories',
    'Canadian Confederation','Building the Canadian Pacific Railway','@bios','@events'
  ]);
  sheet(2,[
    'Solar system','Planets','Sun & stars','Galaxies & cosmology|Space',
    'Stargazing','Space missions','Zodiac symbols','Elements & modalities',
    'Reading a chart','Angles & planets','History & traditions','Astronomy & evidence',
    'Ingredients','World cuisines','Baking & desserts','Drinks'
  ]);
  sheet(3,[
    'Draft picks','Records & milestones','Championship history','Players & teams',
    'Men’s World Cup','Women’s World Cup','Stars & records','Hosts & history',
    'Summer Olympics','Winter Olympics','Cricket World Cup','Rugby World Cup',
    'International basketball','International tennis','Sport profiles','Team relay'
  ]);
  sheet(4,[
    'Film','TV & streaming','Popular music','Video games',
    'Internet & trends','Physics','Chemistry','Human body',
    'Computers & AI','Engineering','Mathematics','Natural science',
    'Mammals','Birds & reptiles','Ocean life','Plants & habitats'
  ]);
  sheet(5,[
    'Xia, Shang & Zhou','Qin, Han & Xin','Three Kingdoms & Jin','Sixteen Kingdoms',
    'Northern & Southern Dynasties','Sui, Tang & Wu Zhou','Five Dynasties & Ten Kingdoms','Song, Liao, Jin & Western Xia',
    'Yuan, Ming & Qing','Kings & emperors','Dynasties','Modern culture',
    'The Opium Wars','Taiping Rebellion','Second Sino-Japanese War','An Lushan Rebellion'
  ]);
  sheet(6,[
    'Africa','Asia','Europe','North America',
    'South America','Oceania','Origins & alliances','Timeline & places',
    'People & society|Chinese Civil War','Peace & consequences|Cold War','American Revolution','Founding the United States',
    'Civil rights movement','World literature','Mythology','Poetry & plays'
  ]);
  sheet(9,[
    'Napoleonic Wars','American Civil War','Vietnam War','War of 1812',
    'Cold War','Pick the flag','Name the country','Name the capital',
    'Saved','Review later','Personal set','Search results',
    'Historic athlete','@bios','@eras','@events'
  ]);
  const field=window.ETUDE_FIELD;
  sheet(10,['@native',...field.topics.native,'@invasive',...field.topics.invasive]);
  sheet(11,['',...studyCatalog.byID.get('oceans').topics,'',...studyCatalog.byID.get('water').topics]);
  const parkArt=new Map(Object.entries(field.countries).map(([id,place],i)=>[place,
    id==='mexico'?[13,4]:i<16?[12,i]:[13,i-16]]));
  // Each pair follows the two case studies in the country's source deck.
  const countryEvents=['egypt','italy','france','spain','portugal','south-korea','north-korea','russia','indonesia','australia','poland','mexico','brazil','belgium','pacific','caribbean'];
  countryEvents.forEach((id,i)=>{
    studyCatalog.byID.get(id).collections.events.list.forEach((name,j)=>illustrations.set(name,[7+Math.floor(i/8),i%8*2+j]));
  });
  const originals={
    'Moons':'w7 c','Asteroids & comets':'w7 e','Chinese zodiac':'w7 d'
  };
  return function(item,title){
    const mixed=item.id==='everything'&&studyCatalog.categories.find(c=>c.name===title);
    const newArt=mixed?.art||window.etudeSubjects.art[item.id]?.[title];
    if(newArt)return '<span class="art '+newArt+'" aria-hidden="true"></span>';
    let reference=title==='Due now'?'Review later':title;
    if(title==='Athlete biographies'&&item.group==='Sports')reference='Sport profiles';
    if(title.startsWith('set-'))reference='Personal set';
    if(title==='~forward')reference=item.id==='flags'?'Name the country':'Name the capital';
    if(title==='~reverse')reference=item.id==='flags'?'Pick the flag':'Name the country';
    const parkPlace=item.id==='parks'?title:title===field.parkTitles[item.id]?field.countries[item.id]:null;
    const coord=parkArt.get(parkPlace)||illustrations.get(reference);
    if(coord){
      const [n,slot]=coord;
      const cols=n===13?2:4,rows=n===13?3:4;
      return '<span class="watercolour collection-'+n+'" aria-hidden="true" style="--col:'+((slot%cols)*100/(cols-1))+'%;--row:'+(Math.floor(slot/cols)*100/(rows-1))+'%"></span>';
    }
    const fromCategory=title==='All topics';
    const art=fromCategory?item.art:originals[title]||'books';
    return '<span class="art '+art+'" aria-hidden="true"></span>';
  };
})();
let galleryQuery='',galleryGroup='',galleryFocus='',gallerySuggestion='';
function gallerySections(item,bank){
  const buckets=[];
  const builtIn=new Set(item.topics);
  const combined={'@bios':'All people & athletes','@events':'All events','@eras':'All periods'};
  function entry(id,label,selected){
    const cards=selected||bank.filter(q=>studyCatalog.inTopic(item,q,id));
    const mastered=cards.filter(q=>record(q).known).length;
    const row={id,label:label||combined[id]||id,cards,mastered};
    return row;
  }
  const excluded=new Set(Object.values(item.collections).flatMap(v=>v.list));
  const general=item.topics.filter(t=>!excluded.has(t));
  const first=[entry('All topics','All topics',bank)];
  if(searchSubset?.cards?.length)first.push(entry('Search results','Matches for “'+searchSubset.label+'”',searchSubset.cards));
  buckets.push({id:'main',label:isGeography()?'Regions':item.id==='parks'?'Countries & islands':'Subjects',items:first.concat(general.map(t=>entry(t)))});
  for(const [key,value] of Object.entries(item.collections)){
    const mix=entry('@'+key,value.all);
    const list=value.list.filter(name=>builtIn.has(name)||item.periods.includes(name));
    buckets.push({id:key,label:value.name,items:[mix,...list.map(t=>entry(t))]});
  }
  if(isGeography()){
    const labels=item.id==='flags'?['Name the country','Pick the flag']:['Name the capital','Name the country'];
    buckets.push({id:'types',label:'Question types',items:[
      entry('~forward',labels[0],bank.filter(q=>q.reverse===false)),
      entry('~reverse',labels[1],bank.filter(q=>q.reverse===true))
    ]});
  }
  const own=sets.filter(s=>s.section===section).map(s=>entry(s.id,s.title,s.cards));
  for(const [id,field] of [['Saved','saved'],['Review later','review']]){
    const selected=bank.filter(q=>record(q)[field]);
    if(selected.length)own.push(entry(id,id,selected));
  }
  const due=bank.filter(review.due);if(due.length)own.push(entry('Due now','Due now',due));
  if(own.length)buckets.push({id:'personal',label:'Your sets',items:own});
  return buckets;
}
function displayGallery(){
  const item=studyCatalog.byID.get(section),bank=allCards();
  const groups=gallerySections(item,bank);
  const custom=sets.filter(s=>s.section===section);
  const total=bank.length,mastered=bank.filter(q=>record(q).known).length;
  const subtitle=[(item.topics.length+custom.length)+' subtopics',
    item.periods.length?item.periods.length+' periods':'',total+' questions',mastered+' mastered'
  ].filter(Boolean).map(t=>'<span style="white-space:nowrap">'+t+'</span>').join(' <b>·</b> ');
  const list=groups.flatMap(g=>g.items);
  const shortcut=gallerySuggestion&&list.find(x=>x.id===gallerySuggestion);
  const tabs=groups.length>1?[['','All subtopics'],...groups.map(g=>[g.id,g.label])]:[];
  if(!tabs.some(([id])=>id===galleryGroup))galleryGroup='';
  app.innerHTML='<div class="gallery gallery-'+item.id+'">'+
    button('section:studies',icon('grid',16)+'Browse categories','text link browse-back')+
    '<div class="directory-head"><div><h1>'+esc(item.name)+'</h1><p>'+subtitle+'</p></div>'+
    '<form role="search" id="category-search">'+icon('search',21)+
    '<input type="search" id="topic-search" aria-label="Search subtopics" placeholder="Search subtopics" autocomplete="off" maxlength="100" value="'+esc(galleryQuery)+'">'+
    button('clear-subtopics',icon('close',18),'tool','aria-label="Clear subtopic search"')+'</form></div>'+
    (item.id==='astrology'?'<p class="subject-note">Explore astrology as a cultural tradition. Scientific tests haven’t shown that birth charts reliably predict personality or future events.</p>':'')+
    fieldNote(item.id,'')+'<div class="collection-options">'+
    (tabs.length?'<select aria-label="Filter subtopics" id="gallery-filter">'+tabs.map(([k,title])=>'<option value="'+k+'" '+(k===galleryGroup?'selected':'')+'>'+esc(title)+'</option>').join('')+'</select>':'')+
    studio.levelMenu()+button('expand',icon('spark',16)+'Create a set','text link')+'</div>'+
    studySuggestions(item.id)+'<div id="subtopics" aria-live="polite"></div></div>';
  const input=document.getElementById('topic-search'),results=document.getElementById('subtopics');
  const clear=app.querySelector('[data-do="clear-subtopics"]');
  function tile(row){
    const {id,label,cards,mastered}=row;
    const all=id==='All topics';
    const marker=mastered?'<span class="earned">'+icon('check',14)+mastered+' mastered</span>':'';
    return button('study:'+id,
      '<span class="picture">'+galleryArt(item,id)+'</span>'+
      '<span class="category-name">'+esc(label)+'</span>'+
      '<span class="category-info">'+icon(all?'shuffle':id.startsWith('@')?'grid':'cards',16)+cards.length+(cards.length===1?' question':' questions')+marker+'</span>'+studio.progressBar(mastered,cards.length),
      'category subtopic'+(all?' all-topics':'')+(id.startsWith('@')?' collection-tile':''));
  }
  function refresh(){
    const words=studyCatalog.normalize(galleryQuery).split(' ').filter(Boolean);
    clear.hidden=!galleryQuery;
    const match=words.length?studyCatalog.match(item,words,custom):null;
    function matches(row){
      if(!words.length)return true;
      if(match?.topic?.id===row.id)return true;
      const txt=studyCatalog.normalize(row.label);
      return words.every(w=>txt.includes(w));
    }
    const active=groups.filter(g=>!galleryGroup||galleryGroup===g.id);
    const titleMatches=active.flatMap(g=>g.items).filter(matches);
    const sections=active.map(g=>{
      const promote=!words.length&&!galleryGroup&&shortcut;
      const items=g.items.filter(row=>!promote||row!==shortcut||row.id==='Search results').filter(row=>titleMatches.length?matches(row):
        row.id!=='All topics'&&!row.id.startsWith('@')&&row.cards.some(q=>{
          const txt=studyCatalog.normalize(q.prompt+' '+q.answer);
          return words.every(w=>txt.includes(w));
        }));
      if(!items.length)return '';
      if(promote&&g.id==='main'&&shortcut.id!=='Search results'){
        items.splice(1,0,shortcut);
      }
      const heading=g.id!=='main'&&!galleryGroup?'<h2>'+esc(g.label)+'</h2>':'';
      const note=g.id==='invasive'||g.id==='native'?wildlifeIntro(g.id):'';
      return '<section class="topic-group topic-'+g.id+'">'+heading+note+'<div class="study-grid">'+items.map(tile).join('')+'</div></section>';
    });
    results.innerHTML=sections.join('')||'<div class="no-match panel centre">'+icon('search',30)+'<h2>No matching subtopics</h2><p>Try a different search term or browse the whole category.</p>'+button('reset-subtopics','Show all subtopics','solid')+'</div>';
  }
  input.addEventListener('input',()=>{galleryQuery=input.value;refresh();});
  input.addEventListener('keydown',e=>{if(e.key==='Escape'){e.preventDefault();input.value=galleryQuery='';refresh();}});
  document.getElementById('category-search').addEventListener('submit',e=>{
    e.preventDefault();
    const tiles=results.querySelectorAll('.subtopic');
    if(tiles.length===1)tiles[0].click();
    else tiles[0]?.focus();
  });
  refresh();
}

// A location is essential to the meaning of an invasive-species question.
function wildlifeIntro(group){
  const note=group==='native'
    ?'Native animals occur naturally in a region. Some also live on other continents.'
    :'An introduced animal can be invasive where it causes harm. These questions name the affected places, including islands in the Antarctic region.';
  return '<p class="field-intro">'+note+'</p>';
}
function fieldNote(id,t){
  let msg='';
  if(id==='nature'&&t==='Invasive animals in the Antarctic region'){
    msg='These cases cover maritime Antarctica and subantarctic islands. The questions identify where each animal was found and where it has since been removed.';
  }else if(id==='nature'&&t==='@invasive'){
    msg='An animal’s status depends on the place. Antarctic examples include nearby islands and historical cases.';
  }else if(id==='parks'){
    msg='These questions also appear in each country’s study set. Your progress carries over. The North Korea set covers nature parks and protected reserves.';
  }else if(id==='north-korea'&&t==='Nature parks & reserves'){
    msg='This set uses the local and international designations of each protected area.';
  }
  return msg?'<p class="subject-note">'+msg+'</p>':'';
}
function fieldReading(id,t){
  const f=window.ETUDE_FIELD,common=window.STUDY_READING[id]||[];
  const more=window.etudeSubjects.extra[id];
  if(more&&(t==='@'+more.key||more.list.includes(t)))return more.links;
  if(more&&t==='All topics')return [...common,...more.links,...(id==='nature'?Object.values(f.areaRefs).flatMap(a=>a.slice(0,1)):f.parkRefs[f.countries[id]]||[])];
  const grouped=groups=>Object.entries(groups).flatMap(([label,links])=>links.slice(0,2).map(([name,url])=>[label+' · '+name,url]));
  if(id==='parks')return f.parkRefs[t]||grouped(f.parkRefs);
  if(f.parkTitles[id]===t)return f.parkRefs[f.countries[id]];
  if(id==='nature'){
    const index=Math.max(f.topics.native.indexOf(t),f.topics.invasive.indexOf(t));
    if(index>=0)return f.areaRefs[f.regions[index]].concat(common.slice(-1));
    if(t==='@native'||t==='@invasive')return common.slice(-1).concat(grouped(f.areaRefs));
    if(t==='All topics')return common.concat(grouped(f.areaRefs));
  }
  if(f.countries[id]&&t==='All topics')return common.concat(f.parkRefs[f.countries[id]]);
  return common;
}
function studySuggestions(id){
  const f=window.ETUDE_FIELD;
  const routes={
    nature:[
      [f.topics.native[0],'North American wildlife and adaptations'],
      [f.topics.invasive[0],'Invasive species in the Great Lakes and beyond'],
      [f.topics.invasive[1],'Beavers in Patagonia'],
      [f.topics.native[6],'Antarctic food webs'],
      ['@invasive','Invasive animals across all seven continents']
    ],
    oceans:[['Atlantic Ocean','Atlantic islands and exploration'],['Currents, tides & waves','Tides and ocean currents'],['Seafloor & trenches','Deep-sea geography']],
    water:[['The Great Lakes','The five Great Lakes'],['World rivers','Rivers, cities and drainage basins'],['Straits & canals','Natural straits and human-made canals'],['Wetlands & waterfalls','Famous waterfalls and wetlands']],
    parks:[['United States','Yellowstone and other U.S. parks'],['Canada','Banff and Canada’s national parks'],['China','China’s first group of national parks'],['All topics','Parks and reserves around the world']]
  };
  const more=window.etudeSubjects.extra[id];
  if(more)(routes[id]??=[]).push(['@'+more.key,more.name]);
  if(!routes[id]&&window.etudeSubjects.art[id])routes[id]=studyCatalog.byID.get(id).topics.slice(0,3).map(t=>[t,t]);
  if(!routes[id])return '';
  return '<details class="study-suggestions"><summary>Study suggestions</summary><ul>'+
    routes[id].map(([key,label])=>'<li>'+button('study:'+key,'<b>(S)</b> '+esc(label),'text link')+'</li>').join('')+
    '</ul></details>';
}
