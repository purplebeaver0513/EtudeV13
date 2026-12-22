// Étude V43 • local weather, daily practice, journal celebrations and the problem studio.
const studio43=(()=>{
 const key='arcade26:profile',profile=()=>initPlayer(portable.read(key,{}));
 const btn=(act,label,extra='')=>`<button type="button" class="act43 ${extra}" data-act43="${act}">${label}</button>`;
 const today=()=>{const d=new Date();return [d.getFullYear(),d.getMonth()+1,d.getDate()].join('-')};
 let modal43,closeHook,from43;
 function close43(){
   if(!modal43)return;
   const d=modal43;modal43=null;closeHook?.();closeHook=null;
   d.close();d.remove();if(from43?.isConnected)from43.focus({preventScroll:true});
 }
 function dialog43(label,html,cls='',locked=false){
   if(!modal43){
    from43=document.activeElement;modal43=document.createElement('dialog');
    document.body.append(modal43);
    modal43.addEventListener('cancel',e=>{e.preventDefault();if(!modal43.matches('.locked43'))close43()});
    modal43.addEventListener('keydown',e=>e.stopPropagation());
   }
   modal43.className='modal43 '+cls+(locked?' locked43':'');
   modal43.setAttribute('aria-label',label);
   modal43.innerHTML=html;
   if(!modal43.open)modal43.showModal();
   modal43.scrollTop=0;
   (modal43.querySelector('[autofocus]')||modal43).focus({preventScroll:true});
   return modal43;
 }
 const cap=(sub,title)=>`<header class="cap43"><div><small>${sub}</small><h2>${title}</h2></div>${btn('close','Close','quiet43')}</header>`;

 // Keep weather local to this device. Only coarse coordinates are sent to Open-Meteo.
 const weatherKey='etude-weather43:'+new URL('./',document.baseURI).pathname;
 let place=null,conditions=null,checking=false,stamp=0,weatherRev=0;
 try{const p=JSON.parse(localStorage.getItem(weatherKey));if(p&&Number.isFinite(p.lat)&&Number.isFinite(p.lon))place=p}catch{}
 const condition43=code=>[71,73,75,77,85,86].includes(code)?'Snow':code>=95?'Thunderstorm':code>=51&&code<=82?'Rain':code>=45?'Fog':code>=2?'Cloudy':'Clear';
 function paintWeather(){
   const hero=document.querySelector('.panorama38[data-sky42]');
   const layer=hero?.querySelector?.('.air43'),label=hero?.querySelector?.('[data-act43="weather"]');
   if(!layer||!label)return;
   const kind=conditions?.kind||'';
   label.textContent=kind?kind+' · '+conditions.temp+'°C':!place?'Local weather':checking?'Checking weather…':'Weather offline';
   label.title=place?.name||'Choose your weather location';
   if(layer.dataset.weather===kind)return;
   layer.dataset.weather=kind;
   const snow=kind==='Snow',rain=kind==='Rain'||kind==='Thunderstorm';
   layer.innerHTML=rain||snow?Array.from({length:snow?56:92},(_,i)=>`<i style="left:${(i*71.31)%119-5}%;--rest:${(i*17.62)%100}%;--delay:-${(i*1.159%7).toFixed(2)}s;--fall:${(snow?5+(i*7.13)%4:.65+(i*3.13)%.46).toFixed(2)}s;--size:${1+i%4}px;opacity:${.35+i%5*.12}"></i>`).join(''):'';
 }
 async function readWeather(force=false){
   paintWeather();
   if(!place||checking||document.hidden||!document.querySelector('.air43')||!force&&Date.now()-stamp<900000)return;
   const version=weatherRev;checking=true;stamp=Date.now();paintWeather();
   try{
     const r=await fetch('https://api.open-meteo.com/v1/forecast?latitude='+place.lat+'&longitude='+place.lon+'&current=weather_code,temperature_2m&forecast_days=1',{referrerPolicy:'no-referrer',signal:AbortSignal.timeout(9000)});
     const c=(await r.json()).current;
     if(!r.ok||!Number.isFinite(c?.weather_code)||!Number.isFinite(c.temperature_2m))throw Error();
     if(version===weatherRev)conditions={kind:condition43(c.weather_code),temp:Math.round(c.temperature_2m)};
   }catch{if(version===weatherRev)conditions=null}
   finally{if(version===weatherRev){checking=false;paintWeather()}}
 }
 function setWeather(p){
   ++weatherRev;place=p;stamp=0;checking=false;conditions=null;
   try{if(p)localStorage.setItem(weatherKey,JSON.stringify(p));else localStorage.removeItem(weatherKey)}catch{}
   close43();readWeather(true);
 }
 const approx=(name,a,b)=>({name,lat:Math.round(a*10)/10,lon:Math.round(b*10)/10});
 function chooseWeather(){
   const d=dialog43('Local weather',cap('Dashboard','Local weather')+`<div class="body43">
     ${place?`<p class="note43"><b>${esc(place.name)}</b> · ${conditions?conditions.kind+' · '+conditions.temp+'°C':'Weather unavailable'}</p>`:''}
     <p>Show rain, snow and clouds over your dashboard. You can use a city or share a one-time approximate location.</p>
     <form id="city43"><label for="cityName43">City or postal code</label><div class="line43"><input type="text" id="cityName43" required maxlength="75" minlength="2" placeholder="Toronto" autofocus><button class="act43">Search</button></div></form>
     <div id="results43" aria-live="polite"></div>
     <div class="line43">${btn('locate','Use my location','quiet43')}${place?btn('refresh','Refresh','quiet43')+btn('off','Turn off','quiet43'):''}</div>
     <p class="fine43">City searches and rounded coordinates go to <a target="_blank" rel="noopener noreferrer" href="https://open-meteo.com/">Open-Meteo</a>. Your selection stays on this device. Weather refreshes every 15 minutes.</p></div>`);
   const box=d.querySelector('#results43'),form=d.querySelector('form');
   let request=0;
   form.onsubmit=async e=>{
     e.preventDefault();const version=++request;box.textContent='Looking for cities…';
     try{
       const res=await fetch('https://geocoding-api.open-meteo.com/v1/search?count=5&language=en&name='+encodeURIComponent(form.querySelector('input').value.trim()),{signal:AbortSignal.timeout(9000),referrerPolicy:'no-referrer'});
       if(!res.ok)throw Error();
       const list=(await res.json()).results||[];
       if(request!==version||!box.isConnected)return;
       box.textContent=list.length?'':'No match. Try a nearby city.';
       for(const row of list){
         const name=[row.name,row.admin1,row.country].filter(Boolean).join(', ');
         const b=document.createElement('button');b.className='act43 quiet43';b.textContent=name;
         b.onclick=()=>setWeather(approx(name,row.latitude,row.longitude));box.append(b);
       }
     }catch{if(request===version)box.textContent='Could not reach the city search. Try again or use device location.'}
   };
   d.querySelector('[data-act43="locate"]').onclick=()=>{
     const version=++request;box.textContent='Waiting for location permission…';
     const fail=()=>{if(request===version)box.textContent='Location unavailable. Search for a city above.'};
     if(!navigator.geolocation)return fail();
     navigator.geolocation.getCurrentPosition(({coords:c})=>{if(request===version&&box.isConnected)setWeather(approx('Device location',c.latitude,c.longitude))},fail,{maximumAge:300000,enableHighAccuracy:false,timeout:12000});
   };
 }
 function refreshWeather(){if(document.querySelector('.panorama38 .air43'))readWeather()}
 setInterval(refreshWeather,60000);document.addEventListener('visibilitychange',refreshWeather);window.addEventListener('pageshow',refreshWeather);


 function write(p,redraw=false){
   portable.write(key,p);
   if(redraw&&document.querySelector('.dash38'))home38.render();
   else if(typeof arcade!=='undefined')arcade.syncCorner(p);
 }
 // A deterministic challenge, with stable order after leaving the dashboard.
 const eligible=q=>!!(q?.prompt&&q.answer&&q.options?.length>=2&&q.options.includes(q.answer)&&!q.road&&!q.place&&!q.flag&&!q.id.startsWith('pickflag-')&&!q.image&&!q.audio&&!q.picture&&!q.visual&&!q.id.startsWith('flag-')&&!q.bollard);
 let bank;
 function mixed(){
    if(!bank){
      bank=studyCatalog.byID.get('everything').cards.filter(eligible);
    }
    return bank;
 }
 function drawDay(date){
    const rows=mixed(),seen=new Set(),out=[];
    let seed=Array.from(date).reduce((n,c)=>Math.imul(n^c.charCodeAt(0),16777619)>>>0,2166136261);
    const random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
    for(let j=0;j<150&&out.length<5;j++){
      const row=rows[Math.floor(random()*rows.length)];
      if(out.some(x=>x.id===row.id)||seen.has(row.origin)&&j<90)continue;
      seen.add(row.origin);
      out.push({...row,options:row.options.map(x=>[random(),x]).sort((a,b)=>a[0]-b[0]).map(a=>a[1])});
    }
    return out;
 }
 const dayState=(p,date)=>p.daily43?.date===date?p.daily43:{date,picks:[],score:0,bonus:0};
 function record43(p,q,ok){
   const date=new Date().toDateString();
   if(p.date!==date){p.clear=[];p.date=date}
   p.total++;
   if(ok){
     p.correct++;
     if(!p.clear.includes(q.id)){
       p.clear.push(q.id);const goal=p.clear.length===5;
       p.coins+=HIT_COINS+(goal?DAILY_COINS:0);p.xp+=goal?30:10;
     }
   }
   creditGoal(p);
 }
 function submitDay(p,date,index,q,i){
   const day=dayState(p,date);
   if(date!==today()||day.picks.length!==index||index>=5||q.options[i]===undefined)return false;
   const ok=q.options[i]===q.answer;
   const wallet=p.coins;day.picks.push(i);day.score+=Number(ok);p.daily43=day;
   record43(p,q,ok);day.earned=(day.earned||0)+p.coins-wallet;
   if(day.picks.length===5){
     day.bonus=day.score>=4?75:0;p.coins+=day.bonus;
     logGame(p,{name:'Daily challenge',title:'Five subjects',total:5,right:day.score,coins:day.earned+day.bonus});
   }
   return true;
 }
 const explain=(q,ok)=>`<div role="status" class="note43 ${ok?'yes43':'no43'}"><b>${ok?'Correct!':'Answer · '+esc(q.answer)}</b>${q.explanation?'<p>'+esc(q.explanation)+'</p>':''}</div>`;
 function options(q,selected){
    const visual=q.flag?flagGraphic(q):q.road?roadPosts.show(q):'';
    const option=v=>q.id.startsWith('pickflag-')?flagGraphic({flag:flagCodes.get(v),description:v},true):esc(v);
    return `<h3>${esc(q.caption||q.prompt)}</h3>${visual}<div class="options43">${q.options.map((v,i)=>`<button type="button" class="act43 quiet43 ${selected==null?'':v===q.answer?'yes43':selected===i?'no43':''}" data-pick43="${i}" ${selected==null?'':'disabled'}><b>${i+1}</b>${option(v)}</button>`).join('')}</div>`;
 }
 function picks(d,fn){
    const all=d.querySelectorAll('[data-pick43]');
    all.forEach((b,i)=>b.onclick=()=>{if(!b.disabled){all.forEach(x=>x.disabled=true);fn(i)}});
    d.onkeydown=e=>{if(!e.repeat&&/^[1-4]$/.test(e.key))all[Number(e.key)-1]?.click()};
 }
 function daily(last=false){
   const date=today(),questions=drawDay(date),day=dayState(profile(),date),len=day.picks.length,i=len-Number(last),q=questions[i];
   const heading=cap('Daily challenge · '+new Date().toLocaleDateString('en-CA',{month:'short',day:'numeric'}),i>=5?'Your result':'Question '+(i+1)+' of 5');
   if(i>=5){
     const d=dialog43('Daily result',heading+`<div class="body43"><div class="note43 yes43"><h3>${day.score}/5 correct</h3>${day.bonus?'You earned 75 bonus coins!':'Score 4/5 tomorrow to earn 75 bonus coins.'}</div>
       <p>New questions arrive at local midnight.</p>${questions.map((row,j)=>`<details><summary>${row.answer===row.options[day.picks[j]]?'✓':'×'} ${esc(row.prompt)}</summary><p>You chose ${esc(row.options[day.picks[j]]||'—')}</p>${explain(row,row.answer===row.options[day.picks[j]])}</details>`).join('')}<div class="line43">${btn('tutor','Practise a weak skill')}${btn('close','Done','quiet43')}</div></div>`);
     d.onkeydown=null;return;
   }
   const sel=day.picks[i];
   const d=dialog43('Daily challenge',heading+`<div class="body43"><progress value="${len}" max="5"></progress><p class="fine43">${esc(q.topic)} · ${day.score} correct · 4/5 earns 75 bonus coins</p>${options(q,sel)}${last?explain(q,q.answer===q.options[sel])+btn('next',len===5?'See result':'Next question'):''}</div>`);
   if(last){d.onkeydown=null;const next=d.querySelector('[data-act43="next"]');next.onclick=()=>daily();next.focus();return}
   picks(d,j=>{
     const p=profile();
     if(!submitDay(p,date,i,q,j))return daily();
     try{write(p,true);rememberGrade(q,q.options[j]===q.answer);daily(true)}
     catch{close43();notice('Could not record the challenge. Check your storage and try again.')}
   });
 }
 const previous=new Set();
 function pickGate(deck){
   const list=deck?.length?deck:mixed();
   for(let j=0;j<45;j++){
      const q=list[Math.floor(Math.random()*list.length)];
      if(!q?.options?.includes(q.answer)||previous.has(q.id)&&j<36)continue;
      previous.add(q.id);if(previous.size>20)previous.delete(previous.values().next().value);
      return q.road?.block===2?roadPosts.draw(q):{...q,options:shuffle(q.place?window.etudeGeographyOptions(q,0):q.options)};
   }
   return list===bank?list[0]:pickGate(null);
 }
 function gate(label,deck,proceed,cancel){
    let first=true;
    function ask(q){
      const title=cap('Answer to unlock the wave',esc(label));
      const d=dialog43(label,title+'<div class="body43">'+options(q)+'<p class="fine43">Choose the right answer to continue. Mistakes give you another question.</p></div>');
      closeHook=cancel;
      picks(d,i=>{
        const ok=q.options[i]===q.answer,p=profile();
        try{record43(p,q,ok);write(p);rememberGrade(q,ok)}catch{notice('Progress could not be saved.')}
        d.onkeydown=null;
        dialog43(label,title+'<div class="body43">'+options(q,i)+explain(q,ok)+btn('next',ok?'Start wave':'Try another question')+'</div>');
        const next=d.querySelector('[data-act43="next"]');
        next.onclick=()=>{
          if(!ok){first=false;return ask(pickGate(deck))}
          closeHook=null;close43();proceed(first);
        };
        next.focus();
      });
    }
    ask(pickGate(deck));
 }
 // Animate every high-tier pull. Duplicate status is captured in draw order.
 function ceremony(items,done){
   let index=0,timeout,stopped=false;
   function stop(){stopped=true;clearTimeout(timeout);if(modal43?.classList.contains('celestial43'))close43()}
   function show(){
     if(stopped)return;
     const {id,first}=items[index],tier=companionRarity(id),base=companionTier(id)-4;
     const stars=Array.from({length:54},(_,i)=>`<i style="--ray:${i*137.5}deg;--dist:${110+(i*43)%270}px;--wait:${(i%11)*.12}s;--size:${2+i%4}px"></i>`).join('');
     const d=dialog43('Companion reveal',`<div class="sky43 tier43-${base}"><div class="rays43"></div><div class="orbit43"></div><div class="dust43">${stars}</div>
       <div class="emblem43">${['✦','☾','∞'][base]}</div>
       <div class="prize43">${companion(id)}</div>
       <div class="rarity43"><small>${items[index].preview?'PREVIEW':first?'FIRST DISCOVERY':'ANOTHER COPY'} · ${index+1} / ${items.length}</small><strong>${tier}</strong></div>
       <div class="name43"><h2>${esc(crew[id][0])}</h2><p>${esc(crew[id][1])}</p></div>
       <div class="key43">${first?'First reveal · 10 seconds':btn('skip','Skip · Space or Enter','quiet43')}</div><div class="timeline43"></div></div>`,'celestial43',true);
     const current=index;
     function next(){
       if(stopped||index!==current)return;
       clearTimeout(timeout);d.onkeydown=null;
       if(++index<items.length)return show();
       stop();done();
     }
     d.onkeydown=e=>{if([' ','Enter'].includes(e.key)){e.preventDefault();if(!first&&!e.repeat)next()}};
     const skip=d.querySelector('[data-act43="skip"]');if(skip)skip.onclick=next;
     timeout=setTimeout(next,10000);
     if(typeof StudyPrefs!=='undefined')StudyPrefs.play('win',d.querySelector('.prize43'));
   }
   show();return {stop};
 }
 const gifts=[];
 let pending;
 function milestone(item){
   gifts.push(item);
   clearTimeout(pending);
   const offer=()=>{
      if(document.hidden||document.querySelector('dialog[open],.ar-run')){pending=setTimeout(offer,1500);return}
      ceremony(gifts.splice(0),()=>{});
   };
   pending=setTimeout(offer,400);
 }


 const int=(lo,hi)=>lo+Math.floor(Math.random()*(hi-lo+1));
 const pick=a=>a[int(0,a.length-1)];
 const term=x=>x<0?'− '+Math.abs(x):'+ '+x;
 const factor=n=>'('+('x '+term(-n))+')';
 function createProblem(id){
    const n=int(2,12),b=int(2,9),a=int(2,8),x=int(1,15);
    if(id==='factor'){
      const r=int(1,8),s=pick([-1,1])*int(9,13),sum=r+s,product=r*s;
      const high=Math.max(r,s);
      return {q:`Find the larger solution of x² ${term(-sum)}x ${term(product)} = 0.`,answer:high,unit:'',steps:[
        'Factor the quadratic. Look for two integers whose product is the constant and whose sum is the coefficient of x.',
        `The product is ${product} and the sum is ${-sum}. Try pairs of factors of ${Math.abs(product)} with the right signs.`,
        `The pair is ${-r} and ${-s}. Rewrite the equation as ${factor(r)}${factor(s)} = 0.`,
        'Use the zero-product rule. Set each factor equal to zero, then compare the two values of x.'
      ],solution:`The factors give x = ${r} or x = ${s}. The larger solution is x = ${high}.`};
    }
    if(id==='linear'){
      const c=pick([-1,1])*n,y=a*(x+c)+b;
      return {q:`Solve ${a}(x ${term(c)}) + ${b} = ${y}.`,answer:x,unit:'',steps:[
        'Undo the operations outside the brackets first. Keep both sides equal.',
        `Subtract ${b} from both sides. Now ${a}(x ${term(c)}) = ${y-b}.`,
        `Divide both sides by ${a} to get x ${term(c)} = ${x+c}.`,
        `${c>0?'Subtract':'Add'} ${n} on both sides. Substitute the result into the original equation to check.`
      ],solution:`x = ${x}. Checking gives ${a} × ${x+c} + ${b} = ${y}.`};
    }
    if(id==='percent'){
      const cost=20*n,pct=5*b,discount=cost*pct/100;
      return {q:`A jacket costs $${cost}. It is marked down by ${pct}%. What is the price before tax?`,answer:cost-discount,unit:'dollars',steps:[
        'Separate the amount saved from the price you actually pay.',
        `Convert ${pct}% to a decimal by dividing by 100.`,
        `Multiply $${cost} by ${pct/100} to find the discount.`,
        `You save $${discount}. Subtract the savings from the original price.`
      ],solution:`The jacket costs $${cost} − $${discount} = $${cost-discount} before tax.`};
    }
    if(id==='force'){
      const mass=2*b,drag=n,thrust=mass*a+drag;
      return {q:`A ${mass} kg cart is pulled right with ${thrust} N. Friction acts left with ${drag} N. What is its acceleration to the right?`,answer:a,unit:'m/s²',steps:[
        'Sketch a free-body diagram. Take right as positive. The vertical forces balance.',
        `Find the net horizontal force by subtracting ${drag} N from ${thrust} N.`,
        'Use Newton’s second law, Fₙₑₜ = ma. Rearrange it for a.',
        `Divide ${thrust-drag} newtons by ${mass} kilograms. Give a direction with your conclusion.`
      ],solution:`a = (${thrust} − ${drag}) / ${mass} = ${a} m/s² to the right.`};
    }
    if(id==='energy'){
      const mass=2*x,speed=b*2;
      return {q:`A ${mass} kg sled moves at ${speed} m/s. How much kinetic energy does it have?`,answer:mass*speed*speed/2,unit:'J',steps:[
        'Choose the energy associated with motion. The mass and speed are in SI units.',
        'Write the equation Eₖ = ½mv². Only the speed is squared.',
        `Square ${speed} to get ${speed*speed}. Halve the mass to get ${mass/2}.`,
        'Multiply the two results. Your final unit is the joule.'
      ],solution:`The sled has ½ × ${mass} × ${speed}² = ${mass*speed*speed/2} J of kinetic energy.`};
    }
    if(id==='speed'){
      const minutes=5*x,distance=minutes*60*n;
      return {q:`A cyclist covers ${distance} m in ${minutes} minutes. Find the average speed in m/s.`,answer:n,unit:'m/s',steps:[
        'List the distance and time. The requested unit uses seconds.',
        `Convert ${minutes} minutes to seconds by multiplying by 60.`,
        'Use average speed = total distance ÷ total time.',
        `Divide ${distance} metres by ${minutes*60} seconds. Check by multiplying speed by time.`
      ],solution:`The average speed is ${distance} / ${minutes*60} = ${n} m/s.`};
    }
    const [issue,evidence,reason,limit]=pick([
      ['keep the library open later','In a trial, 24 students used the library after 4 pm on average each day.','students have a quiet place to work','staffing costs rise'],
      ['start a school garden','Two science classes recorded plant growth for six weeks in a pilot garden.','students can test classroom ideas outdoors','the growing season is short'],
      ['replace one homework task with peer feedback','In one writing class, 18 of 24 students revised their claims after peer review.','writers can see how others interpret their argument','giving useful feedback takes practice'],
      ['introduce a weekly silent reading period','During a pilot, the median number of books finished per term rose from two to three.','students can build a reading habit','class time is limited'],
      ['add a refill station','A one-week audit counted 140 disposable bottles in the gym bins.','students could reuse their own bottles','the station needs maintenance']
    ]);
    const thesis=id==='thesis',essay=id==='essay';
    return {writing:true,q:`Should your school ${issue}? ${thesis?'Write a one-sentence thesis that takes a position and gives a reason.':essay?'Write a short persuasive essay with an introduction, a body paragraph and a conclusion.':'Write an evidence-based body paragraph.'}`,
      context:'Fictional practice evidence · '+evidence,
      checks:thesis?['I took a clear, debatable position.','I gave a specific reason for it.','My thesis is one focused sentence.']:['I made a clear claim.','I used specific evidence accurately.','I explained how the evidence supports my claim.',essay?'I acknowledged an objection and concluded in my own words.':'I ended by connecting the evidence to my claim.'],
      steps:thesis?['Answer the question with a yes or no. Choose the side you can support.','Name a benefit or drawback. For example, '+reason+'.','Join your position and reason with “because”. Keep the evidence for the body.']:[
        'Write the first sentence as a claim. Be specific about what should change.',
        'Use one concrete detail from the practice evidence. Avoid inventing extra facts.',
        'Explain what the detail suggests and how it supports your position.',
        'Consider an objection, such as “'+limit+'”. Explain why it matters or propose a compromise.',
        'Write a concluding sentence that returns to the main point in fresh words.'
      ],solution:`The school should ${issue} because ${reason}.`+(thesis?'':`${essay?'\n\n':' '}${evidence} This suggests a reason to test the proposal on a larger scale, though the evidence alone cannot establish its effect. Even if ${limit}, a short trial would let the school weigh the benefits against the cost.${essay?'\n\n':' '}A limited trial is a practical next step.`)};
 }
 const skills={
   linear:['Linear equations','Undo operations in the right order.'],
   factor:['Factoring quadratics','Practise signed factor pairs and the zero-product rule.'],
   percent:['Percentages','Distinguish the discount from the price paid.'],
   speed:['Speed & units','Convert minutes to seconds before dividing.'],
   force:['Forces','Sketch the opposing forces before finding acceleration.'],
   energy:['Kinetic energy','Practise squaring the speed before multiplying.'],
   thesis:['Thesis statements','Take a position and state a precise reason.'],
   paragraph:['Evidence paragraphs','Link each detail back to your claim.'],
   essay:['Short essays','Plan an argument, an objection and a conclusion.']
 };
 function suggest(p){
   const rows=Object.keys(skills).map(id=>({id,...p.skills43?.[id]}));
   const weak=rows.filter(x=>x.n&&(x.good<x.n||x.guided)).sort((a,b)=>(a.good-.35*a.guided)/a.n-(b.good-.35*b.guided)/b.n||b.n-a.n)[0];
   return weak||rows.find(x=>!x.n)||rows.slice().sort((a,b)=>a.n-b.n)[0];
 }
 function insight(p){
   const w=suggest(p);
   return (w.n?'Review ':'Try ')+skills[w.id][0]+(w.n?' · '+w.good+'/'+w.n+' successful · '+w.guided+' with hints':'');
 }
 function panels(p){
   const day=dayState(p,today()),size=day.picks.length;
   return `<section class="duo43" aria-label="Daily practice"><button class="daily43" data-act43="daily"><span class="sigil43">${icon('stars',25,true)}</span><span><strong>Daily challenge</strong><small>${size===5?day.score+'/5 correct · '+(day.bonus?'+75 coins':'Complete'):size?size+'/5 answered · '+day.score+' correct':'5 questions · Get 4 right for 75 bonus coins'}</small></span><b>${size===5?'Review':size?'Resume':'Start'} ${icon('next',16)}</b></button>
    ${tutorLink(p)}</section>`;
 }
 function tutorLink(p=profile()){
   return `<button class="learn43" type="button" data-act43="tutor"><span class="sigil43">${companion(p.owned.includes(p.guide33)?p.guide33:ETERNAL)}</span><span><strong>Study tutor</strong><small>Math, physics & writing · ${esc(insight(p))}</small></span><b>Practise ${icon('next',16)}</b></button>`;
 }
 const guide=p=>`<button type="button" class="pb-action33" data-act43="tutor">Study tutor · ${esc(insight(p))}</button>`;
 function tutor(id){
   const p=profile(),rec=suggest(p),topic=studyGuide.totals().weak;
   if(!skills[id])id=rec.id;
   const d=dialog43('Study tutor',cap('Guided practice','Study tutor')+`<div class="body43"><div class="note43"><b>${esc(insight(p))}</b><p>${esc(skills[rec.id][1])}</p>
      ${topic?'<button class="link43" id="drill43">Also review '+esc(topic.label)+' · '+topic.pc+'% correct →</button>':''}</div>
     <label for="skill43">Choose a skill</label><div class="line43"><select id="skill43">${[['Math',0,3],['Physics',3,6],['Writing',6,9]].map(([name,a,b])=>`<optgroup label="${name}">${Object.keys(skills).slice(a,b).map(k=>`<option value="${k}" ${id===k?'selected':''}>${skills[k][0]}</option>`).join('')}</optgroup>`).join('')}</select>${btn('new','New problem','quiet43')}</div>
     <section id="problem43"></section></div>`,'practice43');
   d.onkeydown=null;
   const find=x=>d.querySelector(x);
   if(topic)find('#drill43').onclick=()=>{close43();handle('drill33:'+studyGuide.encoded(topic))};
   find('#skill43').onchange=e=>tutor(e.target.value);
   find('[data-act43="new"]').onclick=()=>tutor(id);
   const r=createProblem(id),box=find('#problem43');
   let hints=0,done=false;
   box.innerHTML=`<h3>${esc(r.q)}</h3>${r.context?'<p class="fine43">'+esc(r.context)+'</p>':''}
      <ol id="steps43" aria-live="polite"></ol>${btn('step','Hint 1 of '+r.steps.length,'quiet43')}
      <form id="solve43"><label for="response43">${r.writing?'Your draft':'Your answer'+(r.unit?' ('+r.unit+')':'')}</label>
      ${r.writing?'<textarea rows="5" id="response43" required maxlength="8000" placeholder="Write your response here…"></textarea>':'<input type="number" step="any" id="response43" required placeholder="Number only">'}
      <div id="checklist43"></div><button type="submit" class="act43">${r.writing?'Review my draft':'Check answer'}</button></form>
      <div id="out43" aria-live="polite"></div>`;
   const step=find('[data-act43="step"]');
   step.onclick=()=>{
     if(hints>=r.steps.length)return;
     find('#steps43').insertAdjacentHTML('beforeend','<li>'+esc(r.steps[hints++])+'</li>');
     step.textContent=hints===r.steps.length?'All hints shown':'Hint '+(hints+1)+' of '+r.steps.length;
     step.disabled=hints===r.steps.length;
   };
   const form=find('#solve43'),input=find('#response43'),checks=find('#checklist43');
   let checked='';
   form.onsubmit=e=>{
     e.preventDefault();if(done)return;
     const value=input.value.trim();
     if(!value)return input.focus();
     if(r.writing&&value!==checked){
       checked=value;
       const sentences=value.split(/[.!?]+/).filter(x=>x.trim()).length;
       const tips=[];
       if(id==='thesis'&&sentences!==1)tips.push('Bring the thesis into one sentence.');
       if(id!=='thesis'&&sentences<3)tips.push('Try separate sentences for claim, evidence and explanation.');
       if(id==='essay'&&value.split(/\n+/).filter(x=>x.trim()).length<3)tips.push('Separate the introduction, body and conclusion.');
       if(!/\b(because|since|suggests?|shows?|means?|so|therefore|as a result)\b/i.test(value))tips.push('Make your reasoning explicit. Try “because” or “this suggests”.');
       if(id!=='thesis'&&!/\d/.test(value))tips.push('Consider using a number from the example.');
       checks.innerHTML=`<div class="note43"><b>Self-assessment</b><p>${tips.join(' ')||'Compare your argument with each point below.'}</p><small>These are structure checks. Tick the goals you met to rate your own draft.</small></div>${r.checks.map(t=>`<label class="tick43"><input type="checkbox">${t}</label>`).join('')}`;
       form.querySelector('button').textContent='Save self-assessment';checks.scrollIntoView({block:'nearest'});return;
     }
     const missing=r.writing?r.checks.filter((_,i)=>!checks.querySelectorAll('input')[i].checked):[];
     const ok=r.writing?!missing.length:Math.abs(Number(value)-r.answer)<.00001;
     const current=profile(),stats=current.skills43??={},row=stats[id]??={n:0,good:0,guided:0};
     row.n++;row.good+=Number(ok);row.guided+=Number(!!hints);
     try{write(current,true)}catch{notice('Could not save your skill score.')}
     done=true;step.disabled=true;input.readOnly=true;
     form.querySelectorAll('input[type=checkbox],button').forEach(x=>x.disabled=true);
     const next=suggest(current).id,output=find('#out43');
     output.innerHTML=`<div class="note43 ${ok?'yes43':'no43'}"><b>${r.writing?(ok?'Goals met':'Keep practising'):ok?'Correct!':'Check the steps'}</b>
       ${missing.length?'<p>Next time, focus on this goal. '+esc(missing[0])+'</p>':''}
       ${!ok&&!r.writing?'<ol>'+r.steps.map(t=>'<li>'+esc(t)+'</li>').join('')+'</ol>':''}
       <p>${r.writing?'Example · ':''}${esc(r.solution)}</p></div>
       <p>${esc(insight(current))}. ${esc(skills[next][1])}</p><div class="line43">${btn('again','Practise again')}${next!==id?btn('study',skills[next][0],'quiet43'):''}</div>`;
     find('[data-act43="again"]').onclick=()=>tutor(id);
     if(next!==id)find('[data-act43="study"]').onclick=()=>tutor(next);
     output.scrollIntoView({block:'nearest'});
   };
 }
 document.addEventListener('click',e=>{
   const a=e.target.closest('[data-act43]')?.dataset.act43;
   if(!a)return;
   if(a==='weather')chooseWeather();
   if(a==='close')close43();
   if(a==='refresh')setWeather(place);
   if(a==='off')setWeather(null);
   if(a==='daily')daily();
   if(a==='tutor')tutor();
 });
 let lastDay=today();
 setInterval(()=>{if(today()!==lastDay){lastDay=today();if(document.querySelector('.dash38')&&!modal43)home38.render()}},30000);
 return {refreshWeather,panels,guide,tutorLink,gate,ceremony,milestone};
})();
window.studio43=studio43;

