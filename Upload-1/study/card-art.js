// Match prompt cues first. On the back, add answer and explanation cues.
// The source topic remains available in mixed sessions.
const cardPicture=(()=>{
  const scenes=[
    'bluenose|schooner|fishing boats','lunenburg|nova scotia port','coin|coins|nickel|dime|centennial coins|loonie|toonie|quarter dollar','maple leaf|maple leaves|maple tree',
    'peggys cove|lighthouse|halifax harbour','transcontinental|canadian pacific|railroad|railway|steam engine|locomotive|rail line','bison|buffalo jump|wood buffalo','parliament hill|parliament buildings|parliament of canada|peace tower|ottawa',
    'canoe|algonquin|lake louise|canadian shield|muskoka|great lakes|huron|lake superior|georgian bay','poutine|cheese curds','maple syrup|sugar bush','polar bear|nunavut|hudson bay|churchill manitoba',
    'quebec city|chateau frontenac|old quebec','niagara|horseshoe falls','curling|bonspiel','beaver|beavers|fur trade',
    'solar system|inner planets|outer planets|sun|sunlight|solar wind|solar flare|solar eclipse','lunar|moon|luna|apollo|crater|moonlight','mars|martian|phobos|deimos|olympus mons','jupiter|jovian|great red spot|europa|ganymede|callisto',
    'saturn|enceladus|titan|rhea','spiral|galaxy|galaxies|milky way|andromeda|galactic','asteroid|asteroids|meteorite|meteorites|meteors|dwarf planet|ceres|kuiper belt','rockets|rocket|space station|capsule|spacecraft|astronaut|astronauts|spaceflight|orbiting earth|launch',
    'comet|comets|meteor shower|meteor','nebula|supernova|supernovae|nebulae|stars|star formation|pulsar','quasar|black hole|event horizon|black holes|singularity','venus|hottest planet|mercury is closer',
    'microscope|microscopic|bacteria|organisms|mitosis|cells|dna|gene|genes|genetics|pathogen','atoms|atom|atomic|proton|protons|neutron|electron|electrons|nucleus|nuclear|quantum|isotopes|photon','heart|blood|artery|valve|circulation of blood|aorta','programming|computing|memory chip|circuits|computer|microprocessor|processor|semiconductor|software|computer science|algorithm|artificial intelligence',
    'supercontinent|pangaea|first dinosaurs|footprints|fossil tracks|trace fossil','velociraptor|raptor|feathered|deinonychus','stegosaurus|stegosaurs|plates along','pterosaurs|pterosaur|pteranodon|quetzalcoatlus',
    'chicxulub|asteroid impact|impact crater|end cretaceous','woolly rhinoceros|rhino|rhinoceros','smilodon|saber toothed|sabre toothed|sabre tooth','eggs|monotreme|monotremes|platypus|nesting|echidna',
    'snake|snakes|boa|viper|python|cobra','owl|owls|snowy owl','fox|foxes|arctic fox','whales|whale|humpback|cetaceans|whaling',
    'lion|lions|lioness|serengeti','salmon|trout|freshwater fish|spawning','frog|frogs|toad|amphibians|amphibian','butterfly|butterflies|pollinators|insects|moths|caterpillar',
    'qin|terracotta|first emperor|warring states','forbidden city|ming|qing|beijing|imperial palace','great wall|wall of china','porcelain|calligraphy|paper|printing|chinese characters|mandarin|movable type',
    'cahokia|earthwork|mississippian','new york harbor|liberty island|ellis island|statue of liberty|new york city','roman bridge|rubicon|caesar cross|roman aqueduct','rome|roman|roman empire|ancient romans|romans|romulus',
    'alhambra|granada|moorish|al andalus','portuguese|lisbon|vasco da gama|pedro alvares|sailing ship|maritime trade','korean kingdom|gyeongju|joseon|silla|pyongyang|seoul|goryeo','kremlin|moscow|russian empire|tsar|saint petersburg',
    'olmec|colossal stone heads','aboriginal|uluru|outback|ayers rock','polynesian|polynesia|pacific voyagers|double hulled|maori','fired clay|pottery|ceramic|potsherds',
    'three peat|nba finals|nba championship|wnba finals|wnba championships|nba titles|most nba','basketball|nba|wnba|slam dunk|three pointer|assists|rebounds|triple double','football pitch|soccer|penalty kick|golden boot|ballon d or|penalties','fifa|world cup final|world cup trophy',
    'super bowl|nfl|touchdown|quarterback|running back|wide receiver','hockey|nhl|stanley cup|hat trick|hart trophy|vezina','mlb|baseball|home run|pitcher|world series|batter|pitching','swimmer|swimming|freestyle|olympic pool|butterfly stroke|medley',
    'athletics|sprinter|sprint|marathon|track and field|relay|decathlon|long jump','tennis|wimbledon|grand slam|roland garros','film|cinema|movie|oscar|screenplay|director|academy award','singer|k pop|vocals|singing|song contest|sang',
    'guitar|guitarist|album|band|rock music|grammy|hip hop|rap|jazz|blues','video game|gaming|games console|game studio|video games|arcade|nintendo|playstation|minecraft','theater|theatre|playwright|drama|stage play|broadway|shakespeare|opera|tragedy','novel|novelist|author|writer|wrote|poet|poem|fiction|literature|verse|literary|narrator',
    'franz ferdinand|sarajevo|austria hungary|austro hungarian|armistice','broadcast|radio|bbc|television|journalism|newspaper|propaganda','napoleon|waterloo|napoleonic|bonaparte','remembrance|poppies|flanders|vimy ridge|remembrance day|memorial|cenotaph',
    'magellan|voyage|caravel|sea route|pacific expedition|navigator|crew|strait of magellan|expedition ship','polaris|latitude|longitude|sextant|navigation|north star','mount logan|yukon|glacier|ice sheet|glaciers|polar regions|ice cap','cairo|nile|aswan|alexandria|egyptian city',
    'grand canyon|canyon|colorado river','teff|injera|flatbread|bread|wheat|sourdough|yeast','spices|spice|pepper|saffron|cinnamon|curry|nutmeg','ram|aries|zodiac ram',
    'pharaoh|egyptian king|pharaohs|tutankhamun|egyptian tomb','language family|language families|descend from|linguistic ancestry','shabbat|sabbath|judaism|jewish','piping plover|shorebird|sandy beach|plover'
  ];
  const hints=scenes.flatMap((keys,i)=>keys.split('|').map(w=>[i,' '+w+' '])).sort((a,b)=>b[1].length-a[1].length);
  const special={nba:65,wnba:65,fifa:66,nhl:69,nfl:68,mlb:70};
  const match=text=>{
    const corpus=' '+studyCatalog.normalize(text)+' ';
    return hints.find(([,word])=>corpus.includes(word))?.[0];
  };
  return function(q,back=false){
    const id=q.origin||section,item=studyCatalog.byID.get(id),subject=q.sourceTopic||q.topic;
    if(q.packId==='science-8'){
      const idx=Number(q.packCard.slice(1));
      if(idx>=3&&idx<=9)return '<img alt="Study symbol" src="./science/symbol'+(idx===3?0:idx-2)+'.png">';
      if([10,11,13].includes(idx))return '<img alt="Lab equipment" src="./science/'+({10:'balance',11:'cylindre',13:'microscope'})[idx]+'.png">';
      return '<span class="illustration" style="--sheet:url(questions-2.webp);--col:0%;--row:100%" aria-hidden="true"></span>';
    }
    if(q.flag)return flagGraphic(q);
    if(back&&q.reverseFlag)return flagGraphic(q);
    if(id==='capitals'&&q.place&&!q.reverse)return flagGraphic({flag:q.place,description:'National flag of the country in the question'});
    if(q.reverseFlag||id==='flags'||id==='capitals')return galleryArt(item,id==='flags'?'~reverse':'~forward');
    let index=match(q.prompt);
    if(back&&index==null)index=match(q.answer+' '+q.explanation);
    if(id==='nhl'&&index===66||id==='nfl'&&index===66)index=special[id];
    if(id==='fifa'&&index===64)index=67;
    if(index==null)index=special[id];
    if(index!=null)return '<span aria-hidden="true" class="illustration" style="--sheet:url(questions-'+(Math.floor(index/16)+1)+'.webp);--col:'+((index%4)*100/3)+'%;--row:'+(Math.floor(index%16/4)*100/3)+'%"></span>';
    if(q.packId)return '';
    if(item&&!q.set){
      const context=id==='parks'?subject:q.era||subject;
      return galleryArt(item,context);
    }
    return '<span class="art books" aria-hidden="true"></span>';
  };
})();
