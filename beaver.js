// Reminders use the task list on this device. No to-do content is sent to Sky Arena.
(()=>{
  'use strict';
  const base=new URL('.',document.currentScript.src);
  const plannerURL=new URL('room.html?app=planner',base).href;
  const storeKey='etude-remind33:'+base.pathname;
  const $=id=>document.getElementById(id);
  const planner=!!$('taskForm');
  const read=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch{return d}};
  const put=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v));return true}catch{return false}};
  const date=t=>new Date(t.remindAt).getTime();
  const enabled=()=>read(storeKey,false)&&window.Notification?.permission==='granted';
  const allowed=()=>window.Notification&&window.isSecureContext;
  const signal=(msg)=>{if($('pb-alert-note'))$('pb-alert-note').textContent=msg;};
  function refresh(){
    if(!planner)return;
    const active=enabled();
    $('pb-enable').textContent=active?'Turn off alerts':'Enable alerts';
    $('pb-check').hidden=!active;
    $('pb-enable').disabled=!allowed()||Notification.permission==='denied';
    signal(!allowed()?'Device alerts are unavailable here. Use Add to calendar.':Notification.permission==='denied'?'Notifications are blocked in browser settings. You can still use Add to calendar.':active?'Alerts are on for this device. Keep Étude open for browser reminders.':'Turn on alerts for this device or use Add to calendar.');
  }
  let registration;
  async function service(){
    if(!navigator.serviceWorker)return null;
    if(!registration)registration=navigator.serviceWorker.register(new URL('reminders-sw.js',base).href,{scope:base.pathname}).then(()=>Promise.race([navigator.serviceWorker.ready,new Promise(done=>setTimeout(()=>done(null),3800))])).catch(()=>null);
    return registration;
  }
  async function show(title,body,tag){
    const opt={body,tag,icon:new URL('favicon.svg',base).href,data:{url:plannerURL}};
    if(!enabled())return false;
    const sw=await service();
    if(sw?.active&&sw.showNotification){
      try{await sw.showNotification(title,opt);return true}catch{}
    }
    try{
      const alert=new Notification(title,opt);
      alert.onclick=()=>{window.top.focus();window.top.location.href=plannerURL;alert.close()};
      return true;
    }catch{return false}
  }
  let running=false;
  async function deliver(){
    if(!enabled()||running)return;
    running=true;
    try{
      const tasks=read('friendlyPlannerTasks',[]);
      const previous=read(storeKey+':done',{}),seen={};
      for(const task of tasks){
        const at=date(task),tag='task33-'+task.id+'-'+at;
        if(!Number.isFinite(at))continue;
        if(previous[tag]){seen[tag]=true;continue}
        if(at>Date.now())continue;
        if(!enabled())break;
        if(!read('friendlyPlannerTasks',[]).some(t=>t.id===task.id&&date(t)===at))continue;
        if(await show('Étude · Task reminder',String(task.text).slice(0,140),tag))seen[tag]=true;
        else{signal('This browser could not display an alert. Try Add to calendar.');break;}
      }
      if(JSON.stringify(previous)!==JSON.stringify(seen))put(storeKey+':done',seen);
    }finally{running=false}
  }
  const check=()=>{
    if(!enabled())return;
    if(navigator.locks?.request)navigator.locks.request(storeKey,{ifAvailable:true},lock=>lock&&deliver()).catch(()=>deliver());
    else deliver();
  };
  function calendar(task){
    const when=date(task);
    if(!Number.isFinite(when))return;
    const utc=t=>new Date(t).toISOString().replace(/[-:]/g,'').replace(/\.\d{3}/,'');
    const escape=s=>String(s).replace(/\\/g,'\\\\').replace(/\r\n|\n|\r/g,'\\n').replace(/[;,]/g,c=>'\\'+c);
    const fold=line=>{
      let col=0,text='';
      for(const ch of line){
        const n=new TextEncoder().encode(ch).length;
        if(col+n>74){text+='\r\n ';col=1}
        text+=ch;col+=n;
      }
      return text;
    };
    const data=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Purple Beaver//Etude//EN','BEGIN:VEVENT',
      'UID:'+encodeURIComponent(task.id)+'-'+when+'@etude.local','DTSTAMP:'+utc(Date.now()),
      'DTSTART:'+utc(when),'DTEND:'+utc(when+900000),'SUMMARY:'+escape(task.text),
      'DESCRIPTION:Étude task'+(task.dueDate?' due '+task.dueDate:''),'BEGIN:VALARM','ACTION:DISPLAY','TRIGGER:PT0S',
      'DESCRIPTION:'+escape(task.text),'END:VALARM','END:VEVENT','END:VCALENDAR',''].map(fold).join('\r\n');
    let doc=document;try{if(window.parent.location.origin===location.origin)doc=window.parent.document}catch{}
    const a=doc.createElement('a');a.href=URL.createObjectURL(new Blob([data],{type:'text/calendar;charset=utf-8'}));
    a.download='Etude-task.ics';doc.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),15000);
    signal('Open the calendar file and save the event. Changes in Étude won’t update a calendar copy.');
  }
  if(planner){
    const remind=$('pb-remind');
    const stamp=()=>{const now=new Date();return new Date(now-now.getTimezoneOffset()*60000).toISOString().slice(0,16)};
    remind.min=stamp();
    $('pb-enable').onclick=async()=>{
      if(enabled()){put(storeKey,false);refresh();return;}
      let granted=false;
      try{granted=(await Notification.requestPermission())==='granted'}catch{}
      if(granted&&!put(storeKey,true)){signal('Allow site storage to enable alerts.');return;}
      refresh();if(granted){service();check()}
    };
    $('pb-check').onclick=async()=>signal(await show('Étude · Test alert','You’re ready for task reminders.','pb-test33')?'Test sent. Check your device’s notifications.':'Could not show a device alert. Use Add to calendar instead.');
    $('taskDueDate').addEventListener('change',e=>{
      if(!e.target.value||remind.value)return;
      const at=e.target.value+'T09:00';
      if(at>stamp())remind.value=at;
    });
    window.pbTask33=(task,meta)=>{
      const button=document.createElement('button');button.type='button';button.className='pb-task33';
      button.textContent=task.remindAt?'Reminder · '+new Date(task.remindAt).toLocaleString(undefined,{month:'short',day:'numeric',hour:'numeric',minute:'2-digit'}):'Set reminder';
      button.onclick=()=>{
        const dialog=$('pb-edit'),time=$('pb-time');
        time.value=task.remindAt||'';time.min=stamp();$('pb-task-title').textContent=task.text;
        $('pb-clear').hidden=!task.remindAt;
        const update=v=>{if(!state.tasks.includes(task))return dialog.close();task.remindAt=v;saveAll();renderTasks();dialog.close();check()};
        $('pb-clear').onclick=()=>update('');
        $('pb-cancel').onclick=()=>dialog.close();
        $('pb-reminder-form').onsubmit=e=>{
          e.preventDefault();time.min=stamp();
          if(time.value&&time.reportValidity())update(time.value)
        };
        dialog.showModal();
      };
      meta.append(button);
      if(task.remindAt){
        const add=document.createElement('button');add.type='button';add.className='pb-task33';add.textContent='Add to calendar';
        add.onclick=()=>calendar(task);meta.append(add);
      }
    };
    refresh();renderTasks();
  }
  if(window.top===window||planner){
    window.addEventListener('storage',()=>{if(planner)refresh();check()});
    window.addEventListener('focus',()=>{if(planner)refresh();check()});
    document.addEventListener('visibilitychange',check);
    if(window.top===window){check();setInterval(check,15000);}
  }
})();
// The study guide is available to everyone. The Eternal game skin stays locked.
(()=>{
  const room=document.body.classList.contains('room-shell');
  if(!document.getElementById('header')||(!room&&(typeof section==='undefined'||inPack())))return;
  const profile=()=>initPlayer(portable.read('arcade26:profile',{}));
  const getLook=()=>{const p=profile();return p.owned.includes(p.guide33)&&crew[p.guide33]?p.guide33:ETERNAL};
  const escape=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const mascot=document.createElement('div');
  mascot.id='beaver33';
  mascot.innerHTML=`<button id="pb-chip33" type="button" aria-expanded="false" aria-controls="pb-panel33" aria-label="Open study guide" title="Tap to chat or drag to move">
    <i class="pb-glint33" aria-hidden="true">✦</i><span id="pb-face33"></span></button>
    <section id="pb-panel33" role="dialog" aria-label="Study guide" hidden></section>
    <div id="pb-pop33" role="status" hidden></div>`;
  document.body.append(mascot);
  const el=id=>document.getElementById('pb-'+id+'33');
  const face=el('face'),chip=el('chip'),panel=el('panel'),pop=el('pop');
  const reduced=()=>document.documentElement.dataset.motion==='off'||matchMedia('(prefers-reduced-motion: reduce)').matches;
  const locKey=portable.prefix+'pb-position-local33';
  let pos,press=null,suppress=false,timer=0,hit=0,round=0,playing=false,auto=0;
  try{pos=JSON.parse(localStorage.getItem(locKey))}catch{}
  const range=()=>[Math.max(1,document.documentElement.clientWidth-chip.offsetWidth-20),Math.max(1,document.documentElement.clientHeight-chip.offsetHeight-20)];
  const clamp=(n,max=1)=>Math.max(0,Math.min(max,n));
  function arrange(){
    const [w,h]=range();
    const x=Math.round(10+w*(pos?.[0]??.996)),y=Math.round(10+h*(pos?.[1]??.984));
    mascot.style.left=x+'px';mascot.style.top=y+'px';
    if(!panel.hidden){
      const pw=panel.offsetWidth,ph=panel.offsetHeight;
      panel.style.left=clamp(x+chip.offsetWidth-pw-10,document.documentElement.clientWidth-pw-20)+10-x+'px';
      let top=y>ph+22?y-ph-12:y+chip.offsetHeight+12;
      if(top+ph>document.documentElement.clientHeight-10){
        top=clamp(y-ph/2,document.documentElement.clientHeight-ph-20)+10;
        if(document.documentElement.clientWidth>pw+chip.offsetWidth+46)panel.style.left=(x>pw+20?-pw-12:chip.offsetWidth+12)+'px';
      }
      panel.style.top=(top-y)+'px';
    }
    pop.style.left=clamp(x+chip.offsetWidth-pop.offsetWidth-10,document.documentElement.clientWidth-pop.offsetWidth-20)+10-x+'px';
    pop.style.bottom=y>95?'calc(100% + 10px)':'auto';pop.style.top=y>95?'auto':'calc(100% + 10px)';
  }
  const savePos=()=>{try{localStorage.setItem(locKey,JSON.stringify(pos))}catch{}};
  function syncLook(){face.innerHTML=companion(getLook());arrange()}
  function say(text){
    clearTimeout(timer);pop.textContent=text;pop.hidden=false;arrange();timer=setTimeout(()=>pop.hidden=true,3200);
  }
  function spring(kind){
    if(reduced()||!face.animate)return;
    const dir=hit%2?1:-1;
    const arc=(x,y,a)=>({transform:`translate(${x}px,${y}px) rotate(${a}deg)`});
    const path=kind==='boop'?[arc(0,0,0),arc(dir*9,-17,dir*27),arc(-dir*2,0,-dir*12),arc(0,-4,6),arc(0,0,0)]:Array.from({length:22},(_,i)=>{
      const u=i/21;return arc(Math.sin(u*2*Math.PI)*6,-4*38*u*(1-u),dir*360*u);
    });
    for(const a of face.getAnimations())a.cancel();
    face.animate(path,{duration:kind==='boop'?530:710,easing:'linear'});
  }
  function reaction(action){
    hit++;spring(action);
    const output=el('quote'),eat=action==='snack';
    const text=eat?['Crisp! My favourite.','Crunch, crunch. Another?','Enough energy for a quiz!'][hit%3]:
      ['Who spun the room?','Boop! Saw that coming.','Those stars are new.','Hey, easy on the whiskers!'][hit%4];
    if(output)output.textContent=text;else say(text);
    const stage=el('avatar');
    if(stage?.animate&&!reduced()){
      stage.animate(eat?[{transform:'rotate(0)'},{transform:'translateY(7px) rotate(12deg)'},{transform:'rotate(-7deg)'},{transform:'rotate(0)'}]:
       [{transform:'rotate(0)'},{transform:'translate(13px,-5px) rotate(26deg)'},{transform:'translate(-3px,1px) rotate(-11deg)'},{transform:'rotate(0)'}],{duration:430});
      for(let i=0;i<6;i++){
        const star=document.createElement('i');star.className='pb-orbit33';star.textContent=eat?'♥':'✦';stage.append(star);
        const angle=2*Math.PI*i/6,x=Math.cos(angle)*63,y=Math.sin(angle)*40;
        const f=star.animate(eat?[{transform:`translate(${x}px,${y}px)`},{opacity:0}]:
          [{opacity:1},{transform:`translate(${x}px,${y}px) rotate(120deg)`,opacity:0}],{duration:600+i*25});
        f.onfinish=()=>star.remove();
      }
    }
  }
  function close(){panel.hidden=true;chip.setAttribute('aria-expanded','false');panel.innerHTML=''}
  function tab(name){
    const p=profile(),id=getLook();
    const live=!room&&(arcade.running||knowledgeTest.running||session&&!session.result||section==='big-quiz'&&!document.querySelector('.bq-results'));
    const profileLink=room?'<a class="pb-action33" href="./index.html?app=games#profile">Open study profile</a>':'<button data-guide="profile">Study profile</button>';
    const info=room?null:studyGuide.totals(),weak=info?.weak;
    const hint=room?'Open your study profile to see where to focus next.':weak?`Try <b>${escape(weak.label)}</b> in ${escape(weak.subject)}. You got ${weak.h} of ${weak.n} right. Let’s revisit the tricky ones.`:
      info?.total?'All clear so far. Mix in a new subject to keep it interesting.':'Try an Everything Quiz. I’ll spot topics to review as you answer.';
    const study=`<div class="pb-advice33"><p>${hint}</p>
      ${live?'<small>Finish or leave this round to start another.</small>':room?profileLink:
        `<div>${weak?`<button class="pb-action33" data-guide="practice">Quick practice</button>`:`<button class="pb-action33" data-guide="mix">Everything Quiz</button>`}${profileLink}</div>`}
      </div>`;
    const costume=`<p>Choose a study guide. Unlock more looks in Games.</p><div class="pb-faces33">${[ETERNAL,...p.owned.filter(i=>i!==ETERNAL&&crew[i])].map(i=>`<button data-guide="skin" data-id="${i}" aria-pressed="${i===id}">${companion(i)}<span>${i===ETERNAL?'Beaver':crew[i][0]}</span></button>`).join('')}</div><small>Your guide is separate from your game character.</small>`;
    const play=`<div class="pb-play33"><button id="pb-avatar33" data-guide="boop" aria-label="Boop companion">${companion(id)}</button>
      <p id="pb-quote33" role="status">Tap me or try to catch me!</p>
      <div><button data-guide="boop">Boop</button><button data-guide="snack">Feed</button><button data-guide="catch">Catch me</button></div></div>`;
    panel.innerHTML=`<div class="pb-cap33">${companion(id)}<div><strong>${crew[id][0]}</strong><small>Study guide · by Purple Beaver</small></div>
      <button data-guide="close" aria-label="Close study guide">×</button></div>
      <div class="pb-switch33">${[['study','Study'],['play','Play'],['look','Looks']].map(([k,n])=>`<button data-guide="${k}" aria-pressed="${name===k}">${n}</button>`).join('')}</div>
      ${name==='play'?play:name==='look'?costume:study}<div class="pb-tail33"><span>Drag to move</span><button data-guide="home">Reset position</button></div>`;
    panel.hidden=false;chip.setAttribute('aria-expanded','true');pop.hidden=true;arrange();
    panel.querySelector('[data-guide="'+name+'"]')?.focus({preventScroll:true});
  }
  function catchMe(){
    clearTimeout(auto);
    if(round===5){playing=false;pos=playingPos;arrange();say('Five catches! Nicely played.');return;}
    const [w,h]=range(),old=pos?.[0]??1;
    pos=[old>.5?.1+Math.random()*.27:.62+Math.random()*.3,Math.min(1,Math.max(115/h,.16)+Math.random()*.55)];
    arrange();spring('boop');say(`Catch me · ${round}/5`);
    auto=setTimeout(()=>{playing=false;pos=playingPos;arrange();say('Back to studying!')},10000);
  }
  let playingPos;
  panel.addEventListener('click',e=>{
    const b=e.target.closest('[data-guide]');if(!b)return;
    const cmd=b.dataset.guide;
    if(['study','look','play'].includes(cmd))return tab(cmd);
    if(cmd==='close'){close();chip.focus();return;}
    if(cmd==='home'){pos=null;savePos();arrange();return;}
    if(['boop','snack'].includes(cmd))return reaction(cmd);
    if(cmd==='catch'){close();playingPos=pos;playing=true;round=0;catchMe();return;}
    if(cmd==='skin'){
      const id=Number(b.dataset.id),p=profile();
      if(id!==ETERNAL&&!p.owned.includes(id))return;
      p.guide33=id;
      try{portable.write('arcade26:profile',p)}catch{close();say('Could not save your choice.');return;}
      if(!room)arcade.syncGuide(id);syncLook();tab('look');spring('boop');return;
    }
    close();
    if(room)return;
    if(cmd==='profile')handle('profile33');
    else if(cmd==='mix')handle('section:everything-quiz');
    else if(cmd==='practice'){
      const w=studyGuide.totals().weak;if(w)handle('drill33:'+studyGuide.encoded(w))
    }
  });
  chip.onpointerdown=e=>{
    if(e.button!==0||!e.isPrimary)return;
    const r=chip.getBoundingClientRect();press={id:e.pointerId,x:e.clientX,y:e.clientY,left:r.left,top:r.top};
    suppress=false;chip.setPointerCapture(e.pointerId);
  };
  chip.onpointermove=e=>{
    if(press?.id!==e.pointerId)return;
    const x=e.clientX-press.x,y=e.clientY-press.y;
    if(!suppress&&Math.hypot(x,y)<6)return;
    if(!panel.hidden)close();
    if(playing){clearTimeout(auto);playing=false}
    suppress=true;
    const [w,h]=range();pos=[clamp((press.left-10+x)/w),clamp((press.top-10+y)/h)];arrange();
  };
  chip.onpointerup=chip.onpointercancel=()=>{if(suppress)savePos();press=null;setTimeout(()=>suppress=false,300)};
  chip.onclick=()=>{
    if(suppress)return;
    if(playing){round++;catchMe();return;}
    if(!panel.hidden){close();return;}
    hit++;spring('boop');tab('study');
  };
  chip.onkeydown=e=>{
    const delta={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[e.key];
    if(!delta)return;
    e.preventDefault();e.stopPropagation();
    pos=(pos||[1,1]).map((n,i)=>clamp(n+delta[i]*.05));arrange();savePos();
  };
  document.addEventListener('pointerdown',e=>{if(!panel.hidden&&!mascot.contains(e.target))close()},true);
  document.addEventListener('keydown',e=>{
    if(playing&&e.key==='Escape'){e.stopImmediatePropagation();clearTimeout(auto);playing=false;pos=playingPos;arrange();pop.hidden=true;return;}
    if(!panel.hidden&&e.key==='Escape'){e.stopImmediatePropagation();close();chip.focus();return;}
    if(e.target.closest?.('#beaver33')&&!e.key.startsWith('Arrow')){e.stopImmediatePropagation();return;}
    if(e.key.toLowerCase()==='p'&&!e.ctrlKey&&!e.metaKey&&!e.altKey&&!e.repeat&&!e.target.closest('input,select,textarea,[contenteditable],dialog')){
      const pause=[...document.querySelectorAll('.pb-hold33')].find(b=>b.offsetWidth);
      if(pause){e.preventDefault();e.stopImmediatePropagation();pause.click()}
    }
  },true);
  window.addEventListener('storage',e=>{if(e.key===portable.accountKey&&room)location.reload();if(e.key===portable.prefix+'arcade26:profile'){syncLook();close()}});
  window.addEventListener('resize',arrange);
  window.addEventListener('pageshow',syncLook);
  if(room)portable.watch(()=>{});
  function brand(){
    const tile=document.querySelector('.etude-home>span');
    if(tile&&!tile.classList.contains('pb-logo33')){
      tile.classList.add('pb-logo33');tile.setAttribute('title','Made by Purple Beaver');
      tile.innerHTML=companion(ETERNAL);tile.parentElement.setAttribute('aria-label','Étude home · by Purple Beaver');
    }
  }
  new MutationObserver(brand).observe(document.getElementById('header'),{childList:true});
  const toast=document.createElement('div');toast.id='pb-coins33';toast.setAttribute('role','status');toast.hidden=true;
  document.body.append(toast);
  let timeout;
  window.pbNudge33=(label)=>{
    if(!panel.hidden||playing||document.documentElement.dataset.helper==='off'||document.body.classList.contains('studying-only'))return;
    say('Let’s revisit '+label+' after this round.');
  };
  window.pbEarn33=(n,msg)=>{
    toast.textContent='+'+n+' coins'+(msg?' · '+msg:'');toast.hidden=false;
    clearTimeout(timeout);timeout=setTimeout(()=>toast.hidden=true,msg?4400:1750);
  };
  new MutationObserver(()=>{if(document.documentElement.dataset.helper==='on')arrange();else close()}).observe(document.documentElement,{attributes:true,attributeFilter:['data-helper']});
  syncLook();brand();
})();
