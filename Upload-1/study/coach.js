// The built-in notes work without a model. A new AI response always uses the
// currently selected source and only the question on screen and any follow-up.
const coach=(()=>{
  const labels=['Explain this simply','Why is this important?','Give me a memory trick','Generate similar questions','Teach me more about this topic','Ask a follow-up question'];
  const icons=['idea','globe','brain','cards','book','ask'];
  const notes={
    ca1:['This racing vessel came from a fishing port in Nova Scotia.','The ship on a Canadian dime is Bluenose. Its crew fished for a living and also raced other schooners.','The dime celebrates the skill of Atlantic fishing crews. A familiar coin keeps that part of Nova Scotia’s history in everyday life.','Imagine the bow of a tiny boat poking out of a dime. A splash of blue paint lands on its nose. Blue + nose gives you Bluenose.'],
    Pangaea:['Its name comes from Greek roots meaning “all” and “Earth”.','The continents were once joined like pieces of a puzzle. That single landmass was called Pangaea.','Species could spread across land that is now separated by oceans. Matching fossils on different continents helped scientists work out how the continents moved.','Picture a pancake shaped like all the continents joined together. “Pan” means all, and Gaia means Earth.'],
    'Qin Shi Huang':['His imperial tomb is guarded by an army made of clay.','The king of Qin defeated the other states and became China’s first emperor.','One government could standardize writing, weights and measures across the former states, making communication and trade easier.','Think of the rows of clay soldiers in the first emperor’s tomb. Qin is the state he ruled. Shi means first.'],
    Venus:['Its thick atmosphere traps heat very effectively.','Venus stays hotter than Mercury because its thick atmosphere keeps heat from escaping.','Distance from the Sun alone cannot tell us a planet’s surface temperature. Its atmosphere matters too.','Imagine Venus wrapped in a very thick blanket of clouds. The two V sounds link “Venus” and “very hot”.'],
    'The Sun':['Think about what keeps the planets in orbit.','The Sun holds almost all the matter in our solar system. All the planets together account for only a small fraction.','The Sun’s enormous mass explains why its gravity dominates the motions of the planets.','Picture the solar system as a jar of 1,000 marbles. More than 990 of them would belong to the Sun.']
  };
  const custom=q=>notes[q.id]||((q.answer==='Qin Shi Huang'&&!/221|warring states/i.test(q.prompt))||(q.answer==='Venus'&&!/hot|mercury/i.test(q.prompt))||(q.answer==='The Sun'&&!/mass/i.test(q.prompt))?null:notes[q.answer]);
  const words=s=>studyCatalog.normalize(s).split(' ').filter(t=>t.length>3&&!/^(that|this|what|when|which|where|they|from|these|many|their|were|will|there|with|called|known|also|first|most|more|city|name|into|does|would|country|world|used|than|after|before|during)$/.test(t));
  function hint(q){
    const clue=clueFor(q),a=studyCatalog.normalize(q.answer);
    if(a&&(' '+studyCatalog.normalize(clue)+' ').includes(' '+a+' '))return initial(q.answer);
    return clue;
  }
  function clueFor(q){
    const answer=studyCatalog.normalize(q.answer);
    const safe=t=>!studyCatalog.normalize(t).includes(answer)&&!words(q.answer).some(w=>studyCatalog.normalize(t).split(' ').includes(w));
    if(custom(q)&&safe(custom(q)[0]))return custom(q)[0];
    if(q.place){
      const group=q.sourceTopic||q.topic;
      if(q.reverseFlag)return 'Picture the colours of the flag. It belongs to a country in '+group+'.';
      if(safe(group))return 'Think of places in '+group+'. '+initial(q.answer);
    }
    if(q.birth&&safe(q.birth))return 'This person was born '+q.birth+'.';
    if(/^\d{4}$/.test(q.answer)){
      const n=Number(q.answer);
      return n%10?'It falls in the '+(Math.floor(n/10)*10)+'s.':'It falls between '+(n-7)+' and '+(n+8)+'.';
    }
    if(/^\d{1,3}$/.test(q.answer)){
      const n=Number(q.answer);
      return 'Look for an '+(n%2?'odd':'even')+' number. It has '+q.answer.length+(q.answer.length>1?' digits.':' digit.');
    }
    const matches=q.explanation.match(/\b(?:1[0-9]{3}|20[0-9]{2})\b/g)||[];
    const year=matches.find(y=>!q.prompt.includes(y)&&safe(y));
    if(year&&!/year|when|date|century/i.test(q.prompt))return 'A year connected to this question is '+year+'. '+initial(q.answer);
    const extra=q.explanation.split(/(?<=[.!?])\s+/).find((s,i)=>i>0&&s.length>24&&s.length<135&&safe(s)&&!s.includes('…'));
    if(extra&&!/^(true|false|yes|no)$/i.test(q.answer))return extra;
    const subject=q.sourceTopic||q.topic;
    return (subject&&safe(subject)&&!q.set?'Think about '+subject+'. ':'')+initial(q.answer);
  }
  function initial(answer){
    const parts=answer.replace(/^(the|an|a) /i,'').split(/\s+/);
    const count=Array.from(parts[0]).length;
    if(count<=2)return parts.length>1?'The answer contains '+parts.length+' words.':'Think of a short answer with '+count+' character'+(count===1?'':'s')+'.';
    return 'The '+(parts.length>1?'first main word':'answer')+' starts with “'+parts[0][0].toUpperCase()+'” and has '+count+' characters.';
  }
  function related(q,ask=''){
    const id=q.origin||section;
    let bank=studyCatalog.byID.get(id)?.cards||deck;
    if(q.set)bank=[...sets.find(s=>s.id===q.set)?.cards||[],...bank];
    const keys=new Set(words(ask||q.prompt+' '+q.answer+' '+q.explanation));
    const topic=q.sourceTopic||q.topic;
    const unique=new Map(bank.filter(c=>c.id!==q.id&&(!q.place||c.place!==q.place)).map(c=>[c.id,c]));
    return [...unique.values()].map(c=>{
      const text=new Set(words(c.prompt+' '+c.answer+' '+c.explanation));
      let score=0;
      for(const k of keys)if(text.has(k))score+=2;
      if(!ask&&c.topic===topic)score+=5;
      if(!ask&&c.prompt.toLowerCase().includes(q.answer.toLowerCase()))score+=8;
      if(!ask&&c.answer===q.answer)score-=3;
      return {c,score};
    }).filter(row=>!ask||row.score>0).sort((a,b)=>b.score-a.score).slice(0,5).map(row=>row.c);
  }
  function actions(){
    return '<div class="help-title">'+icon('spark',17)+'Study help</div><div class="coach-actions">'+
      labels.map((label,i)=>button('coach:'+i,icon(icons[i],16)+label,'text')).join('')+'</div>';
  }
  function plain(q){
    if(!q.explanation)return q.answer;
    const sentence=q.explanation.split(/(?<=[.!?])\s+(?=[A-Z])/).find(x=>x.length>25);
    return sentence||q.explanation;
  }
  function memory(q){
    const pieces=q.answer.split(/\s+/).filter(w=>/^[\p{L}]/u.test(w));
    if(q.place&&!q.reverseFlag)return 'Pair the name with a mental picture. Look at the flag or place name, close your eyes, and say “'+q.answer+'” from memory. Draw the first letter in the air as you say it.';
    if(/^\d{4}$/.test(q.answer))return 'Break the date into two pairs, '+q.answer.slice(0,2)+' and '+q.answer.slice(2)+'. Picture each pair on a different side of the event, then put them back together.';
    const hook=words(q.prompt).filter(x=>!words(q.answer).includes(x)).sort((a,b)=>b.length-a.length)[0]||q.topic;
    if(pieces.length>=2&&pieces.length<7)return 'Use the initials '+pieces.map(w=>w[0].toUpperCase()).join(' · ')+'. Say one word of “'+q.answer+'” per letter. Then use “'+hook+'” as the cue to recall the whole phrase.';
    return 'Picture “'+hook+'” next to “'+q.answer+'”. Make one detail surprisingly large. Cover the answer, say “'+hook+'”, and see if that image brings the answer back.';
  }
  const relatedCard=c=>'<details class="related-card"><summary>'+esc(c.prompt)+'</summary><strong>'+esc(c.answer)+'</strong><p>'+esc(c.explanation||c.prompt)+'</p></details>';
  let context=null;
  function open(i){
    const q=activeQuestion();if(!q)return;
    const facts=related(q);
    const manual=custom(q);
    const response=i===0?'<p>'+esc(manual?.[1]||plain(q))+'</p>':
      i===1?'<p>'+esc(manual?.[2]||q.explanation||q.answer)+'</p>'+(!manual&&facts.length?'<h3>Make a connection</h3>'+relatedCard(facts[0]):''):
      i===2?'<p>'+esc(manual?.[3]||memory(q))+'</p>':
      i===3?'<p>Build a new question set based on this card. Choose the number of questions and your AI source.</p>'+button('coach-set',icon('spark',17)+'Create questions','solid')+(facts.length?'<h3>Related practice from this deck</h3>'+facts.slice(0,3).map(relatedCard).join(''):''):
      i===4?(facts.length?'<p>Explore related facts from this subject.</p>'+facts.slice(0,3).map(c=>'<div class="related-card"><strong>'+esc(c.answer)+'</strong><p>'+esc(c.explanation||c.prompt)+'</p></div>').join(''):'<p>'+esc(q.explanation)+'</p>'):
      '<label>Your follow-up<textarea id="follow-up" rows="3" maxlength="700" placeholder="What else would you like to know?"></textarea></label>'+button('coach-find',icon('search',16)+'Search this subject')+'<div id="local-help"></div>';
    context={q,i};
    const selected=localAvailable?'local':server&&code?'worker':'paste';
    openDialog(labels[i],'<div class="tutor-body"><div class="context-note">'+esc(q.prompt)+'<b>'+esc(q.answer)+'</b></div>'+
      (i<3?'<h3>Study note</h3>':'')+response+
      (i===3?'':'<hr><label>Ask AI<select id="tutor-source">'+[['local','On-device AI'],['worker','Étude AI server'],['paste','ChatGPT · copy prompt']].map(([v,l])=>'<option value="'+v+'" '+(selected===v?'selected':'')+'>'+l+'</option>').join('')+'</select></label>'+
      '<p class="byline" id="tutor-info"></p><div class="actions">'+button('coach-ask','Ask AI','solid','id="ask-now"')+button('coach-settings','AI settings','text link')+'</div><div id="tutor-reply" class="message" role="status"></div>')+'</div>');
    if(i!==3)method();
    modal.scrollTop=0;
  }
  function method(){
    const source=document.getElementById('tutor-source').value;
    document.getElementById('tutor-info').textContent=source==='local'?'Uses your browser’s model when supported.':source==='worker'?'Sends this card and your follow-up to your configured Worker and OpenAI. Usage fees may apply.':'Copy the card and your request into ChatGPT. No key required.';
    document.getElementById('ask-now').textContent=source==='paste'?'Copy prompt':'Ask AI';
  }
  function follow(){
    const {i}=context;
    if(i!==5)return '';
    const t=document.getElementById('follow-up')?.value.trim();
    if(!t)throw Error('Enter your follow-up question first.');
    return t;
  }
  async function ask(){
    const {q,i}=context,source=document.getElementById('tutor-source').value;
    const payload=EtudeQuestions.tutorInput({action:i,question:q.prompt,answer:q.answer,explanation:q.explanation||q.answer,follow:follow()});
    const prompt=EtudeQuestions.tutorInstructions+'\n'+JSON.stringify(payload);
    const out=document.getElementById('tutor-reply'),btn=document.getElementById('ask-now');
    if(source==='paste'){
      try{await navigator.clipboard.writeText(prompt);out.textContent='Copied. Paste the prompt into ChatGPT.';}
      catch{out.innerHTML='<textarea aria-label="Tutor prompt" rows="5">'+esc(prompt)+'</textarea>';out.querySelector('textarea').select();}
      return;
    }
    const job=new AbortController(),{signal}=job;
    generating=job;btn.disabled=true;out.textContent='Preparing a response…';
    const limit=setTimeout(()=>job.abort(),90000);
    let model;
    try{
      let reply;
      if(source==='local'){
        if(!window.LanguageModel||await window.LanguageModel.availability(modelOptions)==='unavailable')throw Error('On-device AI isn’t available in this browser. Select ChatGPT to copy your request.');
        model=await window.LanguageModel.create({...modelOptions,signal});
        const raw=await model.prompt(prompt,{signal,responseConstraint:EtudeQuestions.tutorSchema});
        reply=parseReply(raw);
      }else reply=await requestWorker('/tutor',signal,payload);
      if(!signal.aborted){
        if(!reply?.response?.trim())throw Error('The model returned an empty answer. Try again.');
        out.textContent='AI response · '+reply.response.trim();
      }
    }catch(e){out.textContent=signal.aborted?'Request stopped. Try again.':e.message;}
    finally{model?.destroy();clearTimeout(limit);btn.disabled=false;if(generating===job)generating=null;}
  }
  async function act(name,v){
    if(name==='coach'){open(+v);return;}
    if(name==='coach-settings'){aiSettings();return;}
    if(name==='coach-find'){
      const box=document.getElementById('local-help');
      try{
        const matches=related(context.q,follow());
        box.innerHTML=matches.length?'<h3>Related cards</h3>'+matches.map(relatedCard).join(''):'<p>No related cards found. Try a key word or use Ask AI below.</p>';
      }catch(e){box.textContent=e.message;}
      return;
    }
    if(name==='coach-set'){
      const q=context.q;
      aiDraft={topic:(q.sourceTopic||q.topic||pageTitle()).slice(0,145),count:5,level:'Challenge',
        notes:'Practise related facts and reasoning for this card, using different questions.\n'+q.prompt+'\n'+q.answer+'\n'+q.explanation};
      openDialog('Generate similar questions',generatorForm());modal.scrollTop=0;return;
    }
    if(name==='coach-ask')await ask();
  }
  return {hint,actions,act,method,related};
})();
