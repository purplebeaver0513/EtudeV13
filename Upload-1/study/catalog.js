// Keys are permanent. They appear in links and in the browser's saved study sets.
const studyCatalog = (() => {
  const international = ['History','Arts & culture','Inventions & ideas','Notable people','Geography','Society & landmarks'];
  const canadian = ['Geography','History','Indigenous histories','People & government','Books & writers','Arts & culture','Science & sports','Symbols & everyday life','Inventions & ideas'];
  const general = ['World geography','Mathematics','Natural science','World history','Books & language','Arts & music'];
  const entries = [
    // id, display name, regions, search aliases, illustration, topics if different
    ['canada','Canadian Studies','Americas','Canada North America CA Québec Ontario Vancouver Toronto','city',canadian],
    ['usa','American Studies','Americas','United States of America USA US U.S.A. U.S. North America American Studies Amercian','w1 a'],
    ['china','Chinese Studies','Asia','China PRC Zhongguo','w1 b'],
    ['egypt','Egyptian Studies','Africa Asia','Egypt Egpyt Égypte Misr Ancient Egypt','w1 c'],
    ['italy','Italian Studies','Europe','Italy Italia Rome','w1 d'],
    ['france','French Studies','Europe','France Paris','w1 e'],
    ['spain','Spanish Studies','Europe','Spain España','w1 f'],
    ['portugal','Portuguese Studies','Europe','Portugal Lisboa','w2 a'],
    ['south-korea','South Korean Studies','Asia','South Korea Republic of Korea ROK Seoul','w2 b'],
    ['north-korea','North Korean Studies','Asia','North Korea Democratic People’s Republic of Korea DPRK Pyongyang','w2 c'],
    ['russia','Russian Studies','Europe Asia','Russia Russian Federation USSR Soviet Union','w2 d'],
    ['indonesia','Indonesian Studies','Asia Oceania','Indonesia Indonessia Bali Java Sumatra','w2 e'],
    ['australia','Australian Studies','Oceania','Australia Austraila Australasia','w2 f'],
    ['poland','Polish Studies','Europe','Poland Polska','w3 a'],
    ['mexico','Mexican Studies','Americas','México Latin America North America','w3 b'],
    ['brazil','Brazilian Studies','Americas','Brazil Brasil South America Latin America','w3 c'],
    ['belgium','Belgian Studies','Europe','Belgium Belgique België','w3 d'],
    ['pacific','Pacific Countries & Islands','Oceania','Pacific Islands Pacifique Pasifique Pasific Countrys South Pacific Polynesia Melanesia Micronesia','w3 e'],
    ['caribbean','Small Caribbean Islands','Americas','Caribbean Countries Caribean West Indies Lesser Antilles','w3 f'],
    ['general','General topics','','General knowledge','books',general]
  ];
  for(const [id,[name,group,aliases,art,topics]] of Object.entries(window.STUDY_COLLECTIONS)){
    entries.push([id,name,'',aliases,art,topics.length?topics:window.CONTINENTS,group]);
  }
  const field=window.ETUDE_FIELD;
  const allBirths=Object.assign({},...Object.values(window.STUDY_BIRTHS));
  const categories=entries.map(([id,name,regions,aliases,art,subjects=international,group='Countries'])=>{
    if(id==='general')group='Trivia';
    const isGroup=id==='pacific'||id==='caribbean';
    const topics=[...subjects];
    if(id==='china')topics.push('Dynasties','Kings & emperors','Chinese Civil War','Modern culture');
    const events=[...(window.STUDY_EVENTS[id]||[])];
    if(id==='china')events.push('Chinese Civil War');
    const bios=group==='Countries'?['Athlete biographies','Influential figures']:[];
    for(const t of [...events,...bios])if(!topics.includes(t))topics.push(t);
    if(field.parkTitles[id])topics.push(field.parkTitles[id]);
    const addition=window.etudeSubjects.extra[id];
    if(addition)topics.push(...addition.list);
    const original=id==='canada'||id==='general'?window.ETUDE_QUESTIONS.filter(q=>id==='canada'?q.page>0:q.page===0):[];
    const incoming=[...(window.STUDY_BANK[id]||[]),...(window.STUDY_ADDITIONS[id]||[])];
    const cards=original.concat(incoming.map(([key,theme,prompt,answer,b,c,d,explanation,flag,caption,description,reverseFlag])=>({
      id:key,topic:typeof theme==='number'?topics[theme]:theme,prompt,answer,options:[answer,b,c,d],explanation,flag,caption,description,reverseFlag
    })));
    const periods=[];
    for(const q of cards){
      const born=window.STUDY_BIRTHS[id]?.[q.answer]||allBirths[q.answer];
      if(born)q.birth=born;
      if(id==='capitals'||id==='flags'){
        q.reverse=q.id.startsWith('pickflag-')||q.id.startsWith('findcountry-');
        q.place=q.flag||q.reverseFlag;
      }
      q.era=window.STUDY_ERAS[q.id];
      if(q.era&&!periods.includes(q.era))periods.push(q.era);
    }
    const collections={};
    if(id==='nature'){
      collections.native={name:'Native animals',all:'All native animals',list:field.topics.native};
      collections.invasive={name:'Invasive animals',all:'All invasive animals',list:field.topics.invasive};
    }
    if(addition)collections[addition.key]=addition;
    if(events.length)collections.events={name:'Events in depth',list:events};
    if(periods.length)collections.eras={name:'Dynasties',list:periods};
    if(bios.length)collections.bios={name:'People & athletes',list:[...bios,...topics.filter(t=>['Notable people','People & government','Kings & emperors'].includes(t))]};
    return {id,name,group,regions:regions.split(' ').filter(Boolean),aliases,art,topics,isGroup,cards,collections,periods};
  });
  const order=['canada','dinosaurs','china','astronomy','usa','nature','science','mountains','capitals','flags','oceans','water','parks','biomes','tectonics','wonders','unesco','currencies','explorers','ancient','languages','paintings','religions','astrology','nba','fifa','ww1','pop','ww2','korean-war','nfl','nhl','mlb','wnba','international','other-wars','food','literature','general'];
  const priority=id=>order.includes(id)?order.indexOf(id):order.length;
  categories.sort((a,b)=>priority(a.id)-priority(b.id));
  const byID=new Map(categories.map(item=>[item.id,item]));
  // The mixed gallery is a view over the bank. It never duplicates a progress record.
  const everything={id:'everything',name:'Everything',group:'All categories',cards:[],topics:[],art:'books',collections:{},periods:[],regions:[],search:['everything','mixed','all','subjects','categories']};
  for(const c of categories){
    everything.topics.push(c.name);
    for(const q of c.cards){
      if(c.id!=='parks'&&q.id.startsWith('park-'))continue;
      everything.cards.push({...q,topic:c.name,origin:c.id,sourceTopic:q.topic});
    }
  }
  byID.set('everything',everything);
  const filters=['All categories','Countries','Geography','History','War history','Arts & culture','Sports','Trivia'];
  const regions=['All regions','Americas','Europe','Asia','Africa','Oceania','Island groups'];
  const normalize = value => value.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'')
    .replace(/['’.]/g,'').replace(/[^a-z0-9]+/g,' ').trim().replace(/\bst (?=kitts|vincent|lucia|martin|barthelemy)/g,'saint ');
  const extra = {
    'Asteroids & comets':'asteroid comet meteors astorids astoroids meteoroids meteorites',
    'Moons':'natural satellites lunar',
    'Solar system':'solar system',
    'Sun & stars':'stellar supernova sun stars',
    'Galaxies & cosmology':'universe galaxies galaxy deep space black holes',
    'Reading a chart':'natal chart birth chart ascendant',
    'Zodiac symbols':'zodiac signs symbols western zodiac',
    'Chinese zodiac':'Chinese astrology lunar calendar animal signs',
    'Mathematics':'maths math',
    'The Great Lakes':'Canada Ontario Erie Huron Superior Michigan',
    'World rivers':'waterways drainage',
    'Straits & canals':'channels locks',
    'Wetlands & waterfalls':'falls marshes wetlands swamps',
    'Seafloor & trenches':'deep sea ocean floor trenches',
    'Currents, tides & waves':'oceanography',
    'Nature parks & reserves':'national parks protected areas',
    'National parks':'national park protected areas',
    'Athlete biographies':'sports athletes athletics biography sporting champions',
    'Influential figures':'influential leaders great figures',
    'Dynasties':'dynasty imperial',
    'Kings & emperors':'royalty rulers emperor king',
    'World history':'history',
    'TV & streaming':'television shows',
    'Records & milestones':'scoring points all time records',
    'Championship history':'championships finals',
    'American Revolution':'war independence',
    'Founding the United States':'creation america usa constitution founding fathers',
    'Chinese Civil War':'china civil wars',
    'Other wars & revolutions':'history',
    'Books & language':'literature',
    'Notable people':'great famous people figures leaders scientists',
    'People & government':'great famous notable people figures leaders politics',
    'Inventions & ideas':'inventors discoveries innovation science technology',
    'Science & sports':'discoveries',
    'Arts & culture':'art culture traditions music',
    'Books & writers':'literature authors',
    'Society & landmarks':'government politics monuments architecture'
  };
  // Island names and historical figures are indexed from the actual lessons.
  // Exclude distractors so that wrong answers never lead to a category.
  for(const item of categories){
    item.search=normalize([item.name,item.aliases,item.group==='Countries'?'countries':item.group,...item.regions,item.isGroup?'island groups':''].join(' ')).split(' ');
    item.lessons=item.cards.map(q=>({q,text:normalize([q.prompt,q.answer,q.explanation].join(' '))}));
  }
  function match(item,terms,custom){
    if(terms.length>1)terms=terms.filter(t=>!['and','in','of','the','from','who','shaped'].includes(t));
    const extraGroup=window.etudeSubjects.extra[item.id];
    if(extraGroup&&terms.length){
      const keywords=normalize(extraGroup.aliases+' '+extraGroup.name).split(' ');
      const rest=terms.filter(t=>!item.search.some(v=>v.startsWith(t)));
      if(rest.length&&rest.every(t=>keywords.some(v=>v.startsWith(t)))&&!rest.every(t=>['famous','their','animals','canada','canadian','science'].includes(t))){
        return {rank:1,topic:{id:'@'+extraGroup.key,name:extraGroup.name}};
      }
    }
    if(item.id==='nature'){
      terms=terms.map(t=>({african:'africa',european:'europe',asian:'asia',australian:'australia',american:'america',antarctic:'antarct',antarctica:'antarct'}[t]||t));
      const animalTerms=terms.filter(w=>!['species','wildlife','of','nature','animals','animal','by','continent','continents'].includes(w));
      if(animalTerms.length===1&&['native','invasive'].includes(animalTerms[0])){
        const id=animalTerms[0];
        return {rank:1,topic:{id:'@'+id,name:item.collections[id].name}};
      }
      if(animalTerms.length<terms.length&&animalTerms.length)terms=animalTerms;
    }
    if(item.id==='china'&&terms.some(t=>t==='dynasty'||t==='dynasties')&&terms.some(t=>!['dynasty','dynasties'].includes(t)&&item.periods.some(p=>normalize(p).split(' ').includes(t)))){
      terms=terms.filter(t=>t!=='dynasty'&&t!=='dynasties');
    }
    if(terms.includes('america')&&!terms.some(t=>['north','south','latin'].includes(t))){
      terms=terms.map(t=>t==='america'?'usa':t);
    }
    const left=terms.filter(word=>!item.search.some(token=>
      word==='us'||word==='ca'?word===token:token.startsWith(word)));
    if(!left.length)return {rank:0};
    if(terms.length>1&&item.group!=='Countries'&&terms.some(t=>['history','culture','inventions','athletes','events'].includes(t))&&categories.some(c=>c.group==='Countries'&&terms.some(t=>[c.id,normalize(c.name).split(' ')[0]].includes(t))))return null;
    const topics=[...[...item.topics,...item.periods].map(name=>({name,id:name})),...custom.map(s=>({name:s.title,id:s.id}))];
    if(item.collections.events&&left.every(t=>['events','event','depth','deep','dive','wars'].includes(t))){
      return {rank:1,topic:{name:'Events in depth',id:'@events'}};
    }
    const topic=topics.find(t=>{
      const words=normalize(t.name+' '+(extra[t.name]||'')+(t.name.toLowerCase().includes('founding')?' creation america founding fathers':'')).split(' ');
      return left.every(word=>words.some(w=>w.startsWith(word)));
    });
    if(topic)return {rank:1,topic};
    if(!item.lessons||left.join('').length<3)return null;
    const cards=item.lessons.filter(entry=>left.every(w=>(' '+entry.text).includes(' '+w))).map(entry=>entry.q);
    return cards.length?{rank:2,cards}:null;
  }
  function inTopic(item,q,topic){
    if(topic==='All topics')return true;
    if(topic.startsWith('@')){
      const list=item.collections[topic.slice(1)]?.list||[];
      return list.includes(q.topic)||list.includes(q.era);
    }
    return (q.set||q.topic)===topic||q.era===topic;
  }
  return {categories,byID,filters,regions,normalize,match,inTopic};
})();
