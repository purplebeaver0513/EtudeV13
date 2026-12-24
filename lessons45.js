// Study room. Lesson progress and drafts are local to the current profile on this device.
// Only the existing per-skill counters are included in the portable profile.
const studyRoom45=(()=>{
 const get=()=>initPlayer(portable.read('arcade26:profile',{}));
 const groups=[['Math','linear','factor','percent'],['Physics','speed','force','energy'],['Writing','thesis','paragraph','essay']];
 const valid=id=>typeof id==='string'&&Object.hasOwn(studio43.skills,id);
 const group=id=>groups.find(a=>a.includes(id));
 const names=id=>studio43.skills[id][0];
 const summary=id=>studio43.skills[id][1];
 const storeKey=id=>portable.prefix+'room45:lesson:'+id;
 const memories=new Map();
 const clean=n=>Math.round(n*1000000)/1000000;
 const num=(title,teach,ask,answer,unit,hint,proof)=>({title,teach,ask,answer:clean(answer),unit,hint,proof});
 // One entry per transition, including the final result. Use the same facts
 // and completion flags as the exercise so a hint never advances the math.
 function equation46(id,r,i,passed){
   const [a,b,c,x,y]=r.facts||[], n=v=>String(clean(v)).replace(/^-/,'−');
   const term=v=>v<0?'− '+Math.abs(v):'+ '+v;
   let lines;
   if(id==='linear'){
     const group='x '+term(c);
     lines=[`${a}(${group}) + ${b} = ${n(y)}`,`${a}(${group}) = ${n(y-b)}`,`${group} = ${n(x+c)}`,`x = ${n(x)}`];
   }else if(id==='factor'){
     const high=Math.max(a,b),low=Math.min(a,b);
     const f=root=>'x '+term(-root);
     lines=[`x² ${term(-c)}x ${term(x)} = 0`,`p + q = ${n(-c)}   ·   pq = ${n(x)}`,
       `(${f(high)})(${f(low)}) = 0`,`x = ${n(low)}   or   ${f(high)} = 0`,`Larger root    x = ${n(high)}`];
   }else if(id==='percent'){
     lines=[`Rate = ${b} ÷ 100`,`Discount = $${a} × ${n(b/100)}`,`Price = $${a} − $${c}`,`Price = $${r.answer}`];
   }else if(id==='speed'){
     lines=['1 min = ? s',`Time = ${a} × 60 s`,`Speed = ${b} m ÷ ${a*60} s`,`Speed = ${n(r.answer)} m/s`];
   }else if(id==='force'){
     lines=[`Friction = ±${b} N`,`Net force = ${c} N − ${b} N`,`a = ${c-b} N ÷ ${a} kg`,`a = ${n(r.answer)} m/s² to the right`];
   }else if(id==='energy'){
     lines=[`Eₖ = ½ × ${a} × ${b}²`,`Eₖ = ½ × ${a} × ${b*b}`,`Eₖ = ${n(a/2)} × ${b*b}`,`Eₖ = ${n(r.answer)} J`];
   }
   if(!lines)return null;
   return lines[Math.min(lines.length-1,i+(passed?1:0))];
 }

 function tasks(id,r){
   const v=r.facts||[];
   if(id==='factor'){
     const [a,b,sum,product]=v,lo=Math.min(a,b),hi=Math.max(a,b);
     return [
      num('Read the coefficients','Expanding (x + p)(x + q) gives x² + (p + q)x + pq. The middle coefficient tells you the sum of the pair.',`The product is ${product}. What must the two numbers add to?`,-sum,'','Read the number multiplying x, including its sign.',`The coefficient of x is ${-sum}, so p + q = ${-sum}.`),
      num('Find the factor pair',`Look for two integers with product ${product} and sum ${-sum}. Try the factor pairs of ${Math.abs(product)}.`,'What is the smaller of those two integers?',-hi,'',product<0?'A negative product means one number is negative. The negative one is smaller.':'A positive product and a negative sum mean both numbers are negative.',`${-hi} × (${-lo}) = ${product}, and ${-hi} + (${-lo}) = ${-sum}.`),
      num('Set each factor to zero',`The equation becomes (x − ${hi})(x ${lo<0?'+':'−'} ${Math.abs(lo)}) = 0. A product is zero when at least one factor is zero.`,'What value of x makes the second factor zero?',lo,'','Undo the addition or subtraction in the second bracket.',`x ${lo<0?'+':'−'} ${Math.abs(lo)} = 0 gives x = ${lo}.`),
      num('Compare the roots',`You have one solution, x = ${lo}. Solve the other factor, x − ${hi} = 0, then compare the two solutions.`,'What is the larger solution?',hi,'','On a number line, the larger value is farther to the right.',r.solution)
     ];
   }
   if(id==='linear'){
     const [a,b,c,x,y]=v;
     return [
       num('Undo the addition','Start with the operation outside the brackets. To keep an equation balanced, do the same thing to both sides.',`Subtract ${b} from each side. What is the right side now?`,y-b,'',`Calculate ${y} − ${b}.`,r.steps[1]),
       num('Undo multiplication',`The bracket is multiplied by ${a}. Dividing both sides by ${a} leaves one copy of the bracket.`,'What is the right side after division?',x+c,'',`Divide ${y-b} by ${a}.`,r.steps[2]),
       num('Isolate x',`You now have x ${c<0?'−':'+'} ${Math.abs(c)} = ${x+c}. Reverse the operation next to x.`,'What is x?',x,'',r.steps[3],r.solution)
     ];
   }
   if(id==='percent'){
     const [cost,pct,discount]=v;
     return [
       num('Convert the rate','A percentage describes a number of parts out of 100. Divide it by 100 to make a decimal.',`What is ${pct}% as a decimal?`,pct/100,'','Move the decimal point two places to the left.',`${pct} ÷ 100 = ${pct/100}.`),
       num('Find the discount','The discount is the original price multiplied by the decimal rate.','How much money do you save?',discount,'dollars',r.steps[2],`$${cost} × ${pct/100} = $${discount} saved.`),
       num('Find the new price',`The jacket originally costs $${cost}. You save $${discount}.`,'What do you pay before tax?',r.answer,'dollars','Subtract the discount from the original price.',r.solution)
     ];
   }
   if(id==='speed'){
     const [minutes,distance]=v;
     return [
       num('Match the units','Average speed compares distance with elapsed time. For metres per second, convert minutes into seconds.', 'How many seconds are in one minute?',60,'s','Think of the second hand making a full turn on a clock.','One minute contains 60 seconds.'),
       num('Convert the time','Use 60 seconds per minute so the minutes cancel.',`How many seconds did the ${minutes}-minute ride take?`,minutes*60,'s',r.steps[1],`${minutes} × 60 = ${minutes*60} seconds.`),
       num('Calculate speed','Divide the total distance by the total time in seconds.',`What was the average speed over ${distance} metres?`,r.answer,'m/s',r.steps[3],r.solution)
     ];
   }
   if(id==='force'){
     const [mass,drag,thrust]=v;
     return [
       num('Choose a direction','Take right as positive. A force that points in the other direction has a negative sign.',`What is the signed force of the ${drag} N friction?`,-drag,'N','Friction points left. Include the minus sign.',`The friction force is −${drag} N.`),
       num('Combine the forces',`Add the horizontal forces with their signs. The cart is pulled by ${thrust} N while friction acts left.`,'What is the net force to the right?',thrust-drag,'N',r.steps[1],`${thrust} − ${drag} = ${thrust-drag} N to the right.`),
       num('Apply Newton’s second law',`Net force equals mass times acceleration. The cart has a mass of ${mass} kg.`,'What is its acceleration to the right?',r.answer,'m/s²',r.steps[3],r.solution)
     ];
   }
   if(id==='energy'){
     const [mass,speed]=v;
     return [
       num('Square the speed','Kinetic energy is Eₖ = ½mv². The exponent applies to speed alone.',`What is ${speed}²?`,speed**2,'m²/s²','Multiply the speed by itself.',`${speed} × ${speed} = ${speed**2}.`),
       num('Halve the mass',`Split the formula into two parts, ½m and v². You already know v² = ${speed**2}.`,`What is half of ${mass} kg?`,mass/2,'kg','Divide the mass by two.',`½ × ${mass} = ${mass/2} kg.`),
       num('Find the energy','Multiply half the mass by the squared speed. A kilogram times a square metre per square second is a joule.','What is the kinetic energy of the sled?',r.answer,'J',`Multiply ${mass/2} by ${speed**2}.`,r.solution)
     ];
   }
   const labels=id==='thesis'?['Take a position','Choose a reason','Write your thesis']:['Make a claim','Add evidence','Explain the link','Address an objection','Conclude'];
   const prompts=id==='thesis'?['What is your position?','What is your strongest reason?','Bring the position and reason together in one sentence.']:
     ['Write your opening claim.','Write a sentence using the evidence.','Connect the evidence to your claim.','Acknowledge a concern and respond to it.','Write the last sentence.'];
   const tips=id==='thesis'?['Start with “Our school should…” or “Our school should avoid…”.','Ask who would benefit or face a problem, and why.','State the position first, then add “because” and your reason.']:
     ['Take a side that someone could reasonably challenge.','Use the supplied example. Keep any numbers and time periods accurate.','Start with “This suggests…”. Explain the result in your own words.','Start with “Although…” and propose a compromise.','Return to your recommendation and explain the next action.'];
   return labels.map((title,i)=>({title,teach:r.steps[i],ask:prompts[i],hint:tips[i]})).concat([{title:'Review your draft',teach:'Read it once for meaning and once for structure. Revise anything that feels unclear.',ask:'Final draft',review:true}]);
 }
 function draft(id,answers){
   if(id==='thesis')return answers[2]||'';
   return id==='essay'?[answers[0],answers.slice(1,4).join(' '),answers[4]].join('\n\n'):answers.slice(0,5).join(' ');
 }
 function feedback(id,value){
   const tips=[],sentences=value.split(/[.!?]+/).filter(x=>x.trim()).length;
   if(id==='thesis'&&sentences!==1)tips.push('Bring the thesis into a single sentence.');
   if(id!=='thesis'&&sentences<3)tips.push('Use separate sentences for the claim, evidence and explanation.');
   if(id==='essay'&&value.split(/\n+/).filter(x=>x.trim()).length<3)tips.push('Separate your introduction, body and conclusion.');
   if(!/\b(because|since|suggests?|shows?|means?|so|therefore|as a result)\b/i.test(value))tips.push('Make your reasoning explicit. Try “because” or “this suggests”.');
   if(id!=='thesis'&&!/\d/.test(value))tips.push('Consider using a number from the evidence.');
   return tips.join(' ')||'Compare your draft with each goal below.';
 }
 function save(l){
   l.at=Date.now();memories.set(l.id,l);
   try{localStorage.setItem(storeKey(l.id),JSON.stringify(l));return true}catch{return false}
 }
 function read(id){
   try{
     const l=JSON.parse(localStorage.getItem(storeKey(id)));
     if(l&&l.v===1&&l.id===id&&l.r?.q&&Array.isArray(l.r.steps)&&l.r.steps.length>=3&&
        (l.r.writing?Array.isArray(l.r.checks):Array.isArray(l.r.facts))&&Array.isArray(l.answers)&&Array.isArray(l.passed)&&
        Array.isArray(l.errors)&&Array.isArray(l.hints)&&Array.isArray(l.reveals)&&Array.isArray(l.checked)&&
        Number.isInteger(l.i)&&l.i>=0&&l.i<tasks(id,l.r).length){
       if(!(memories.get(id)?.at>l.at))return l;
     }
   }catch{}
   return memories.get(id);
 }
 function fresh(id,prev){
   let r;for(let n=0;n<20;n++){r=studio43.createProblem(id);if(r.q!==prev?.r.q)break}
   const l={id,v:1,r,i:0,key:Date.now()+'-'+Math.random().toString(36).slice(2),answers:[],passed:[],errors:[],hints:[],reveals:[],checked:[],notes:''};
   save(l);return l;
 }
 const list=()=>Object.keys(studio43.skills);
 const recent=()=>list().map(read).filter(l=>l&&!l.done).sort((a,b)=>b.at-a.at)[0];
 const picture=i=>`<span class="tile-art38 tile38-${i}" aria-hidden="true"></span>`;
 const arrow=()=>icon('next',18);
 const openLesson=(id,label,cls='go45')=>`<button type="button" class="${cls}" data-skill45="${id}">${label} ${arrow()}</button>`;
 const back=()=>`<button class="roomBack45" data-do="section:study-room">${icon('back33',17)} Study room</button>`;
 const record=(p,id)=>p.skills43?.[id]||{n:0,good:0,guided:0};
 const position=l=>`Step ${l.i+1} of ${tasks(l.id,l.r).length}`;
 function home(){
   const p=get(),suggestion=studio43.suggest(p).id,last=recent(),id=last?.id||suggestion;
   const tools=[
    ['Study workspace','Import notes, PDFs or recordings',6,'./room.html?app=study&workspace=1'],
    ['My sets','Review flashcards and quizzes',2,'./index.html?app=sets','sets'],
    ['Learn anything','Create a set from a topic',3,'./index.html?app=learn','learn'],
    ['Calendar','Plan your next session',7,'./room.html?app=planner&view=calendar']
   ];
   const count=list().filter(k=>record(p,k).n).length;
   document.title='Study room · Étude';
   app.innerHTML=`<section class="room45 hub45"><div class="roomTitle45"><h1>Study room</h1><span>${count} of 9 skills practiced</span></div>
   <div class="roomHero45"><div><span class="kicker45">Study tutor &nbsp; / &nbsp; ${last?'Continue lesson':'Recommended lesson'}</span>
   <h2>${names(id)}</h2><p>${last?position(last)+' · ':''}${summary(id)}</p>${openLesson(id,last?'Resume lesson':read(id)?.done?'Review lesson':'Start lesson')}</div></div>
   <h2 class="roomSection45">Study tools</h2><nav aria-label="Study tools" class="roomTools45">${tools.map(([name,copy,i,href,target])=>`<a href="${href}" ${target?`data-target45="${target}"`:''}>${picture(i)}<span><b>${name}</b><small>${copy}</small></span>${arrow()}</a>`).join('')}</nav>
   <div class="roomTitle45"><h2 class="roomSection45">Guided lessons</h2><span>${icon('bookmark',16)} Progress saved on this device</span></div>
   <div class="subjects45">${groups.map(([subject,...ids],g)=>`<section class="subject45 g${g}"><h3><span aria-hidden="true">${['√x','F','Aa'][g]}</span>${subject}</h3>${ids.map(k=>{
    const l=read(k),row=record(p,k);
    const status=l&&!l.done?position(l):l?.done?'Review lesson':row.n?row.good+' of '+row.n+' successful':'Start lesson';
    return openLesson(k,`<span>${names(k)}<small>${status}${k===suggestion?' · Recommended':''}</small></span>`,'skill45');
   }).join('')}</section>`).join('')}</div></section>`;
   const root=app.querySelector('.room45');
   root.onclick=e=>{
     const el=e.target.closest('[data-skill45],[data-target45]');if(!el||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
     e.preventDefault();
     if(el.dataset.target45){handle('section:'+el.dataset.target45);return}
     nextID=el.dataset.skill45;handle('section:tutor');
   };
 }
 function finish(l){
   if(l.done)return;
   const p=get(),id=l.id,r=l.r;
   const ok=r.writing?r.checks.every((_,i)=>l.checked[i]):!l.reveals.some(Boolean)&&!l.errors.some(Boolean);
   let saved=true;
   const stats=p.skills43??={},row=stats[id]??={n:0,good:0,guided:0};
   if(row.last45!==l.key){
     row.n++;row.good+=Number(ok);row.guided+=Number(l.hints.some(Boolean)||l.reveals.some(Boolean));row.last45=l.key;
     try{studio43.write(p)}catch{saved=false}
   }
   l.done=true;l.ok=ok;l.noScore=!saved;save(l);
   if(typeof StudyPrefs!=='undefined')StudyPrefs.play('win');
 }
 function lesson(id,makeNew=false){
   const previous=read(id);
   const l=(!previous||makeNew)?fresh(id,previous):previous,r=l.r,steps=tasks(id,r),total=steps.length;
   const p=get(),key=id;
   document.title=names(id)+' · Study tutor · Étude';
   const url=new URL(location.href);
   if(url.searchParams.get('skill')!==id){
     url.searchParams.set('skill',id);try{history.replaceState(history.state,'',url)}catch{}
   }
   app.innerHTML=`<section class="room45 lesson45">
    <div class="returnRow45">${back()}<label><span>Change lesson</span><select aria-label="Change lesson">${groups.map(([label,...ids])=>`<optgroup label="${label}">${ids.map(k=>`<option value="${k}" ${id===k?'selected':''}>${names(k)}</option>`).join('')}</optgroup>`).join('')}</select></label></div>
    <div class="lessonTop45"><div><span class="kicker45">Study tutor &nbsp; / &nbsp; ${group(id)[0]}</span><h1>${names(id)}</h1></div>
    <span id="memory45"></span></div>
    <div id="lessonBody45"></div></section>`;
   const root=app.querySelector('.lesson45'),one=s=>root.querySelector(s);
   const box=one('#lessonBody45');
   function saveNow(){
      const el=one('#memory45'),ok=save(l);
      el.textContent=ok?'Saved on this device':'Storage full · This tab only';
      el.classList.toggle('error45',!ok);
   }
   const plain=(a,t,c='lite45',extra='')=>`<button type="button" data-step45="${a}" class="${c}" ${extra}>${t}</button>`;
   const next=(label='Next step')=>plain('next',label+' '+arrow(),'go45');
   const guide=()=>`<span class="mentor45" aria-hidden="true">${companion(p.owned.includes(p.guide33)?p.guide33:ETERNAL)}</span>`;
   const problem=()=>{
     const line=!r.writing&&equation46(id,r,l.i,!!l.passed[l.i]);
     if(!line)return `<div class="question45"><span class="kicker45">${r.writing?'Writing prompt':'Your problem'}</span><h2>${esc(r.q)}</h2>${r.context?`<p>${esc(r.context)}</p>`:''}</div>`;
     const solved=l.passed[l.i]&&l.i===total-1;
     return `<div class="question45 math46" aria-live="polite" aria-atomic="true"><span class="kicker45">${solved?'Solution':l.passed[l.i]?'Updated equation':'Current equation'}</span>
      <h2>${esc(line)}</h2><p><b>Original problem</b> ${esc(r.q)}</p></div>`;
   };
   const status=()=>`<div class="track45" aria-label="Lesson steps">${steps.map((s,i)=>`<button type="button" data-jump45="${i}" aria-label="Step ${i+1}, ${esc(s.title)}" ${i!==l.i&&!l.passed[i]&&!l.passed[i-1]?'disabled':''} ${i===l.i?'aria-current="step"':''} class="${l.passed[i]?'past45':''}"><b>${l.passed[i]?'✓':i+1}</b><span>${esc(s.title)}</span></button>`).join('')}</div>`;
   function show(move=true){
     saveNow();
     if(l.done){
       const suggestion=studio43.suggest(get()).id;
       const success=r.writing?r.checks.filter((_,j)=>l.checked[j]).length+' of '+r.checks.length+' goals met':steps.filter((_,i)=>!l.errors[i]&&!l.reveals[i]).length+' of '+total+' steps right on the first try';
       const review=steps.map((s,i)=>!r.writing?`<li><strong>${s.title}</strong><p>${esc(s.proof)}</p></li>`:'').join('');
       box.innerHTML=`<section class="outcome45"><div>${guide()}<div><div class="kicker45">Lesson complete</div><h2 tabindex="-1">${success}</h2></div></div>
       <p>${esc(r.q)}</p>${r.writing?`<h3>Your draft</h3><p>${esc(l.answers.at(-1))}</p><h3>Example response</h3>`:''}<p class="final45">${esc(r.solution)}</p>
       ${!r.writing?`<ol>${review}</ol>`:`<ul>${r.checks.map((v,j)=>`<li>${l.checked[j]?'✓':'Review'} &nbsp; ${esc(v)}</li>`).join('')}</ul>`}
       ${l.noScore?'<p>Couldn’t save your skill score. Check device storage.</p>':''}
       <div class="actions45">${plain('another',r.writing?'New prompt':'New problem','go45')}${suggestion!==id?plain('suggest','Try '+names(suggestion)):''}${back()}</div></section>`;
       if(move)one('.outcome45 h2').focus({preventScroll:true});window.scrollTo(0,0);return;
     }
     const i=l.i,s=steps[i],pass=!!l.passed[i],failed=l.errors[i]>0,review=s.review;
     const value=l.answers[i]??'';
     const offering=r.writing?`<textarea id="answer45" rows="${review?8:3}" maxlength="${review?10000:2000}" placeholder="${review?'Revise your draft…':'Write here…'}" required>${esc(value)}</textarea>`:
       `<div class="number45"><input id="answer45" inputmode="${s.answer<0?'text':'decimal'}" type="text" maxlength="32" spellcheck="false" autocomplete="off" placeholder="Enter a number" value="${esc(value)}" required>${s.unit?`<span>${s.unit}</span>`:''}</div>`;
     const hint=!l.hints[i]?plain('hint','Show hint','help45'):`<div class="tip45">${esc(s.hint)}</div>`;
     const prior=r.writing&&i&&!review?`<details open class="work45"><summary>Your work so far</summary><p>${esc(l.answers.slice(0,i).join(' '))}</p></details>`:'';
     const confirm=r.writing?'Continue': 'Check step';
     const msg=!r.writing&&failed&&!pass?`<div class="mistake45" role="status">Try again. ${esc(s.hint)}</div>`:'';
     const reviewPanel=review&&l.reviewed?`<fieldset class="check45"><legend>Self-assessment</legend><p>${esc(feedback(id,value))} Select the goals you met.</p>
       ${r.checks.map((q,j)=>`<label><input type="checkbox" data-check45="${j}" ${l.checked[j]?'checked':''}>${esc(q)}</label>`).join('')}</fieldset>`:'';
     box.innerHTML=`${status()}<div class="class45"><article class="desk45">${problem()}
      <section class="exercise45">
       <span class="kicker45">${position(l)}</span><h2 tabindex="-1">${esc(s.title)}</h2>
       <p>${esc(s.teach)}</p>${prior}
       ${pass&&!r.writing?`<div class="proof45" role="status"><strong>${l.reveals[i]?'Worked step':failed?'You got it!':'Correct!'}</strong><p>${esc(s.proof)}</p></div>
         <div class="actions45">${i?plain('previous','Back'):''}${next(i===total-1?'Finish lesson':'Next step')}</div>`:
         `<form id="solution45"><label for="answer45">${esc(s.ask)}</label>${offering}
           <div id="reason45" role="alert"></div>${msg}${reviewPanel}
           <div class="actions45">${i?plain('previous','Back'):''}<button type="submit" class="go45">${review?l.reviewed?'Finish lesson':'Review my draft':confirm} ${arrow()}</button>
           ${failed&&!r.writing?plain('reveal','Show worked step','help45'):''}</div></form>`}
      </section></article>
      <aside class="coach45"><div>${guide()}<b>Study tutor</b></div>
      <p>${review?'Check that your draft answers the question. You can revise it before saving your self-assessment.':pass&&!r.writing?'Read through the reasoning before moving on.':summary(id)}</p>
      ${!review&&!pass?hint:''}<label for="notes45">Working notes</label><textarea id="notes45" rows="6" maxlength="5000" placeholder="Jot down an idea or calculation…">${esc(l.notes||'')}</textarea><small>Only on this device · Saved with this lesson</small>
      <details class="restart45"><summary>${r.writing?'Change prompt':'Change problem'}</summary><p>Starting over replaces this lesson and its notes.</p>${plain('another','Start a new one')}</details></aside>
      </div>`;
     const form=one('#solution45');
     if(form)form.onsubmit=e=>{
       e.preventDefault();
       const input=one('#answer45'),text=input.value.trim();
       const warn=msg=>{one('#reason45').textContent=msg;input.focus()};
       if(!text)return warn(r.writing?'Write a response to continue.':'Enter a number.');
       if(r.writing){
          if(review){
            if(!l.reviewed){l.reviewed=true;show(false);one('.check45').scrollIntoView({block:'nearest'});return}
            finish(l);show();return;
          }
          if(l.approved?.[i]!==text){
            l.approved??=[];l.approved[i]=text;
            if(i<total-1){l.answers[total-1]=undefined;l.checked=[];l.reviewed=false}
          }
          l.passed[i]=true;go(i+1);return;
       }
       const v=text.replace('−','-').replace(',','.');
       if(!/^[+-]?(?:\d+\.?\d*|\.\d+)$/.test(v)||!Number.isFinite(Number(v)))return warn('Use only a number, including the minus sign if needed.');
       if(Math.abs(Number(v)-s.answer)<.00001)l.passed[i]=true;
       else l.errors[i]=(l.errors[i]||0)+1;
       show(false);
       if(l.passed[i]){
         one('[data-step45="next"]')?.focus();StudyPrefs.play('right',one('.proof45'));
       }else{
         one('#answer45').select();StudyPrefs.play('wrong',one('#answer45'));
       }
     };
     if(move){one('.exercise45 h2').focus({preventScroll:true});window.scrollTo(0,0)}
   }
   function go(i){
     if(i===total){if(l.passed.every(Boolean)&&l.passed.length===total)finish(l)}
     else if(i>=0&&i<total){
       l.i=i;
       if(steps[i].review&&l.answers[i]==null)l.answers[i]=draft(id,l.answers);
     }
     show();
   }
   root.oninput=e=>{
     const t=e.target;
     if(t.id==='answer45'){
       l.answers[l.i]=t.value;
       if(steps[l.i].review&&l.reviewed){
         l.reviewed=false;l.checked=[];one('.check45')?.remove();
         one('#solution45 button[type=submit]').textContent='Review my draft';
       }
       if(r.writing&&!steps[l.i].review&&l.passed[l.i]){
         l.passed.fill(false,l.i);
         for(const el of root.querySelectorAll('[data-jump45]'))if(Number(el.dataset.jump45)>l.i)el.disabled=true;
       }
       one('#reason45').textContent='';
     }else if(t.id==='notes45')l.notes=t.value;
     else if(t.dataset.check45!==undefined)l.checked[Number(t.dataset.check45)]=t.checked;
     else return;
     saveNow();
   };
   function changeSkill(k){
     if(!valid(k))return;
     const u=new URL(location.href);u.searchParams.set('skill',k);
     try{history.pushState(history.state,'',u)}catch{}
     lesson(k);
   }
   one('select').onchange=e=>changeSkill(e.target.value);
   root.onclick=e=>{
     const target=e.target.closest('[data-jump45],[data-step45]');
     if(!target||target.disabled)return;
     const a=target.dataset.step45;
     if(target.dataset.jump45!=null)return go(Number(target.dataset.jump45));
     if(a==='another')return lesson(key,true);
     if(a==='suggest')return changeSkill(studio43.suggest(get()).id);
     if(a==='previous')return go(l.i-1);
     if(a==='next'&&l.passed[l.i])return go(l.i+1);
     if(a==='hint'){l.hints[l.i]=true;show(false);one('.tip45')?.scrollIntoView({block:'nearest'});return}
     if(a==='reveal'&&l.errors[l.i]){
       l.reveals[l.i]=l.passed[l.i]=true;show(false);one('[data-step45="next"]')?.focus();
     }
   };
   show(false);window.scrollTo(0,0);
 }
 let nextID='';
 function render(view){
   header.innerHTML=window.etudeNavigation('study');
   if(view==='study-room'){nextID='';home();return}
   const urlID=new URL(location.href).searchParams.get('skill');
   const id=valid(nextID)?nextID:valid(urlID)?urlID:recent()?.id||studio43.suggest(get()).id;
   nextID='';lesson(id);
 }
 return {render};
})();
