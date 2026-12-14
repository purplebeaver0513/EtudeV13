// Each geography question has its own permanent country-based progress key.
(() => {
  const records=window.ETUDE_COUNTRIES;
  const topics=['Africa','Asia','Europe','North America','South America','Oceania'];
  const exceptions={
    af:['What is the capital of Afghanistan?','Kabul is in eastern Afghanistan. The illustration shows the tricolour used by the former republic.'],
    kp:['Which capital city stands on the Taedong River in North Korea?','Pyongyang is the country’s political centre. The river flows west from the city toward the Yellow Sea.'],
    bo:['Which city is Bolivia’s constitutional capital?','The national government and legislature sit in La Paz. Sucre remains the constitutional capital.'],
    za:['Which city is South Africa’s executive capital?','Parliament sits in Cape Town. Pretoria hosts the executive, and Bloemfontein is home to the Supreme Court of Appeal.'],
    sz:['Which city is the administrative capital of Eswatini?','Lobamba is the royal and legislative capital. The main administrative offices are in Mbabane.'],
    nr:['Nauru has no official capital. Which district houses its parliament?','Yaren District is the seat of government on the south coast of the island.'],
    il:['In which city does Israel’s parliament, the Knesset, meet?','Israel designates Jerusalem as its capital. The city’s international status remains disputed.'],
    ps:['Which West Bank city serves as the administrative centre of the Palestinian Authority?','Ramallah hosts the administration. Palestinians claim East Jerusalem as their capital.'],
    ch:['Which city serves as Switzerland’s federal city and seat of government?','Switzerland calls Bern its federal city. Parliament meets in the Federal Palace.'],
    nl:['Which city is the constitutional capital of the Netherlands?','Amsterdam is the capital. The government and parliament sit in The Hague.'],
    lk:['Which city is Sri Lanka’s legislative capital and home of its parliament?','Sri Jayawardenepura Kotte is near Colombo, the country’s major commercial centre.'],
    id:['Which city on Java was still Indonesia’s capital at the start of 2026?','Indonesia has been developing Nusantara on Borneo as a new capital. Jakarta is on Java.'],
    gq:['Which city did Equatorial Guinea designate as its capital in January 2026?','The new capital is on the mainland. Malabo, the previous capital, is on Bioko Island.'],
    ye:['What is the constitutional capital of Yemen?','Sana’a is the constitutional capital. Aden has served as a temporary seat of the internationally recognized government.'],
    my:['Which city is Malaysia’s national capital, home to the Petronas Twin Towers?','Kuala Lumpur is the national capital. Much of the federal administration operates in Putrajaya.'],
    bj:['Which city is the official capital of Benin?','Porto-Novo is the official capital, while Cotonou houses much of the national government.'],
    ci:['Which city became the political capital of Côte d’Ivoire in 1983?','Yamoussoukro replaced Abidjan, which remains the economic centre.'],
    bi:['What is the political capital of Burundi?','Gitega became the political capital in 2019. Bujumbura remains the economic capital.'],
    tz:['Which city replaced Dar es Salaam as the capital of Tanzania?','Dodoma is in the interior. Dar es Salaam is a port on the Indian Ocean.'],
    au:['Which planned city serves as Australia’s national capital?','Canberra was built between two larger rivals, Sydney and Melbourne.'],
    sd:['What is the official capital of Sudan, at the meeting of the Blue and White Nile?','Khartoum is the official capital, even as conflict has displaced government functions.']
  };
  // Where the name would disclose the answer, ask about the location or a landmark.
  // These clues also keep constitutional capitals and seats of government distinct.
  const prompts={
    ad:'Which small country has its capital in the Pyrenees between Spain and France?',
    dj:'Which country has a namesake capital on the Gulf of Tadjoura in the Horn of Africa?',
    gt:'In which country did the capital move from Antigua to the Valley of the Ermita after the earthquakes of 1773?',
    gw:'Which Portuguese-speaking mainland country in West Africa has its capital on the Geba estuary?',
    kw:'The three towers on the waterfront of this Gulf capital share their name with which country bordering Iraq and Saudi Arabia?',
    lu:'Which grand duchy has a namesake capital whose old quarters and fortifications are a UNESCO World Heritage site?',
    mc:'In which Mediterranean principality would you visit the Prince’s Palace on the Rock above Port Hercule?',
    mx:'In which country does the national capital occupy the site of the Aztec capital Tenochtitlan?',
    pa:'In which Central American country does the capital sit near the Pacific entrance to a major interoceanic canal?',
    sg:'Which island city-state just south of the Malay Peninsula has a capital that shares its name?',
    sm:'Which republic surrounded by Italy has a capital on Mount Titano?',
    st:'Which two-island nation in the Gulf of Guinea has a capital named after its larger island?',
    tn:'Which North African country has a capital whose suburbs include the ancient city of Carthage?',
    va:'Which independent city-state has St. Peter’s Basilica at the heart of its capital?',
    bo:'Which country has its constitutional capital in Sucre and its seat of government in La Paz?',
    za:'Which country has its executive in Pretoria and its national parliament in Cape Town?',
    sz:'Which kingdom divides capital functions between Mbabane and Lobamba?',
    nr:'Which Pacific island nation has its parliament in Yaren District and no official capital?',
    il:'Which country’s legislature meets in Jerusalem and is called the Knesset?',
    ps:'Ramallah is the administrative centre of the authority that governs parts of the West Bank. Which state claims East Jerusalem as its capital?',
    ch:'Which country uses the title “federal city” for Bern, the seat of its government?',
    nl:'Which country has Amsterdam as its capital and The Hague as its seat of government?',
    lk:'In which country does the national parliament sit in Sri Jayawardenepura Kotte, near Colombo?',
    id:'At the start of 2026, Jakarta was the capital of which country developing Nusantara?',
    gq:'Which country designated Ciudad de la Paz as its capital in January 2026?',
    ye:'Sana’a is the constitutional capital of which country on the Arabian Peninsula?',
    my:'Which country has Kuala Lumpur as its capital and many federal offices in Putrajaya?',
    bj:'Which West African country has its official capital at Porto-Novo and many government offices in Cotonou?',
    ci:'Which country moved its political capital from Abidjan to Yamoussoukro?',
    bi:'Which country moved its political capital from Bujumbura to Gitega?',
    tz:'Which country moved its capital inland from Dar es Salaam to Dodoma?',
    sd:'Khartoum, at the confluence of the Blue and White Nile, is the official capital of which country?'
  };
  const withArticle=new Set('ae cd cf cg do fm gb km mh mv nl ph sb sc us'.split(' '));
  const confusing=[['mc','id'],['td','ro'],['lu','nl'],['ie','ci'],['gn','ml'],['pl','id'],['pl','mc'],['ni','sv'],['nz','au']];
  // On higher levels, include plausible alternatives. Keep all four answers
  // on the same continent and retain the exclusions for nearly identical flags.
  const byCode=new Map(records.map(r=>[r[0],r]));
  function motifs(description){
    return new Set(description.toLowerCase().match(/\b(?:red|blue|white|green|black|orange|yellow|gold|horizontal|vertical|cross|star|stars|crescent|sun|diagonal|triangle|shield|eagle|coat of arms)\b/g)||[]);
  }
  const patterns=new Map(records.map(([code,,,,desc])=>[code,motifs(desc)]));
  window.etudeGeographyOptions=(q,level)=>{
    if(!q.place||level<2)return q.options;
    const [code,,,region]=byCode.get(q.place);
    const flags=!!q.flag||q.id.startsWith('pickflag-');
    const field=q.id.startsWith('capital-')?2:q.id.startsWith('pickflag-')?4:1;
    const candidates=records.filter(r=>r[0]!==code&&r[3]===region&&
      !(flags&&confusing.some(pair=>pair.includes(code)&&pair.includes(r[0]))));
    function similarity(r){
      if(flags){
        const a=patterns.get(code),b=patterns.get(r[0]);
        return [...a].filter(token=>b.has(token)).length/Math.max(1,a.size+b.size);
      }
      const a=q.answer.toLowerCase(),b=r[field].toLowerCase();
      return (a[0]===b[0]?3:0)+(a.slice(-2)===b.slice(-2)?2:0)+1/(1+Math.abs(a.length-b.length));
    }
    const ranked=shuffle(candidates).map(r=>({value:r[field],weight:similarity(r)}))
      .sort((a,b)=>b.weight-a.weight);
    const close=level<4?1:level<5?2:3;
    return [q.answer,...ranked.slice(0,close).map(r=>r.value),
      ...shuffle(ranked.slice(close)).slice(0,3-close).map(r=>r.value)];
  };
  const bank={flags:[],capitals:[]};
  for(const [code,country,capital,region,description] of records){
    const special=exceptions[code];
    const label=(withArticle.has(code)?'the ':'')+country;
    const explanation=special?.[1]||label[0].toUpperCase()+label.slice(1)+' is in '+region+'. Its capital is '+capital+'.';
    const tag=topics.indexOf(region);
    const nearby=records.filter(r=>r[3]===region&&r[0]!==code);
    // Avoid near-identical flag pairs. Choices still come from the same continent.
    const choices=nearby.filter(r=>!confusing.some(pair=>pair.includes(code)&&pair.includes(r[0])));
    function variants(group,field){
      const sorted=group.map(row=>row[field]);
      let seed=code.charCodeAt(0)*197+code.charCodeAt(1)+field;
      for(let i=sorted.length-1;i>0;i--){
        seed=(seed*16807)%2147483647;
        const j=seed%(i+1);
        [sorted[i],sorted[j]]=[sorted[j],sorted[i]];
      }
      return sorted.slice(0,3);
    }
    const flagQuestion=code==='af'?'Which country used this tricolour before the 2021 change of government?':'Which country does this flag represent?';
    bank.flags.push(['flag-'+code,tag,flagQuestion+' '+description+'.',country,...variants(choices,1),description+'. '+explanation,code,flagQuestion,description]);
    bank.capitals.push(['capital-'+code,tag,special?.[0]||'What is the capital of '+label+'?',capital,...variants(nearby,2),special?.[1]||capital+' is the capital of '+label+' in '+region+'. The flag features '+description[0].toLowerCase()+description.slice(1)+'.',null,null,null,code]);
    const pick=code==='af'?'Which tricolour did Afghanistan use before its 2021 change of government?':'Which flag represents '+label+'?';
    bank.flags.push(['pickflag-'+code,tag,pick,description,...variants(choices,4),explanation,null,null,description,code]);
    const clue=prompts[code]||capital+' is the capital of which country?';
    bank.capitals.push(['findcountry-'+code,tag,clue,country,...variants(nearby,1),explanation,null,null,description,code]);
  }
  Object.assign(window.STUDY_BANK,bank);
  window.CONTINENTS=topics;
  window.STUDY_READING.flags=[['United Nations · Member states','https://www.un.org/en/about-us/member-states'],['Flag illustrations and credits','./study/flags/CREDITS.txt']];
  window.STUDY_READING.capitals=[['World capitals · Countries and seats of government','https://worldcapitals.com/capitals/'],['Equatorial Guinea · 2026 capital decree (Spanish)','https://www.guineaecuatorialpress.com/noticias/decreto_ley_por_el_que_se_declara_la_ciudad_de_la_paz_djibloho_capital_de_la_republica_de_guinea_ecuatorial'],['Sri Lanka · National profile','https://www.mfa.gov.lk/national-profile-and-geography'],['UNESCO · World Heritage sites','https://whc.unesco.org/en/list/'],['Geography data and credits','./study/flags/CREDITS.txt']];
})();
