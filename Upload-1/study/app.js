'use strict';
const app=document.getElementById('app');
const header=document.getElementById('header');
const modal=document.getElementById('dialog');
const statusBox=document.getElementById('notice');
const paths={
  flame:'M12 22C3 22 2 13 7 8c0 4 2 4 2 4 0-3 5-6 3-10 6 3 10 11 7 16-1 2-4 4-7 4Zm0 0c-4-1-3-5 0-8 0 2 5 6 0 8',
  focus:'M3 9V4h5m8 0h5v5m0 6v5h-5M8 20H3v-5',
  shrink:'M8 3v5H3m13-5v5h5m0 8h-5v5M8 21v-5H3',
  down:'m6 9 6 6 6-6',
  dots:'M5 12h.5m6.25 0h.5m6.25 0h.5M5 11.7v.6m7-.6v.6m7-.6v.6',
  undo:'m8 4-5 5 5 5M4 9h10a6 6 0 1 1 0 12H9',
  clock:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0ZM12 6v6l4 2',
  sidebar:'M3 4h18v16H3zM9 4v16',
  collapse:'M11 5l-7 7 7 7m8-14-7 7 7 7',
  brain:'M12 6a4 4 0 0 0-8 0C0 9 3 12 3 12c-3 4 1 7 3 6 1 5 6 4 6 0V6a4 4 0 0 1 8 0c4 3 1 6 1 6 3 4-1 7-3 6-1 5-6 4-6 0M8 9c4 1 4 5 4 5m5-5c-4 1-5 5-5 5',
  ask:'M5 4h14a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H9l-5 4v-4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2zm4 6a2.5 2.5 0 1 1 4 2l-1.5 1m0 2h.1',
  search:'M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 0 1 15 0Zm-2 5.5 5 5',
  idea:'M9 18v-2a7 7 0 1 1 6 0v2zm1 3h4M9 9a3 3 0 0 1 3-3',
  person:'M16 8a4 4 0 1 1-8 0 4 4 0 0 1 8 0ZM4 21a8 7 0 1 1 16 0Z',
  book:'M12 6Q7 2 2 5v15q5-3 10 0 5-3 10 0V5q-5-3-10 1v14',
  spark:'M10 3C9 10 8 11 2 12c6 1 7 2 8 9 1-7 2-8 8-9-6-1-7-2-8-9ZM19 2v6m-3-3h6m-2 11v5m-2.5-2.5h5',
  globe:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0ZM2 12h20M12 2C5 8 5 16 12 22 19 16 19 8 12 2Z',
  stars:'M12 2 9 8l-7 1 5 5-1 7 6-3.5 6 3.5-1-7 5-5-7-1Z',
  grid:'M3 3h7v7H3zm11 0h7v7h-7zM3 14h7v7H3zm11 0h7v7h-7z',
  history:'M3 11a9 9 0 1 1 1.6 6M3 5v6h6m3-4v6l3 2',
  bank:'M2 9h20L12 3 2 9Zm3 3v6m5-6v6m4-6v6m5-6v6M2 21h20',
  sun:'M17 12a5 5 0 1 0-10 0 5 5 0 1 0 10 0Zm-5-10v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5',
  art:'M12 2a10 10 0 1 0 0 20c6 0-2-7 5-7s7-13-5-13ZM7 9h.1m4-3h.1m5 2h.1M6 14h.1',
  lab:'M8 3h8m-6 0v7l-6 9q-1 2 1 2h14q2 0 1-2l-6-9V3M8 14h8',
  math:'M4 7h6m-3-3v6m7-3h6M4 15l5 5m0-5-5 5m10-4h6m-6 4h6',
  bookmark:'M6 3h12a1 1 0 0 1 1 1v17l-7-5-7 5V4a1 1 0 0 1 1-1Z',
  shuffle:'M3 6h2c6 0 7 12 13 12h3m-3-3 3 3-3 3M3 18h2q2 0 4-3m6-7q1-2 3-2h3m-3-3 3 3-3 3',
  volume:'M3 9h4l5-5v16l-5-5H3zM16 8q4 4 0 8m3-11q7 7 0 14',
  settings:'M3 6h9m5 0h4M3 18h3m5 0h10M3 12h4m5 0h9M17 6a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0ZM12 12a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0ZM11 18a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0Z',
  cards:'M4 8 2 8.5l3 12 13-3-.4-2M8 3l14 2-2 12-14-2z',
  quiz:'M4 6l1.8 2 3-4M12 6h9M4 13l1.8 2 3-4m3.2 2h9M4 20h3m5 0h9',
  podcast:'M3 16v-5a9 9 0 0 1 18 0v5M3 12h4v8H5a2 2 0 0 1-2-2zm18 0h-4v8h2a2 2 0 0 0 2-2z',
  test:'M8 5H5v17h14V5h-3M8 2h8v5H8Zm0 10h8m-8 5h5',
  game:'M7 5h10c4 0 5 7 5 12q0 5-5-1H7q-5 6-5 1C2 12 3 5 7 5ZM8 9v5m-2.5-2.5h5M16 12h.1m2-2h.1',
  flip:'M3 8q6-8 17 0m0-5v5h-5M21 16q-6 8-17 0m0 5v-5h5',
  prev:'M15 5l-7 7 7 7',next:'M9 5l7 7-7 7',close:'M6 6l12 12M6 18 18 6',check:'M4 12l5 5L20 6',
  play:'M6 3v18l15-9Z',pause:'M7 5v14M17 5v14',
  code:'M7 7l-5 5 5 5m10-10 5 5-5 5M14 3l-4 18',
  timer:'M12 7v5l3 2m6-1a9 9 0 1 1-18 0 9 9 0 1 1 18 0ZM9 1h6',
  calendar:'M3 5h18v16H3zM7 3v4m10-4v4M3 10h18m-14 4h1m3 0h1m3 0h1m-9 3h1m3 0h1',
  leaf:'M12 1l-2.1 4-2.3-1.2 1.2 7L5.1 7.1l-.5 2.5-3-.6 1.3 4.4L1 14l6 4.5-.7 2.1 5.2-.8-.2 3h1.4l-.2-3 5.2.8-.7-2.1 6-4.5-1.9-.6L22.4 9l-3 .6-.5-2.5-3.7 3.7 1.2-7L14.1 5Z'
};
function icon(name,size=19,filled=false){
  return '<svg aria-hidden="true" width="'+size+'" height="'+size+'" viewBox="0 0 24 24" fill="'+(filled||name==='leaf'?'currentColor':'none')+'" stroke="currentColor" stroke-width="'+(name==='leaf'?0:1.85)+'" stroke-linecap="round" stroke-linejoin="round"><path d="'+paths[name]+'"/></svg>';
}
function esc(s){return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
function button(action,html,style='',extra=''){
  return '<button type="button" data-do="'+esc(action)+'" class="'+style+'" '+extra+'>'+html+'</button>';
}
function tool(name,action,label,active=false){
  return button(action,icon(name,20,active),'tool '+(active?'selected':''),'aria-label="'+esc(label)+'" title="'+esc(label)+'"');
}
function shuffle(arr){
  const copy=[...arr];
  for(let i=copy.length-1;i>0;i--){
    const j=Math.floor(Math.random()*(i+1));
    [copy[i],copy[j]]=[copy[j],copy[i]];
  }
  return copy;
}
let noticeTimer;
function notice(s){
  clearTimeout(noticeTimer);statusBox.hidden=false;statusBox.textContent=s;
  noticeTimer=setTimeout(()=>statusBox.hidden=true,5200);
}
const rootPath=new URL('./',document.baseURI).pathname;
const prefix='etude-study-v1:'+rootPath;
const serverKey='etude-ai-server:'+rootPath;
function load(k,fallback){
  try{return JSON.parse(localStorage.getItem(prefix+k))??fallback;}catch{return fallback;}
}
function save(k,v){
  try{localStorage.setItem(prefix+k,JSON.stringify(v));return true;}
  catch{notice('Browser storage is full or blocked. This change lasts until you reload.');return false;}
}
const stats=load('progress',{});
const sets=load('decks',[]);
const groups=Object.fromEntries([...studyCatalog.byID.values()].map(item=>[item.id,item.topics]));
const countryIcons=['history','art','idea','person','globe','bank'];
const topicIcons=['globe','history','sun','bank','book','art','lab','leaf'];
const generalIcons=['globe','math','lab','history','book','art'];
const modes={cards:'Flashcards',quiz:'Multiple choice',podcast:'Podcast',test:'Practice test',game:'Games'};
function routeSection(){
  const key=new URLSearchParams(location.search).get('app');
  if((key==='pack'||window.etudeEmbedded)&&window.parent&&window.parent!==window)return 'pack';
  return key==='learn'||key==='challenge'||studyCatalog.byID.has(key)?key:'studies';
}
let section=routeSection();
let searchSubset=null;
let direction='mixed';
const flagCodes=new Map(window.ETUDE_COUNTRIES.map(([code,,,,description])=>[description,code]));
function isGeography(){
  return section==='flags'||section==='capitals';
}
function directionCards(cards){
  if(!isGeography()||direction==='mixed')return cards;
  return cards.filter(q=>q.reverse===(direction==='reverse'));
}
const defaultMode=key=>['capitals','flags'].includes(key)?'quiz':'cards';
let topic='All topics',mode=defaultMode(section),deck=[],position=0,flipped=false,session=null;
let timer,track=0,playing=false,rate=1,pausedLine=0;
let code='',server='',generating=null,aiDraft=null;
try{server=localStorage.getItem(serverKey)||'';}catch{}
if(!server&&location.protocol!=='file:')fetch('./ai-config.json').then(r=>r.json()).then(data=>{
  if(!server&&data.serverUrl)server=endpoint(data.serverUrl);
}).catch(()=>{});
let localAvailable = false;
const modelOptions = {expectedOutputs:[{type:'text',languages:['en']}]};
if(window.LanguageModel?.availability) {
  window.LanguageModel.availability(modelOptions).then(state=>{
    localAvailable = state!=='unavailable';
    const control=document.getElementById('engine');
    if(control&&localAvailable&&!server&&!control.dataset.edited&&!document.getElementById('import')?.value){
      control.value='local';
      changeMethod(control);
    }
  }).catch(()=>{});
}
function pageTitle(){if(section==='challenge')return 'General knowledge test';return studyCatalog.byID.get(section)?.name||(section==='learn'?'Learn anything':'General Studies');}
function allCards(){
  const custom=sets.filter(s=>s.section===section);
  const base=studyCatalog.byID.get(section)?.cards||[];
  return [...base,...custom.flatMap(s=>s.cards)];
}
function mark(q,values){
  stats[q.id]={...stats[q.id],...values};
  save('progress',stats);
}
function rememberGrade(q,right,saveNow=true){
  if(saveNow)review.log();
  if(!right&&record(q).dueAt)stats[q.id]={...stats[q.id],dueAt:Math.min(record(q).dueAt,Date.now()+60000)};
  stats[q.id]={...stats[q.id],known:right,review:!right,seenAt:Date.now()};
  if(saveNow)save('progress',stats);
}
function record(q){return stats[q.id]||{};}
function topicName(){
  if(topic.startsWith('@'))return studyCatalog.byID.get(section)?.collections[topic.slice(1)]?.name||topic;
  return topic==='Search results'&&searchSubset?searchSubset.label:sets.find(s=>s.id===topic)?.title || topic;
}
function mixTopics(cards){
  const piles=new Map();
  for(const q of cards){
    if(!piles.has(q.topic))piles.set(q.topic,[]);
    piles.get(q.topic).push(q);
  }
  const mixed=[];
  while(mixed.length<cards.length){
    for(const pile of piles.values())if(pile.length)mixed.push(pile.shift());
  }
  return mixed;
}
// Only built-in topics appear in shareable links. Personal sets and search terms stay private.
function validTopic(section,requested){
  const item=studyCatalog.byID.get(section);
  if(item && requested){
    if(item.topics.includes(requested)||item.periods.includes(requested))return requested;
    if(Object.hasOwn(item.collections,requested))return '@'+requested;
  }
  return 'All topics';
}
// Each category has a gallery URL. An explicit topic (including "all") opens study mode.
// Searches and private titles never appear in a shared URL.
let inGallery=false;
function updateTopicURL(push=false){
  const url=new URL(location.href),value=topic.replace(/^@/,'');
  if(inPack())return;
  if(section==='studies')url.searchParams.delete('app');
  else url.searchParams.set('app',section);
  url.searchParams.delete('topic');
  url.searchParams.delete('direction');
  if(!inGallery&&studyCatalog.byID.has(section)){
    url.searchParams.set('topic',validTopic(section,value)==='All topics'?'all':value);
    if(isGeography()&&direction!=='mixed')url.searchParams.set('direction',direction);
  }
  if(push||url.href!==location.href){
    try{history[push?'pushState':'replaceState']({gallery:inGallery},'',url);}
    catch(err){
      // Some browsers prevent a file URL from changing its query string.
      if(location.protocol!=='file:')throw err;
    }
  }
}
function readRoute(){
  const params=new URLSearchParams(location.search);
  const requested=params.get('topic');
  topic=validTopic(section,requested);
  inGallery=studyCatalog.byID.has(section)&&topic==='All topics'&&requested!=='all';
  direction=!inGallery&&isGeography()&&['forward','reverse'].includes(params.get('direction'))?params.get('direction'):'mixed';
}
function focusPage(restore){
  const target=restore&&[...app.querySelectorAll('.category')].find(el=>el.dataset.do===restore);
  if(target){
    target.focus({preventScroll:true});
    target.scrollIntoView({block:'nearest'});
  }else{
    window.scrollTo(0,0);
    const title=app.querySelector('h1');
    if(title){title.tabIndex=-1;title.focus({preventScroll:true});}
  }
}
function openLesson(id){
  inGallery=false;galleryFocus=id;
  direction=id==='~forward'?'forward':id==='~reverse'?'reverse':'mixed';
  topic=id.startsWith('~')?'All topics':id;
  mode=defaultMode(section);
  updateTopicURL(true);reset();focusPage();
}
function showGallery(){
  studio.leave();
  topic='All topics';inGallery=true;direction='mixed';
  updateTopicURL(true);reset();focusPage('study:'+galleryFocus);
}
function fillDeck(){
  const all=allCards(), pool=directionCards(all);
  if(topic==='All topics')deck=mixTopics(section==='everything'?shuffle(pool):pool);
  else if(topic.startsWith('@')){
    const group=studyCatalog.byID.get(section);
    deck=mixTopics(pool.filter(q=>studyCatalog.inTopic(group,q,topic)));
  }
  else if(topic==='Search results'&&searchSubset)deck=searchSubset.cards;
  else if(topic==='Due now')deck=all.filter(review.due);
  else if(topic==='Saved')deck=all.filter(q=>record(q).saved);
  else if(topic==='Review later')deck=all.filter(q=>record(q).review);
  else deck=(sets.some(s=>s.id===topic)?all:pool).filter(q=>studyCatalog.inTopic(studyCatalog.byID.get(section),q,topic));
  if(studyCatalog.byID.has(section))deck=studyLevels.order(deck,section);
  position=0;flipped=false;
}
function stop(){
  studyLevels.stop();clearInterval(timer);window.studyVoice.stop();playing=false;
}
function reset(){
  review.reset();
  updateTopicURL();stop();session=null;track=0;pausedLine=0;
  if(inGallery){deck=[];position=0;flipped=false;}
  else fillDeck();
  render();
}
function chooseSection(value,push=true){
  if(section==='challenge')knowledgeTest.exit();
  studio.leave();
  const from=section;
  const wasGallery=inGallery;
  const item=studyCatalog.byID.get(value);
  if(from!==value){
    galleryQuery=galleryGroup=galleryFocus=gallerySuggestion='';
    searchSubset=null;
  }
  if(from==='studies'&&item){
    lastCategory=value;
    const terms=studyCatalog.normalize(browse.query).split(' ').filter(Boolean);
    const match=studyCatalog.match(item,terms,sets.filter(s=>s.section===value));
    // Keep the complete gallery visible, surfacing a match next to All topics.
    if(match?.rank===1)gallerySuggestion=match.topic.id;
    if(match?.rank===2)searchSubset={label:browse.query.trim(),cards:match.cards};
  }
  if(value==='studies'&&from==='studies')browse={query:'',group:'All categories',region:'All regions',sort:'featured'};
  section=value;topic='All topics';direction='mixed';mode=defaultMode(value);aiDraft=null;inGallery=!!item;
  if(!push)readRoute();
  if(push&&value!==from)updateTopicURL(true);
  reset();
  const restore=value==='studies'&&from!=='studies'?'section:'+lastCategory:
    from===value&&inGallery&&!wasGallery?'study:'+galleryFocus:'';
  focusPage(restore);
}
window.addEventListener('popstate',()=>{
  generating?.abort();
  if(modal.open){delete modal.dataset.returnForm;modal.close();}
  document.querySelector('.pref-dialog[open]')?.close();
  chooseSection(routeSection(),false);
});
function topbar(){
  header.innerHTML=window.etudeNavigation(section==='learn'?'learn':'studies');
  document.title=(!inGallery&&studyCatalog.byID.has(section)?topicName()+' · ':'')+pageTitle()+' · Étude';
}
function source(q){
  if(q.packId)return q.pageNum?'<small>From your study pack · p. '+esc(q.pageNum)+'</small>':'';
  const birth=q.birth?'<div class="birthday">'+icon('calendar',16)+'<span>Born · '+esc(q.birth)+'</span></div>':'';
  const image=q.reverseFlag&&mode!=='cards'?flagGraphic(q,true):'';
  if(q.page)return birth+'<a class="simple" href="./study/canada.pdf#page='+q.page+'" target="_blank" rel="noopener">Study guide · p. '+q.page+'</a>';
  return birth+image+(q.set?'<small>AI-generated · Check key facts against your sources.</small>':'');
}
function flagGraphic(q,small=false){
  if(!q.flag&&!q.reverseFlag)return '';
  return '<img class="flag-picture'+(small?' mini':'')+'" src="./study/flags/'+(q.flag||q.reverseFlag)+'.svg" alt="'+esc(q.description||'National flag')+'">';
}
function picture(q){
  return '<div class="card-art audio-art">'+cardPicture(q,true)+'</div>';
}
function questionHeading(q){
  return '<h2>'+esc(q.caption||q.prompt)+'</h2>'+(q.flag?flagGraphic(q):'');
}
function render(){
  if(inPack()){packFrame();return;}
  topbar();
  if(section==='studies'){displayDirectory();return;}
  if(section==='challenge'){knowledgeTest.render();return;}
  if(inGallery){displayGallery();return;}
  if(section==='learn'&&topic==='All topics'){app.innerHTML=learnHome();return;}
  if(section==='learn'&&topic==='new'){app.innerHTML=learnHome();return;}
  studio.frame();
}
function activity(){
  if(!deck.length)return '<div class="panel centre">'+icon(topic==='Saved'?'bookmark':'history',36)+'<h2>'+esc(topic)+'</h2><p>'+(topic==='Saved'?'Bookmark a question to find it here.':'Missed questions and cards you mark for review will appear here.')+'</p>'+button('filter:All topics','Browse all topics','solid')+'</div>';
  if(session?.result)return results();
  if(mode==='quiz')return quiz();
  if(mode==='test')return test();
  if(mode==='podcast')return podcast();
  if(mode==='game')return games();
  return flashcards();
}
function tag(q){return '<span class="tag">'+esc(q.era||q.topic)+'</span>';}
function streak(s){
  return s?.streak>=2?'<span class="streak">'+icon('stars',15,true)+s.streak+' in a row</span>':'';
}
function toolbar(q,allowShuffle=false){
  return '<div class="tools">'+tag(q)+streak(session)+'<div class="row">'+(allowShuffle?tool('shuffle','shuffle','Shuffle cards'):'')+tool('volume','listen','Read aloud')+tool('bookmark','save',record(q).saved?'Remove bookmark':'Bookmark',record(q).saved)+'</div></div>';
}
function progress(n,total){
  return '<div class="progress" aria-label="'+n+' of '+total+'"><span style="width:'+(100*n/total)+'%"></span></div>';
}
// The deadline belongs to the activity. The bar only displays it, so a
// throttled or hidden tab cannot add time or affect scoring.
const countdown=(()=>{
  function state(ms,total){
    const fraction=Math.min(1,Math.max(0,ms/total));
    // A short reveal can start on a fractional second (e.g. 3.2 s).
    const seconds=Math.min(Math.ceil(total/100)/10,Math.ceil(Math.max(0,ms)/1000));
    const reduced=document.documentElement?.dataset.motion==='off';
    const width=reduced?Math.min(1,seconds*1000/total):fraction;
    return {seconds,width:width*100+'%',phase:!seconds?'empty':fraction<=0.3?'urgent':fraction<=0.55?'warning':'normal'};
  }
  function markup(id,label,total,ms=total,extra=''){
    const {seconds,width,phase}=state(ms,total);
    return '<div class="countdown" id="'+id+'" data-phase="'+phase+'">'+
      '<div class="countdown-line"><span class="eyebrow">'+esc(label)+'</span>'+extra+
      '<span class="time-value" role="timer" aria-atomic="true" aria-live="off">'+icon('timer',18)+
      '<b>'+seconds+'s</b></span></div>'+
      '<div class="time-track" aria-hidden="true"><span class="time-fill" style="width:'+width+'"></span></div></div>';
  }
  function follow(id,total,end){
    const el=document.getElementById(id);
    if(!el)return;
    const number=el.querySelector('.time-value b'),fill=el.querySelector('.time-fill');
    let prior=-1;
    function draw(){
      if(!el.isConnected)return;
      const ms=end-Date.now();
      const {seconds,width,phase}=state(ms,total);
      if(fill.style.width!==width)fill.style.width=width;
      if(el.dataset.phase!==phase)el.dataset.phase=phase;
      if(prior!==seconds){number.textContent=seconds+'s';prior=seconds;}
      if(ms>0)requestAnimationFrame(draw);
    }
    draw();
  }
  return {markup,follow};
})();
function flashcards(){return studio.cards();}
function startSet(kind,n,source=deck){
  stop();
  // Randomize ties, then favour cards that have gone the longest without practice.
  const pool=studyLevels.order(shuffle(source),section,true);
  const seen=new Set(),first=[],remaining=[];
  for(const q of pool){
    // Keep the opposite direction of a geography clue out of the same round when possible.
    if(q.place&&seen.has(q.place))remaining.push(q);
    else first.push(q);
    if(q.place)seen.add(q.place);
  }
  const level=studyLevels.level(section);
  // When the round uses a whole small subtopic, lead with the chosen
  // difficulty. Otherwise even the first question would be completely random.
  const selected=[...first,...remaining].slice(0,n);
  const list=(kind==='quiz'&&source.length<=n?selected:shuffle(selected)).map(q=>({
    ...q,options:shuffle(q.place?window.etudeGeographyOptions(q,level):q.options)
  }));
  session={kind,list,i:0,streak:0,answers:[],start:Date.now(),result:false};
}
function activeQuestion(){
  return session?.list?.[session.i]||(mode==='cards'?review.current():deck[mode==='podcast'?track:position]);
}
const letters=['A','B','C','D'];
function choices(s,locked){
  const q=s.list[s.i],value=s.answers[s.i];
  const pictures=q.id.startsWith('pickflag-');
  return '<div class="choices'+(pictures?' flag-options':'')+'">'+q.options.map((option,i)=>{
    const on=option===value;
    const color=locked?(option===q.answer?'right':on?'wrong':''):(on?'picked':'');
    const content=pictures?flagGraphic({flag:flagCodes.get(option),description:option},true):esc(option);
    return button('choice:'+i,'<b>'+letters[i]+'</b>'+content,'choice '+color,locked?'disabled':'aria-pressed="'+on+'"');
  }).join('')+'</div>';
}
function advanceControl(last){
  const hint='<small id="advance-hint">Press <kbd>Enter</kbd>, <kbd aria-label="Right arrow">→</kbd> or <kbd>Space</kbd> to '+(last?'see results':'continue')+'</small>';
  return '<div class="end advance-control">'+hint+button('advance',last?'See results':'Next question','solid',
    'aria-keyshortcuts="Enter ArrowRight Space" aria-describedby="advance-hint"')+'</div>';
}
function quiz(){
  if(!session&&studyLevels.seconds(section))return studyLevels.ready();
  if(!session)startSet('quiz',StudyPrefs.round);
  const s=session,q=s.list[s.i],answered=s.answers[s.i]!==undefined;
  const duration=studyLevels.seconds(section)*1000;
  const label='Question '+(s.i+1)+' of '+s.list.length;
  const meter=duration?countdown.markup('round-clock',label,duration,answered?s.leftMs:duration):
    '<p class="eyebrow">'+label+'</p>'+progress(s.i+1,s.list.length);
  return '<article class="panel exercise">'+toolbar(q)+meter+questionHeading(q)+choices(s,answered)+
  (answered?'<div class="feedback '+(s.answers[s.i]===q.answer?'positive':'negative')+'"><strong>'+(s.answers[s.i]===q.answer?'✓ Correct!':(s.answers[s.i]===null?'Time’s up. ':'')+'Correct answer · '+esc(q.answer))+'</strong><p>'+esc(q.explanation)+'</p>'+source(q)+'</div>'+advanceControl(s.i===s.list.length-1):'')+'</article>'+(answered?studio.answerButtons(q):'');
}
function test(){
  if(!session){
    const lengths=[...new Set([5,10,20,40,50,75,100].map(n=>Math.min(n,deck.length)))];
    return '<div class="panel setup"><div><span class="tag">'+esc(topicName())+'</span><h2>Practice test</h2><p>Choose your answers and flag questions by skipping them. Check your score and explanations after you submit.</p><label>Questions<select id="length">'+lengths.map(n=>'<option '+(n===Math.min(10,deck.length)?'selected':'')+'>'+n+'</option>').join('')+'</select></label>'+
    button('start-test','Start test','solid')+'</div><div class="art '+(studyCatalog.byID.get(section)?.art||'books')+'"></div></div>';
  }
  const s=session,q=s.list[s.i];
  return '<div class="panel exercise"><div class="between"><strong>Question '+(s.i+1)+' of '+s.list.length+'</strong><small>'+s.answers.filter(Boolean).length+' answered</small></div>'+
  (s.list.length>20?
    '<label class="test-jump">Jump to<select id="jump-question">'+s.list.map((_,i)=>'<option value="'+i+'" '+(s.i===i?'selected':'')+'>Question '+(i+1)+(s.answers[i]?' · Answered':' · Unanswered')+'</option>').join('')+'</select></label>'+progress(s.answers.filter(Boolean).length,s.list.length):
    '<div class="jump">'+s.list.map((_,i)=>button('jump:'+i,i+1,(i===s.i?'solid':s.answers[i]?'picked':''))).join('')+'</div>')+
  questionHeading(q)+choices(s,false)+'<div class="between">'+button('jump:'+Math.max(0,s.i-1),'Previous','',s.i?'':'disabled')+
  (s.i===s.list.length-1?'':button('jump:'+(s.i+1),s.answers[s.i]?'Next':'Skip'))+button('submit','Submit test','solid')+'</div></div>';
}
function finish(){
  stop();const s=session;
  s.result=true;
  s.score=s.list.reduce((n,q,i)=>{
    const correct=q.answer===s.answers[i];
    if(s.kind==='test')rememberGrade(q,correct,false);
    return n+Number(correct);
  },0);
  if(s.kind==='test'){save('progress',stats);review.log(s.list.length);}
  render();
  if(s.score===s.list.length)StudyPrefs.play('win',app.querySelector('#activity h2'));
}
function results(){
  const s=session;
  const misses=s.list.filter((q,i)=>q.answer!==s.answers[i]);
  const heading=s.kind==='buzz'?'Buzzer round · '+s.points+' points':modes[mode]+' results';
  return '<article class="panel exercise"><div class="eyebrow">'+esc(heading)+'</div><h2>'+s.score+' / '+s.list.length+' correct</h2><p>'+ (misses.length?misses.length+' added to Review later.':'Perfect round!')+'</p><div class="row actions">'+button('restart',mode==='game'?'Choose game':'New round','solid')+
  (misses.length?button('retry','Practise misses'):'')+
  '</div><p>'+Math.round(100*s.score/s.list.length)+'% accuracy</p>'+review.recommendations(s.list.map((q,i)=>({q,weak:s.answers[i]!==q.answer})))+s.list.map((q,i)=>'<section class="review">'+(q.flag?flagGraphic(q,true):'')+'<strong>'+(s.answers[i]===q.answer?'✓ ':'× ')+esc(q.prompt)+'</strong><p>Your answer · '+esc(s.answers[i]||'Skipped')+'</p><b>Answer · '+esc(q.answer)+'</b><p>'+esc(q.explanation)+'</p>'+source(q)+'</section>').join('')+'</article>';
}
const answerPause=3200;
function playLines(i=0){
  clearTimeout(timer);
  const q=deck[track];
  const lines=[(track===0?'Welcome to Étude. Today we’re studying '+pageTitle()+'. ':'')+q.prompt,q.answer+'. '+(q.birth?'Born '+q.birth+'. ':'')+q.explanation];
  playing=true;pausedLine=i;render();
  const spoken=lines[i].replaceAll('¢',' cents').replaceAll(' • ','. ').replaceAll('°',' degrees');
  studyVoice.read(spoken,rate,i,()=>{
    if(!playing)return;
    if(i===0){
      const end=Date.now()+answerPause;
      document.getElementById('podcast-pause').innerHTML=countdown.markup('answer-clock','Answer in',answerPause);
      countdown.follow('answer-clock',answerPause,end);
      timer=setTimeout(()=>playLines(1),answerPause);
      return;
    }
    if(track+1<deck.length){timer=setTimeout(()=>{track++;playLines(0);},450);}
    else{stop();track=0;pausedLine=0;render();notice('Episode finished.');}
  },audioFail);
}
function audioFail(){
  // A failed read-aloud must never reset a timed question.
  if(playing){stop();render();}else window.studyVoice.stop();
  notice('Audio couldn’t start. Try a browser with an English voice or read the transcript.');
}
function seek(n,resume=playing){
  stop();track=(n+deck.length)%deck.length;pausedLine=0;
  if(resume)playLines();else render();
}
function podcast(){
  const q=deck[track];
  return '<article class="panel audio"><div class="between">'+tag(q)+'<small>Segment '+(track+1)+' of '+deck.length+'</small></div>'+picture(q)+'<h2>'+esc(topicName()==='All topics'?pageTitle():topicName())+'</h2>'+
  '<p>'+esc(q.prompt)+'</p>'+(playing&&pausedLine?'<strong>'+esc(q.answer)+'</strong>':'')+'<div id="podcast-pause"></div><input type="range"  min="1" max="'+deck.length+'" value="'+(track+1)+'" aria-label="Choose audio segment" id="seek">'+
  '<div class="player">'+tool('prev','rewind','Previous segment')+button('play',icon(playing?'pause':'play',25,true),'solid listen','aria-label="'+(playing?'Pause':'Play')+'"')+
  tool('next','forward','Next segment')+'<select id="speed" aria-label="Playback speed">'+[.75,1,1.25,1.5].map(n=>'<option value="'+n+'" '+(rate===n?'selected':'')+'>'+n+'×</option>').join('')+'</select></div><small>Listen for the question, then answer during the three-second pause.</small>'+
  '<details><summary>Transcript</summary><p>'+esc(q.prompt)+'</p><strong>'+esc(q.answer)+'</strong><p>'+esc(q.explanation)+'</p>'+source(q)+'</details></article>';
}
function games(){
  if(!session)return '<div class="panel exercise"><h2>Pick a game</h2><div class="gameList">'+
    [['buzz','timer','Buzzer round','Reveal one word at a time. Buzz in early for more points.'],['match','grid','Match pairs','Connect each clue to its answer in as few moves as possible.']].map(([id,ic,title,desc])=>
    button(id,icon(ic,29)+'<div><strong>'+title+'</strong><p>'+desc+'</p></div>','gamePick',id==='match'&&new Set(deck.map(q=>q.answer)).size<2?'disabled':'')).join('')+
    (new Set(deck.map(q=>q.answer)).size<2?'<small>Match pairs needs two different answers. Select a larger topic.</small>':'')+'</div>';
  const s=session;
  if(s.kind==='match'){
    if(s.done.size===s.list.length)return '<div class="panel centre"><h2>All pairs matched!</h2><p>'+s.moves+' tries · '+s.list.length+' pairs</p>'+button('match','Play again','solid')+button('restart','Choose game')+'</div>';
    function tile(q,side){
      return button(side+':'+q.id,(side==='clue'&&q.flag||side==='pair'&&q.id.startsWith('pickflag-'))?flagGraphic(q,true):esc(side==='clue'?q.prompt:q.answer),s.done.has(q.id)?'right':s.left===q.id?'picked':'',s.done.has(q.id)?'disabled':'');
    }
    return '<div class="panel exercise"><div class="between"><strong>Match pairs · '+s.moves+(s.moves===1?' try':' tries')+'</strong>'+button('restart','End game','text')+'</div><p>Choose a clue, then its answer.</p><div class="pairs"><div>'+s.list.map(q=>tile(q,'clue')).join('')+'</div><div>'+s.right.map(q=>tile(q,'pair')).join('')+'</div></div></div>';
  }
  const q=s.list[s.i],answered=s.answers[s.i]!==undefined;
  return '<div class="panel exercise"><div class="between"><strong>Buzzer · '+(s.i+1)+' / '+s.list.length+'</strong><strong>'+s.points+' pts</strong>'+button('restart','End game','text')+'</div>'+streak(s)+
   (!s.frozen&&s.revealMs?countdown.markup('clue-clock','Full clue in',s.revealMs):'')+
   (q.flag?flagGraphic(q):'')+'<h2 id="words">'+esc(s.frozen?q.prompt.split(' ').slice(0,s.words).join(' '):'')+'</h2>'+
   (s.frozen?choices(s,answered):button('freeze','Buzz in!','solid buzz'))+
   (answered?'<div class="feedback"><strong>'+esc(q.prompt)+'</strong><p>'+esc(q.answer)+' · '+esc(q.explanation)+'</p>'+source(q)+'</div>'+button('advance',s.i===s.list.length-1?'See score':'Next clue','solid'):'')+'</div>';
}
function buzzRound(){
  const s=session;
  const words=s.list[s.i].prompt.split(' '),pace=440;
  // The first word appears immediately. Buzzing freezes the clue, never the answer.
  s.words=0;s.frozen=false;s.revealMs=(words.length-1)*pace;
  render();
  if(s.revealMs)countdown.follow('clue-clock',s.revealMs,Date.now()+s.revealMs);
  const update=()=>{
    s.words++;
    document.getElementById('words').textContent=words.slice(0,s.words).join(' ');
    if(s.words>=words.length){clearInterval(timer);s.frozen=true;render();}
  };
  timer=setInterval(update,pace);update();
}

function openDialog(title,body){
  modal.innerHTML='<div class="between"><h2>'+esc(title)+'</h2>'+tool('close','dismiss','Close dialog')+'</div>'+body;
  modal.setAttribute('aria-label',title);
  if(!modal.open)modal.showModal();
}
function endpoint(value){
  let url;
  try{url=new URL(value.trim());}catch{throw Error('Enter your AI Worker’s HTTPS address.');}
  if(url.protocol!=='https:'||url.username||url.password||url.search||url.hash||!['/','/health','/topics','/generate'].includes(url.pathname))
    throw Error('Use the Worker’s HTTPS address, with no other path or credentials.');
  return url.origin;
}
function readConnection(){
  const address=document.getElementById('server').value.trim();
  const secret=document.getElementById('access').value.trim();
  if(/^sk-/.test(secret))throw Error('Use your access code here. An API key belongs in Worker secrets.');
  const checked=address?endpoint(address):'';
  if(!checked&&secret)throw Error('Enter the matching Worker address.');
  server=checked;code=secret;
  try{if(server)localStorage.setItem(serverKey,server);else localStorage.removeItem(serverKey);}catch{notice('Connected for this visit only.');}
}
async function requestWorker(path,signal,body){
  if(!server||!code)throw Error('Enter your Worker address and access code in Settings, or choose another AI option.');
  const response=await fetch(endpoint(server)+path,{signal,method:body?'POST':'GET',redirect:'error',
    headers:{Authorization:'Bearer '+code,...(body?{'Content-Type':'application/json'}:{})},
    body:body?JSON.stringify(body):undefined});
  const data=await response.json().catch(()=>({}));
  if(response.status===404)throw Error('Update your Worker with the included ai-backend folder to enable this feature.');
  if(!response.ok)throw Error(data.error||'Check your Worker address, access code and allowed origin.');
  return data;
}
function aiSettings(){
  openDialog('Settings and code','<h3>AI connection</h3><p>Use a compatible on-device model or connect your Étude Worker. The access code lasts until you reload this page.</p>'+
    '<label>Worker address<input id="server" type="url" placeholder="https://your-worker.workers.dev" value="'+esc(server)+'"></label>'+
    '<label>App access code<input id="access" autocomplete="off" type="password" placeholder="APP_ACCESS_CODE" value="'+esc(code)+'"></label>'+
    '<p class="message" role="status"></p><div class="row">'+button('connect','Test connection')+button('remember','Save settings','solid')+'</div>'+
    '<hr><h3>App source</h3><p>Download the complete GitHub Pages project, including the editable study modules and Cloudflare Worker.</p><div class="row">'+button('download',icon('code')+'Download website ZIP','solid')+
    '<a href="./AI_SETUP.md" class="btn" download>AI setup</a></div><p id="download-status" role="status"></p>');
}
function learnHome(){
  const saved=sets.filter(s=>s.section==='learn');
  return '<div class="title"><div><h1>Learn anything</h1><p>Turn a topic or your notes into a set for all five study modes.</p></div></div><div class="learn"><div class="panel exercise">'+generatorForm()+
    '</div><div><div class="art books"></div><h3>Your topics</h3>'+(saved.map(s=>button('filter:'+s.id,esc(s.title)+' <small>'+s.cards.length+' questions</small>','savedset')).join('')||'<p>Generated sets will appear here.</p>')+'</div></div>';
}
function generatorForm(){
  const exp=section!=='learn'||!!sets.find(s=>s.id===topic);
  const regional=studyCatalog.byID.has(section)&&!['canada','general'].includes(section);
  const suggestions=regional?['History','Arts & culture','Inventions & ideas'].map(t=>pageTitle()+' · '+t):section==='canada'?['Arctic exploration','Canadian poets','Provinces and rivers']:['Black holes','French verbs','Ancient Egypt'];
  const focus=exp?(['All topics','Saved','Review later'].includes(topic)?pageTitle():
    regional&&!topicName().startsWith(pageTitle())?pageTitle()+' · '+topicName():topicName()):'';
  const initial=aiDraft||{topic:focus,level:exp?'Challenge':'Intermediate',notes:'',count:5};
  const defaultAI=server&&code?'worker':localAvailable?'local':server?'worker':'paste';
  return '<div id="generation"><label>What would you like to study?<input id="idea" maxlength="150" placeholder="Try a topic, like the moons of Jupiter" value="'+esc(initial.topic)+'"></label>'+
  '<div class="chips">'+suggestions.map(s=>button('suggest:'+s,s)).join('')+'</div>'+
  '<label>Notes or specific questions <small>(optional)</small><textarea rows="3" id="notes" maxlength="6000" placeholder="Paste notes or tell the tutor what to focus on.">'+esc(initial.notes)+'</textarea></label>'+
  '<div class="split"><label>Level<select id="level">'+['Starter','Intermediate','Challenge'].map(s=>'<option '+(s===initial.level?'selected':'')+'>'+s+'</option>').join('')+'</select></label>'+
  '<label>Questions<select id="amount">'+[5,10,20].map(n=>'<option '+(n===initial.count?'selected':'')+'>'+n+'</option>').join('')+'</select></label></div>'+
  '<label>AI source<select id="engine">'+[['local','On-device AI'],['worker','Étude AI server'],['paste','ChatGPT · copy and paste']].map(([id,name])=>'<option value="'+id+'" '+(defaultAI===id?'selected':'')+'>'+name+'</option>').join('')+'</select></label>'+
  '<div id="method">'+methodUI(defaultAI)+'</div><p class="message" role="status"></p><div class="row">'+button('generate',icon('spark',18)+(defaultAI==='paste'?'Import AI questions':'Generate questions'),'solid','id="go"')+button('cancel-ai','Cancel','','id="cancel" hidden')+'</div></div>';
}
function methodUI(method){
  if(method==='paste')return '<p>Copy the request into ChatGPT, then paste its JSON reply below. This option works without an API key.</p>'+button('copy','Copy request')+
   '<textarea aria-label="AI response" id="import" rows="3" placeholder="Paste the AI reply here" maxlength="95000"></textarea>';
  if(method==='local')return '<p>Uses your browser’s built-in English language model. The first use may require a model download on supported devices.</p>';
  return '<p>Your topic, notes and earlier question prompts will go to your Worker and OpenAI. API usage may be billed.</p>'+button('edit-link',server?'Edit AI connection':'Set up AI connection','text link');
}
function formData(){
  const get=id=>document.getElementById(id).value.trim();
  const title=get('idea');
  if(!title)throw Error('Enter a topic first.');
  const sourceDeck=inPack()||section==='learn'&&topic==='new'?[]:deck;
  const previous=sourceDeck.slice(0,200).map(q=>q.prompt);
  return EtudeQuestions.input({topic:title,notes:get('notes'),count:Number(get('amount')),level:get('level'),canada:section==='canada',previous});
}
function promptFor(draft){
  return EtudeQuestions.instructions+'\nUse exactly '+draft.count+' questions. No markdown.\n'+JSON.stringify({...draft,previous:draft.previous.slice(0,24)});
}
function parseReply(s){
  try{return JSON.parse(s.trim().replace(/^\x60{3}(json)?/i,'').replace(/\x60{3}$/,''));}
  catch{throw Error('Paste the full JSON response, including both outer braces.');}
}
async function localQuestions(draft,signal){
  const Model=window.LanguageModel;
  const unavailable='On-device AI is unavailable here. Choose the AI server or the ChatGPT copy-and-paste option.';
  if(!Model)throw Error(unavailable);
  const opts=modelOptions;
  const availability=await Model.availability(opts);
  if(availability==='unavailable')throw Error(unavailable);
  if(availability!=='available')message('Preparing the on-device model…');
  const model=await Model.create({...opts,signal});
  try{
    const questions=[];
    while(questions.length<draft.count){
      signal.throwIfAborted();
      const count=Math.min(5,draft.count-questions.length);
      message('Writing questions '+(questions.length+1)+'–'+(questions.length+count)+'…');
      const batch={...draft,count,previous:[...questions.map(q=>q.prompt),...draft.previous]};
      const reply=await model.prompt(promptFor(batch),{responseConstraint:EtudeQuestions.schema(count),signal});
      questions.push(...EtudeQuestions.validate(parseReply(reply),batch));
    }
    return {questions};
  }finally{model.destroy();}
}
function message(t){
  const node=document.querySelector('dialog[open] .message')||app.querySelector('.message');
  if(node)node.textContent=t;
}
function addSet(draft,items){
  const id='set-'+crypto.randomUUID();
  const pack={id,title:draft.topic,section:inPack()?'learn':section,cards:items.map((question,i)=>({...question,id:id+'-'+i,topic:draft.topic,set:id}))};
  sets.unshift(pack);
  const stored=save('decks',sets);
  if(inPack()){
    aiDraft=null;
    openDialog(stored?'Set ready':'Storage unavailable',stored?'<p>Your new questions are in Learn anything. The original study pack is unchanged.</p><a class="btn solid" href="./index.html?app=learn" target="_top">Learn anything</a>':'<p>There wasn’t enough browser storage to save your new set.</p>');
    return;
  }
  topic=id;aiDraft=null;inGallery=false;mode='cards';
  if(modal.open)modal.close();
  reset();
}
async function generate(){
  if(generating)return;
  const job=new AbortController();
  const method=document.getElementById('engine').value;
  const go=document.getElementById('go'),cancel=document.getElementById('cancel');
  generating=job;
  const timeout=setTimeout(()=>job.abort('timeout'),170000);
  try{
    const draft=formData();
    for(const input of document.querySelectorAll('#generation input, #generation select, #generation textarea'))input.disabled=true;
    go.disabled=true;cancel.hidden=false;
    message('Creating your question set…');
    const data=method==='paste'?parseReply(document.getElementById('import').value):
      method==='local'?await localQuestions(draft,job.signal):await requestWorker('/topics',job.signal,draft);
    if(job.signal.aborted)return;
    const items=EtudeQuestions.validate(data,draft);
    addSet(draft,items);
  }catch(error){
    if(job.signal.aborted)message(job.signal.reason==='timeout'?'Generation timed out. Try a shorter set.':'Generation cancelled.');
    else message(error.message==='Failed to fetch'?'Couldn’t reach your Worker. Check the server URL and allowed origin.':error.message);
  }finally{
    document.querySelectorAll('#generation input, #generation select, #generation textarea').forEach(input=>input.disabled=false);
    clearTimeout(timeout);go.disabled=false;cancel.hidden=true;
    if(generating===job)generating=null;
  }
}
function expand(){
  if(session?.kind==='test'&&!session.result){
    decide('Leave this test?', 'Expanding creates a new set. Your unsubmitted answers will be lost.', 'Leave test', 'end-expand');
    return;
  }
  if(session?.kind==='buzz'&&!session.frozen){session.frozen=true;render();}
  stop();aiDraft=null;
  if(mode==='podcast')render();
  openDialog('Expand with AI',generatorForm());
}
function decide(title,text,accept,action){
  openDialog(title,'<p>'+esc(text)+'</p><div class="end">'+button('dismiss','Cancel')+button(action,accept,'solid')+'</div>');
}
function navigate(action){
  if(action.startsWith('section:'))chooseSection(action.slice(8));
  else if(action==='gallery')showGallery();
  else if(action.startsWith('study:'))openLesson(action.slice(6));
  else if(action.startsWith('direction:')){direction=action.slice(10);reset();}
  else if(action.startsWith('filter:')){
    topic=action.slice(7);
    if(['Saved','Due now','Review later'].includes(topic))mode='cards';
    reset();
  }
  else if(action.startsWith('mode:')){mode=action.slice(5);reset();}
  else if(action==='new'){topic='new';aiDraft=null;reset();}
}
function answer(index){
  const s=session,q=s.list[s.i];
  if(s.answers[s.i]!==undefined&&s.kind!=='test')return;
  if(s.kind==='quiz'&&studyLevels.seconds(section))s.leftMs=studyLevels.remaining();
  const value=s.kind==='quiz'&&(index===-1||s.leftMs===0)?null:q.options[index];
  studyLevels.stop();
  if(s.kind==='quiz')review.captureQuiz(s,q);
  s.answers[s.i]=value;
  if(s.kind!=='test')rememberGrade(q,value===q.answer);
  if(s.kind!=='test')s.streak=value===q.answer?s.streak+1:0;
  if(s.kind==='buzz'&&value===q.answer)s.points+=Math.max(1,Math.ceil(3*(1-s.words/q.prompt.split(' ').length)));
  render();
  if(s.kind!=='test')StudyPrefs.play(value===q.answer?'right':'wrong');
}
function pair(id){
  const s=session;
  if(!s.left){notice('Choose a clue first.');return;}
  s.moves++;
  if(s.left===id){s.done.add(id);rememberGrade(s.list.find(q=>q.id===id),true);}
  else{notice('Try another pairing.');}
  const hit=s.left===id;
  s.left=null;render();
  StudyPrefs.play(hit?(s.done.size===s.list.length?'win':'right'):'wrong',app.querySelector('.pairs button.right')||app.querySelector('#activity .panel'));
}
async function handle(action){
  const [a,value]=action.split(':');
  const s=session;
  if(a==='knowledge'){knowledgeTest.act(value);return;}
  if(a==='level'){studyLevels.change(+value);return;}
  if(a==='timed-quiz'){startSet('quiz',StudyPrefs.round);render();studyLevels.focus();return;}
  if(generating&&!['cancel-ai','dismiss'].includes(a)){notice('Cancel the current generation before switching.');return;}
  if(a==='coach'||a.startsWith('coach-')){await coach.act(a,value);return;}
  if(a==='pack-classic'){packConnector.classic();return;}
  if(a==='pack-weak'){const pending=deck.filter(q=>!record(q).known||review.due(q));if(pending.length)review.start('smart',review.size,pending);else notice('All cards learned.');return;}
  if(a==='review-all'){chooseSection('everything');openLesson('Due now');return;}
  if(studio.active()&&(studio.act(a,value)||review.change(a,value)))return;
  if(['section','gallery','study','filter','direction','mode','new'].includes(a)){
    if(knowledgeTest.running||(s?.kind==='test'&&!s.result)){
      decide('Leave this test?','Your unsubmitted answers will be lost.','Leave test','leave:'+action);
      return;
    }
    navigate(action);return;
  }
  if(a==='leave'){modal.close();navigate(action.slice(6));return;}
  if(a==='dismiss'){generating?.abort();modal.close();return;}
  if(a==='settings'){if(playing){stop();render();}if(s?.kind==='buzz'&&!s.frozen){clearInterval(timer);s.frozen=true;render();}StudyPrefs.open();return;}
  if(a==='end-expand'){session=null;render();expand();return;}
  if(a==='expand'){if(s?.kind==='quiz'&&studyLevels.seconds(section)&&!s.result){notice('Finish this timed round before adding questions.');return;}expand();return;}
  if(a==='edit-link'){
    aiDraft={topic:document.getElementById('idea').value,level:document.getElementById('level').value,count:+document.getElementById('amount').value,notes:document.getElementById('notes').value};
    modal.dataset.returnForm=modal.open?'expand':'learn';aiSettings();return;
  }
  if(a==='connect'||a==='remember'){
    readConnection();
    if(a==='connect'){
      message('Checking the Worker…');
      const check=await requestWorker('/health',AbortSignal.timeout(12000));
      message(check.ready&&check.topics?'Connected. The first generation checks model access.':'Update the Worker with the new ai-backend folder.');
    }else{modal.close();notice('Connection settings saved.');}
    return;
  }
  if(a==='group'||a==='clear-subtopics'||a==='reset-subtopics'){
    if(a!=='clear-subtopics')galleryGroup=value||'';
    galleryQuery='';displayGallery();
    if(a==='group')app.querySelector('#gallery-filter')?.focus({preventScroll:true});
    else document.getElementById('topic-search')?.focus();
    return;
  }
  if(a==='region'||a==='clear-search'||a==='reset-search'){browseAction(action);return;}
  if(a==='reading'){
    if(playing){stop();render();}
    if(s?.kind==='buzz'&&!s.frozen){stop();s.frozen=true;render();}
    readingList();return;
  }
  if(a==='download'){await downloadProject();return;}
  if(a==='suggest'){document.getElementById('idea').value=value;return;}
  if(a==='generate'){await generate();return;}
  if(a==='cancel-ai'){generating?.abort();return;}
  if(a==='copy'){
    const prompt=promptFor(formData());
    try{await navigator.clipboard.writeText(prompt);message('Request copied. Paste it into ChatGPT.');}
    catch{const box=document.getElementById('import');box.value=prompt;box.select();message('Copy the selected request, then replace it with the AI reply.');}
    return;
  }
  if(a==='remove'){if(session?.kind==='buzz'&&!session.frozen){stop();session.frozen=true;render();}decide('Remove this set?',topicName()+' and its progress will be removed from this device.','Remove','delete-set');return;}
  if(a==='delete-set'){
    const index=sets.findIndex(pack=>pack.id===topic);
    if(index>=0){
      const [removed]=sets.splice(index,1);removed.cards.forEach(q=>delete stats[q.id]);
      save('decks',sets);save('progress',stats);
    }
    modal.close();topic='All topics';reset();return;
  }
  if(a==='restart'){reset();return;}
  if(a==='retry'){
    const missed=s.list.filter((q,i)=>q.answer!==s.answers[i]);
    mode='quiz';startSet(mode,missed.length,missed);render();return;
  }
  if(a==='listen'){
    const q=activeQuestion();
    studyVoice.read(flipped?q.answer+'. '+(q.birth?'Born '+q.birth+'. ':'')+q.explanation:q.prompt,1,0,()=>{},audioFail);return;
  }
  if(a==='save'&&inPack())return;
  if(a==='save'){
    const q=activeQuestion();mark(q,{saved:!record(q).saved});
    if(topic==='Saved'&&mode==='cards'){reset();return;}
    render();return;
  }
  if(a==='start-test'){startSet('test',+document.getElementById('length').value);render();return;}
  if(a==='jump'){s.i=Number(value);render();return;}
  if(a==='submit'){
    const blanks=s.list.length-s.answers.filter(Boolean).length;
    if(blanks)decide('Submit test?',blanks+' unanswered questions will count as missed.','Submit','confirm');
    else finish();
    return;
  }
  if(a==='confirm'){modal.close();finish();return;}
  if(a==='choice'){if(s?.kind==='quiz')window.studyVoice.stop();else stop();answer(+value);return;}
  if(a==='advance'){
    if(!s||s.result||s.answers[s.i]===undefined)return;
    stop();
    if(s.i+1===s.list.length){finish();if(s.kind==='quiz')focusPage();return;}
    s.i++;
    if(s.kind==='buzz')buzzRound();else {render();if(s.kind==='quiz')studyLevels.focus();}
    return;
  }
  if(a==='play'){if(playing){stop();render();}else playLines(pausedLine);return;}
  if(a==='forward'||a==='rewind'){seek(track+(a==='forward'?1:-1));return;}
  if(a==='buzz'){startSet('buzz',8);session.points=0;buzzRound();return;}
  if(a==='freeze'){clearInterval(timer);s.frozen=true;render();return;}
  if(a==='match'){
    const byAnswer=new Map(shuffle(deck).map(q=>[q.answer,q]));
    startSet('match',5,[...byAnswer.values()]);
    Object.assign(session,{right:shuffle(session.list),done:new Set(),left:null,moves:0});
    render();return;
  }
  if(a==='clue'){s.left=value;render();return;}
  if(a==='pair')pair(value);
}
modal.addEventListener('close',()=>{
  generating?.abort();
  if(modal.dataset.returnForm){
    const back=modal.dataset.returnForm;
    delete modal.dataset.returnForm;
    if(back==='expand')openDialog('Expand with AI',generatorForm());
    else app.querySelector('#generation').outerHTML=generatorForm();
  }
});
document.addEventListener('click',event=>{
  const trigger=event.target.closest('[data-do]');
  if(trigger&&!trigger.disabled)handle(trigger.dataset.do).catch(err=>{message(err.message);notice(err.message);});
});
document.addEventListener('change',event=>{
  const el=event.target;
  if(el.id==='gallery-filter')handle('group:'+el.value);
  if(el.id==='browse-filter')handle('region:'+el.value);
  if(el.id==='jump-question')handle('jump:'+el.value);
  if(el.id==='mobile-topic'){const choice=el.value;el.value=topic;handle('filter:'+choice);}
  if(el.id==='seek')seek(+el.value-1);
  if(el.id==='speed'){rate=Number(el.value);if(playing)playLines(pausedLine);}
  if(el.id==='tutor-source')coach.method();
  if(el.id==='engine'){el.dataset.edited='yes';changeMethod(el);}
});
function changeMethod(el){
    document.getElementById('method').innerHTML=methodUI(el.value);
    document.getElementById('go').innerHTML=icon('spark',18)+(el.value==='paste'?'Import AI questions':'Generate questions');
    message('');
}
document.addEventListener('keydown',event=>{
  if(inGallery&&event.key==='/'&&!event.target.closest('input,textarea,select')&&!modal.open&&!StudyPrefs.isOpen){
    event.preventDefault();document.getElementById('topic-search')?.focus();return;
  }
  if(StudyPrefs.isOpen||app.querySelector('#generation')||modal.open||event.ctrlKey||event.metaKey||event.altKey||event.repeat||!deck.length||event.target.closest('input,textarea,select,a,summary'))return;
  let action;
  if(studio.drawer||app.querySelector('.study-menu[open]'))return;
  // Only a revealed multiple-choice answer can be advanced. Keep native
  // keyboard activation on focused controls, including the button itself.
  if(mode==='quiz'&&session?.kind==='quiz'&&!session.result&&session.answers[session.i]!==undefined&&
      ['Enter','ArrowRight',' '].includes(event.key)){
    if(event.defaultPrevented||event.isComposing||event.shiftKey||event.target.isContentEditable)return;
    const control=event.target.closest('button');
    if(control&&(event.key!=='ArrowRight'||control.dataset.do!=='advance'))return;
    event.preventDefault();handle('advance');return;
  }
  if(event.key.toLowerCase()==='f'&&studio.active())action='focus';
  else if(event.key.toLowerCase()==='u'&&review.canUndo)action='undo';
  else if(mode==='cards'&&!review.state().closed){
    action={ArrowLeft:'prev',ArrowRight:'next',' ':'flip',s:'save',S:'save',h:'hint',H:'hint'}[event.key];
    if(flipped&&/^[1-4]$/.test(event.key))action='rate:'+(+event.key-1);
  }
  if(mode==='game'&&session?.kind==='buzz'&&!session.frozen&&event.key===' ')action='freeze';
  if(mode==='podcast'&&event.key===' ')action='play';
  if(mode!=='cards'&&document.querySelector('.choices')&&/^[1-4]$/.test(event.key))action='choice:'+(+event.key-1);
  if(event.key===' '&&event.target.closest('button'))return;
  if(action){event.preventDefault();handle(action);}
});
readRoute();
if(!inGallery)fillDeck();
render();
