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
  mascot.innerHTML=`<button id="pb-chip33" type="button" aria-expanded="false" aria-controls="pb-panel33" aria-label="Open study guide" title="Tap to chat · Drag to move · Flick to throw">
    <i class="pb-glint33" aria-hidden="true">✦</i><span id="pb-gyro36"><span id="pb-face33"><span id="pb-rider36"></span></span></span></button>
    <section id="pb-panel33" role="dialog" aria-label="Study guide" hidden></section>
    <div id="pb-pop33" role="status" hidden></div>`;
  document.body.append(mascot);
  const el=id=>document.getElementById('pb-'+id+'33');
  const face=el('face'),chip=el('chip'),panel=el('panel'),pop=el('pop');
  const reduced=()=>document.documentElement.dataset.motion==='off'||reducedQuery.matches;
  const locKey=portable.prefix+'pb-position-local33';
  let pos,press=null,suppress=false,timer=0,hit=0,round=0,playing=false,auto=0;
  try{pos=JSON.parse(localStorage.getItem(locKey))}catch{}
  // V34. Keep movement in screen pixels and save only intentionally placed positions.
  // Reflect overshoot instead of rounding at a wall so diagonal speed stays constant.
  function reflect34(x,velocity,seconds,limit){
    if(limit<=0)return [0,velocity,false];
    const next=x+velocity*seconds;
    if(next>0&&next<limit)return [next,velocity,false];
    const p=((next%(2*limit))+2*limit)%(2*limit);
    return [Math.min(p,2*limit-p),p===0?Math.abs(velocity):p===limit?-Math.abs(velocity):p<limit?velocity:-velocity,true];
  }
  const prefs=()=>document.documentElement.dataset;
  const reducedQuery=matchMedia('(prefers-reduced-motion: reduce)');
  const bouncing=()=>prefs().bounce!=='off'&&!reducedQuery.matches;
  const pad=()=>mascot.classList.contains('keeper34')?1:9;
  const range=()=>[Math.max(1,document.documentElement.clientWidth-chip.offsetWidth-2*pad()),Math.max(1,document.documentElement.clientHeight-chip.offsetHeight-2*pad())];
  const clamp=(n,max=1)=>Math.max(0,Math.min(max,n));
  let bounds=[1,1],vx=-1,vy=-1,frame=0,last=0,over=false,keyboard=false,parkedRound=false,freePos=null;
  const place=(x,y)=>{mascot.style.transform='translate3d('+x.toFixed(2)+'px,'+y.toFixed(2)+'px,0)'};
  const faceMotion=()=>mascot.classList.toggle('left34',moving37()&&vx<0&&!parkedRound&&panel.hidden&&!playing);
  const hidden=()=>prefs().helper==='off'||document.body.classList.contains('studying-only');
  const blocked=()=>!!show35||hidden()||document.hidden||parkedRound||press||over||keyboard||playing||!panel.hidden||!pop.hidden||
    !moving37()||document.querySelector('dialog[open]')||document.activeElement?.matches('input:not([type=button]):not([type=checkbox]),textarea,[contenteditable=true]');
  // A rectangular billiard unfolds into a grid of reflected screens. A straight
  // line to a grid vertex can reach an exact corner on any aspect ratio.
  function route35(pos,w,h,vx,vy,leg){
    const [x,y]=pos||[.996,.984];
    const sx=x<=0?1:x>=1?-1:Math.sign(vx),sy=y<=0?1:y>=1?-1:Math.sign(vy);
    const [a,b]=[[3,4],[4,3],[3,5],[2,3],[3,2],[3,5]][leg%6];
    const dx=((w>=h?a:b)-(sx>0?x:1-x))*w*sx;
    const dy=((w>=h?b:a)-(sy>0?y:1-y))*h*sy;
    const length=Math.hypot(dx,dy);
    return {w,h,pos,x:x*w,y:y*h,dx:dx/length,dy:dy/length};
  }
  function step35(f,distance){
    const {w,h,x,y,dx,dy}=f;
    // Compare actual impact distances. Two different contacts in a single
    // rendered frame are NOT a corner. Epsilon is for numeric drift only.
    const tx=(dx<0?-x:w-x)/dx,ty=(dy<0?-y:h-y)/dy;
    const perfect=distance>0&&tx>0&&ty>0&&Math.abs(tx-ty)<1e-7&&Math.max(tx,ty)<=distance+1e-7;
    if(perfect){
      f.x=dx>0?w:0;f.y=dy>0?h:0;
      f.dx=-dx;f.dy=-dy;
    }else{
      [f.x,f.dx]=reflect34(x,dx,distance,w);
      [f.y,f.dy]=reflect34(y,dy,distance,h);
    }
    f.pos=[f.x/w,f.y/h];
    return {side:f.dx!==dx,vertical:f.dy!==dy,perfect};
  }
  const CORNER_COINS=25;
  function bank35(storage,id){
    const key='arcade26:profile';
    try{
      const p=initPlayer(storage.read(key,{}));
      if(!id||p.lastCorner35===id||!Number.isSafeInteger(p.coins+CORNER_COINS))return null;
      p.coins+=CORNER_COINS;
      p.cornerHits35=(Number.isSafeInteger(p.cornerHits35)?p.cornerHits35:0)+1;
      p.lastCorner35=id;
      storage.write(key,p);
      return storage.read(key,null)?.lastCorner35===id?p:null;
    }catch{return null}
  }
  // Use screen coordinates. Positive angles are clockwise. At the left edge
  // the body rolls clockwise while travelling down; on the right it reverses.
  // Store turns and turns/second, independent of animation frame rate.
  const TRICK_MS36=30000;
  function roll36(state,seconds,idle){
    const drag=.55;
    const lost=-Math.expm1(-drag*seconds);
    state.angle=(state.angle+idle*seconds+(state.rate-idle)*lost/drag)%1;
    state.rate+=(idle-state.rate)*lost;
  }
  function impact36(state,dx,dy,side,speed,strength){
    const along=side?Math.sign(dx)*dy:-Math.sign(dy)*dx;
    const slip=Math.min(1,Math.abs(along)/Math.hypot(dx,dy));
    const direction=Math.sign(along);
    const kick=direction*1.52*slip**1.45*(speed/120)**.72*strength;
    // Carry a little prior momentum without letting rapid rebounds run away.
    state.rate=Math.max(-1.85,Math.min(1.85,.14*state.rate+kick));
    return {angle:Math.round(Math.asin(slip)*180/Math.PI),rate:state.rate};
  }
  function spinStep36(state,f,distance,speed,strength,trick){
    // Use the same time of impact as the bounce. Integrate up to a collision,
    // apply its impulse there, then integrate the remaining fraction of a frame.
    const tx=(f.dx<0?-f.x:f.w-f.x)/f.dx;
    const ty=(f.dy<0?-f.y:f.h-f.y)/f.dy;
    const idle=(trick ? .19 : .052)*strength*Math.sqrt(speed/120);
    const coast=d=>roll36(state,d/speed,(Math.sign(state.rate)||1)*idle);
    const end=step35(f,distance);
    let lastHit=null;
    if(!strength||end.perfect){
      state.angle=state.rate=0;
    }else if(end.side||end.vertical){
      const firstX=end.side&&(!end.vertical||tx<=ty);
      const a=Math.max(0,Math.min(distance,firstX?tx:ty));
      coast(a);
      if(end.side&&end.vertical){
        // Even in one frame, distinct impacts are two wall hits, never a prize.
        impact36(state,firstX?f.dx:-f.dx,firstX?-f.dy:f.dy,firstX,speed,strength);
        const b=Math.max(a,Math.min(distance,firstX?ty:tx));
        coast(b-a);
        lastHit=impact36(state,f.dx,f.dy,!firstX,speed,strength);
        coast(distance-b);
      }else{
        lastHit=impact36(state,f.dx,f.dy,firstX,speed,strength);
        coast(distance-a);
      }
    }else coast(distance);
    // Ease into the upright pose just before the separate corner celebration.
    let angle=state.angle-Math.round(state.angle);
    if(Math.abs(tx-ty)<1e-7&&tx-distance<.36*speed){
      const u=Math.max(0,Math.min(1,(tx-distance)/(.36*speed)));
      angle*=u*u*(3-2*u);
    }
    return {...end,lastHit,angle};
  }
  function edgeOffset36(f,angle,halfW,halfH,extra){
    // Leave the pointer target and logical collision box stationary. Inset
    // only the rotating artwork, so its ears and feet stay inside the screen.
    const s=Math.abs(Math.sin(angle*2*Math.PI)),c=Math.abs(Math.cos(angle*2*Math.PI));
    const x=Math.max(0,halfW*c+halfH*s-halfW+extra);
    const y=Math.max(0,halfW*s+halfH*c-halfH+extra);
    return [Math.max(0,x-f.x)-Math.max(0,x-(f.w-f.x)),
            Math.max(0,y-f.y)-Math.max(0,y-(f.h-f.y))];
  }
  let flight35,leg35=0,freeTime35=0,actIndex35=0;
  const gyro36=document.getElementById('pb-gyro36'),rider36=document.getElementById('pb-rider36');
  const spin36={angle:0,rate:-.11};
  let lastHit36=null,ambient36=null,halfW36=0,halfH36=0,strength36=1;
  const acts35=['read','spin','nap','dance','juggle','magic'];
  function resetRoll36(){
    spin36.angle=spin36.rate=0;
    gyro36.style.transform='';
  }
  function paintRoll36(angle){
    // Keep the brim attached and the sleeping face upright throughout a nap.
    if(ambient36?.kind==='nap'){
      const fade=Math.min(1,ambient36.elapsed/550,(TRICK_MS36-ambient36.elapsed)/550);
      angle=(angle-Math.round(angle))*(1-fade);
    }
    const extra=ambient36?.kind==='nap'?17:ambient36?13:0;
    const [x,y]=edgeOffset36(flight35,angle,halfW36,halfH36,extra);
    gyro36.style.transform=`translate3d(${x.toFixed(2)}px,${y.toFixed(2)}px,0) rotate(${angle.toFixed(6)}turn)`;
  }
  // Capture the tail of the gesture in CSS pixels and event time. Long holds
  // and earlier turns in the drag must not add energy to a release.
  function sample37(samples,x,y,t){
    if(![x,y,t].every(Number.isFinite))return;
    const prev=samples[samples.length-1];
    if(prev&&t<prev.t)return;
    if(prev&&t===prev.t)samples.pop();
    samples.push({x,y,t});
    while(samples.length>2&&(samples[1].t<t-100||samples.length>72))samples.shift();
  }
  function flick37(samples,gripX,gripY,w,h,strength){
    const end=samples[samples.length-1];
    if(samples.length<2||w<2||h<2)return null;
    let moved=end.t;
    for(let i=samples.length-2;i>=0;i--){
      const p=samples[i];
      if(Math.hypot(end.x-p.x,end.y-p.y)>2)break;
      moved=p.t;
    }
    if(end.t-moved>=78)return null;
    // Sample the recent path at several scales. The shortest window follows
    // a last-second change of aim, while the longer windows smooth small jitter.
    let ux=0,uy=0;
    for(const [look,weight] of [[36,.5],[62,.32],[92,.18]]){
      let i=samples.length-2;
      while(i>0&&end.t-samples[i].t<look)i--;
      const a=samples[i],b=samples[i+1],ms=Math.min(look,end.t-a.t);
      if(ms<=0)continue;
      const ratio=Math.max(0,Math.min(1,(end.t-ms-a.t)/(b.t-a.t)));
      const scale=weight*1000/Math.max(10,ms);
      ux+=(end.x-a.x-(b.x-a.x)*ratio)*scale;
      uy+=(end.y-a.y-(b.y-a.y)*ratio)*scale;
    }
    const velocity=Math.hypot(ux,uy);
    if(velocity<185||Math.hypot(end.x-samples[0].x,end.y-samples[0].y)<10)return null;
    const dx=ux/velocity,dy=uy/velocity;
    // The release direction and lever arm both affect rotation. A tangential
    // flick at the rim transfers some of the launch energy into spin.
    const lever=gripX*dy-gripY*dx;
    const twist=.57*dx-.21*dy+.94*lever;
    const cap=Math.min(3450,Math.max(1550,2.5*Math.hypot(w,h)));
    const power=cap*Math.tanh(1.12*velocity/cap);
    const speed=power/Math.hypot(1,.42*twist*strength);
    const rate=3.25*Math.tanh(twist*power*strength/1540);
    return {dx,dy,speed,rate};
  }
  function launch37(pos,w,h,shot){
    return {pos,w,h,x:pos[0]*w,y:pos[1]*h,dx:shot.dx,dy:shot.dy,speed:shot.speed};
  }
  // Integrate exponential drag between contacts. Resolve each wall separately,
  // including several hits in a frame, and preserve the outgoing angle.
  function coast37(f,spin,dt,strength,cruise){
    const drag=cruise ? .52 : 1.04;
    const threshold=cruise||13;
    let side=false,vertical=false,perfect=false,lastHit=null,done=false;
    for(let n=0;n<20&&dt>1e-10;n++){
      const {x,y,w,h,dx,dy,speed}=f;
      const tx=dx===0?Infinity:(dx<0?-x:w-x)/dx;
      const ty=dy===0?Infinity:(dy<0?-y:h-y)/dy;
      const wall=Math.min(tx,ty);
      const tillSlow=Math.max(0,Math.log(speed/threshold)/drag);
      const span=Math.min(dt,tillSlow);
      const travel=-speed*Math.expm1(-drag*span)/drag;
      const hit=wall<=travel+1e-8;
      const d=hit?Math.min(wall,travel):travel;
      const elapsed=hit?-Math.log1p(-d*drag/speed)/drag:span;
      f.x=Math.min(w,Math.max(0,x+dx*d));f.y=Math.min(h,Math.max(0,y+dy*d));
      f.speed=Math.max(0,speed-drag*d);dt-=elapsed;
      if(strength)roll36(spin,elapsed,0);
      else spin.angle=spin.rate=0;
      if(!hit){done=tillSlow<=span;break}
      const both=Math.abs(tx-ty)<1e-7;
      if(both||tx<ty){f.x=dx>0?w:0;f.dx=-dx;side=true}
      if(both||ty<tx){f.y=dy>0?h:0;f.dy=-dy;vertical=true}
      // A release on a boundary may need to reverse immediately. A drop
      // directly into the corner never qualifies as a flying impact.
      if(both&&wall>1e-7){
        perfect=true;spin.angle=spin.rate=0;break;
      }
      if(strength){
        const tangential=tx<ty?Math.sign(f.dx)*f.dy:-Math.sign(f.dy)*f.dx;
        const impulse=tangential*strength*Math.sqrt(f.speed/395);
        spin.rate=Math.max(-3.25,Math.min(3.25,.62*spin.rate+impulse));
        lastHit={angle:Math.round(Math.asin(Math.min(1,Math.abs(tangential)))*180/Math.PI),rate:spin.rate};
      }
      f.speed*=.97-.13*Math.abs(tx<ty?dx:dy);
      if(f.speed<=threshold){done=true;break}
    }
    f.pos=[f.x/f.w,f.y/f.h];
    const upright=cruise?1:Math.min(1,Math.max(0,(f.speed-13)/60));
    return {side,vertical,perfect,lastHit,done,angle:(spin.angle-Math.round(spin.angle))*upright};
  }
  // After the throw slows to cruising speed, select a regular DVD trajectory
  // close to the outgoing bearing. Never steer an active throw toward a reward.
  function rejoin37(f){
    const {w,h,pos,dx,dy}=f;
    const sx=f.x===0?1:f.x===w?-1:Math.sign(dx)||1;
    const sy=f.y===0?1:f.y===h?-1:Math.sign(dy)||1;
    let best=Infinity,out;
    const diag=Math.hypot(w,h);
    for(let a=0;a<6;a++)for(let b=0;b<6;b++){
      const x=(sx>0?w-f.x:f.x)+w*a,y=(sy>0?h-f.y:f.y)+h*b;
      const length=Math.hypot(x,y);
      if(length<1.9*diag||length>4.8*diag)continue;
      const cost=Math.abs(Math.abs(dx)*y-Math.abs(dy)*x)/length+.035*Math.abs(length/diag-3);
      if(cost<best){best=cost;out={w,h,pos,x:f.x,y:f.y,dx:sx*x/length,dy:sy*y/length}}
    }
    return out||route35(pos,w,h,sx,sy,0);
  }
  let lastThrow37=null,dustTime37=0;
  const inFlight37=()=>!!flight35?.speed;
  const moving37=()=>bouncing()||inFlight37();
  const canThrow37=()=>prefs().flick!=='off'&&!reduced()&&!parkedRound&&!hidden()&&
    !playing&&panel.hidden&&!document.hidden&&!document.querySelector('dialog[open]');
  function stopThrow37(){
    if(!inFlight37())return;
    flight35=null;resetRoll36();
    if(!bouncing())savePos();
  }
  function trail37(t,f){
    if(t-dustTime37<26||f.speed<380||StudyPrefs.particles===false||!face.animate)return;
    dustTime37=t;
    const bit=document.createElement('i');
    bit.setAttribute('aria-hidden','true');bit.className='wake37';
    const n=Math.min(1,f.speed/1900);
    bit.style.cssText=`left:${pad()+f.x+halfW36}px;top:${pad()+f.y+halfH36}px;--tilt:${Math.atan2(f.dy,f.dx)}rad;--length:${8+26*n}px`;
    document.body.append(bit);
    const fade=bit.animate([{opacity:.76,scale:1},{opacity:0,scale:.28}],{duration:208,easing:'ease-out'});
    fade.onfinish=fade.oncancel=()=>bit.remove();
  }
  function throwInfo37(){
    if(prefs().flick==='off'||reduced())return '';
    if(!lastThrow37)return '<small class="tip37">Flick me to throw. Hold still to drop.</small>';
    const {dx,dy,speed,rate}=lastThrow37;
    const angle=Math.round(Math.atan2(-dy,dx)*180/Math.PI+360)%360;
    const dir=['→','↗','↑','↖','←','↙','↓','↘'][Math.round(angle/45)%8];
    return `<div class="throw37"><span>Last throw <b>${dir} ${angle}°</b></span><span>Speed <b>${Math.round(speed)} px/s</b></span><span>Spin <b>${rate===0?'':rate<0?'↺':'↻'} ${Math.abs(rate).toFixed(2)} rps</b></span></div>`;
  }
  function tick34(t){
    frame=0;
    if(press||over||keyboard||parkedRound||playing||!panel.hidden||!pop.hidden||!moving37()||document.hidden||hidden()||show35){last=0;return}
    const elapsed=last?Math.max(0,t-last):0;last=t;
    const dt=Math.min(.064,elapsed/1000);
    const [w,h]=bounds;
    if(w<=1||h<=1){last=0;return}
    if(inFlight37()&&(flight35.w!==w||flight35.h!==h)){
      flight35=launch37(pos,w,h,flight35);
    }
    if(!flight35||flight35.pos!==pos||flight35.w!==w||flight35.h!==h){
      if(!bouncing()){stopThrow37();return}
      flight35=route35(pos,w,h,vx,vy,leg35);
    }
    const speed=Math.min(122,Math.max(65,Math.hypot(w,h)*.08))*({1:.55,2:1,3:1.8}[prefs().pace]||1);
    const cast=inFlight37();
    const {side,vertical,perfect,lastHit,angle,done}=cast?
      coast37(flight35,spin36,dt,strength36,bouncing()?speed:0):
      spinStep36(spin36,flight35,dt*speed,speed,strength36,ambient36?.kind==='spin');
    vx=Math.sign(flight35.dx)||vx;vy=Math.sign(flight35.dy)||vy;pos=flight35.pos;
    place(pad()+flight35.x,pad()+flight35.y);
    if(side||vertical)faceMotion();
    if(perfect){
      const pay=!blocked();
      flight35=null;leg35++;resetRoll36();
      if(!bouncing())savePos();
      if(pay)return corner35();
      return run34();
    }
    if(lastHit)lastHit36=lastHit;
    if(side||vertical)sparkle34(side,vertical,false);
    if(cast)trail37(t,flight35);
    else if(prefs().motion!=='off'&&prefs().tricks!=='off')roam36(elapsed);
    if(strength36||ambient36)paintRoll36(angle);
    if(done){
      if(!bouncing()){stopThrow37();return run34()}
      flight35=rejoin37(flight35);
      vx=Math.sign(flight35.dx);vy=Math.sign(flight35.dy);faceMotion();
    }
    frame=requestAnimationFrame(tick34);
  }
  // An automatic trick occupies its own layer, leaving the flight loop running.
  // While a corner celebration is on screen, the current trick waits its turn.
  const coin35='<svg viewBox="0 0 30 30" width="21" height="21" aria-hidden="true"><path d="M10 2h10l8 8v10l-8 8H10l-8-8V10Z" fill="#db8527" stroke="#94490e" stroke-width="1.4"/><path d="M10 2h10l7 7v9l-7 7H10l-7-7V9Z" fill="#ffca40" stroke="#ffe697" stroke-width="2"/><path fill="#965215" d="M7 8q4-1 7 2v10q-3-3-7-2zm16 0q-4-1-7 2v10q3-3 7-2Z"/></svg>';
  const crown35='<svg class="crown35" viewBox="0 0 36 22" shape-rendering="crispEdges"><path fill="#411d58" d="M1 3h5v3h3v3h3V6h2V3h2V0h4v3h2v3h2v3h3V6h3V3h5v8h-2v6h-2v5H5v-5H3v-6H1z"/><path fill="#ffbb2f" d="M3 5h2v3h3v3h6V7h2V4h4v3h2v4h6V8h3V5h2v5h-2v5H5v-5H3zM7 17h22v3H7z"/><path fill="#fff5a5" d="M3 5h2v5H3zm13-2h4v4h-4zM31 5h2v5h-2zM7 17h22v1H7z"/><path fill="#ca3566" d="M17 9h2v2h2v2h-2v2h-2v-2h-2v-2h2z"/><path fill="#0c8fbc" d="M7 12h3v3H7zm19 0h3v3h-3z"/></svg>';
  const sheet35='<svg viewBox="0 0 29 36" shape-rendering="crispEdges"><path fill="#321744" d="M0 1h19v2h6v2h4v31h-5v-2H0z"/><path fill="#c76138" d="M2 5h20v2h5v26h-2v-2H2z"/><path fill="#ffecad" d="M4 3h14v2h6v2h3v24h-3v-2H4z"/><path fill="#fff9e4" d="M4 3h14v2h5v2h3v21h-5v-2H4z"/><path fill="#9d6a74" d="M8 9h10v2H8zm0 5h14v2H8zm0 5h11v2H8z"/></svg>';
  const book35=`<span class="book35"><span class="cover35">${sheet35}</span><span class="cover35 right35">${sheet35}</span><span class="turn35">${sheet35}</span>
    <svg class="paws35" viewBox="0 0 70 42" shape-rendering="crispEdges"><path fill="#127082" d="M42 31h6v10l-3-3-3 3z"/><path fill="#391b56" d="M0 20h4v-4h9v3h4v8h-4v4H3v-4H0zm70 0h-4v-4h-9v3h-4v8h4v4h10v-4h3z"/><path fill="#aa62c4" d="M3 22h3v-3h5v3h3v4h-3v2H5v-2H3zm64 0h-3v-3h-5v3h-3v4h3v2h6v-2h2z"/></svg></span>`;
  const sleep35=`<svg class="night35" viewBox="0 0 52 31" shape-rendering="crispEdges"><path fill="#2d194a" d="M0 30v-9h3v-8h5V8h5V4h6V1h13v3h7v4h4v5h4v5h5v10h-9v-4h-5v-6h-4v12z"/><path fill="#5682ee" d="M5 24V14h5V9h5V6h5V3h10v3h7v4h4v5h4v6h-5v-5h-6v-4h-3v12z"/><path fill="#d1f9ff" d="M2 22h30v6H2zm41-3h7v7h-7z"/><path fill="#ffea76" d="M18 8h3v4h3v2h-3v4h-3v-4h-3v-2h3z"/></svg><i class="zz35">z</i><i class="zz35">z</i><i class="zz35">Z</i>`;
  const orbit35='<span class="orbit35"><i>✦</i><i>✦</i><i>✦</i></span>';
    const dance38=`<svg class="phones38" viewBox="0 0 50 31" shape-rendering="crispEdges"><path fill="#26174b" d="M0 31V12h4V7h5V3h6V0h20v3h6v4h5v5h4v19H37V13h3V9h-5V6H15v3h-5v4h3v18z"/><path fill="#ffd75d" d="M5 13V8h5V5h6V2h18v3h6v3h5v5h-3V9h-4V6h-5V5H17v2h-6v3H8v3z"/><path fill="#eb4e92" d="M2 15h9v13H2zm37 0h9v13h-9z"/><path fill="#ffabd9" d="M3 16h3v8H3zm37 0h3v8h-3z"/></svg><i class="note38">♪</i><i class="note38">♫</i><i class="note38">♪</i>`;
  const juggle38=['#65eeff','#ffca3e','#ff6da4'].map((c,i)=>`<span class="arc38" style="--phase:${-i*.66}s"><svg viewBox="0 0 12 12" shape-rendering="crispEdges"><path fill="#271641" d="M3 0h6v2h2v2h1v5h-2v2H8v1H3v-2H1V8H0V4h1V2h2z"/><path fill="${c}" d="M4 1h4v2h2v5H8v2H4V9H2V4h2z"/><path fill="white" d="M4 2h3v2H4v2H3V3h1z"/></svg></span>`).join('')+`<b class="paw38"></b><b class="paw38"></b>`;
  const magic38=`<svg class="wand38" viewBox="0 0 30 46" shape-rendering="crispEdges"><path stroke="#25113e" stroke-width="7" d="M4 43 20 11"/><path stroke="#ef9747" stroke-width="3" d="M4 43 20 11"/><path fill="#ffdf64" stroke="#5a2361" stroke-width="2" d="m19 1 3 6 7 1-5 6 1 7-6-4-7 4 2-8-6-5 8-1z"/><path fill="white" d="M18 6h2v4h4v2h-4v3h-2v-3h-3v-2h3z"/></svg><i class="star38">✦</i><i class="star38">✧</i><i class="star38">✦</i>`;
  const props36={dance:dance38,juggle:juggle38,magic:magic38,spin:orbit35,read:book35,nap:sleep35,win:crown35};
  let show35=null;
  function mount36(target,kind){
    const prop=document.createElement('span');
    prop.className='props35';prop.setAttribute('aria-hidden','true');
    prop.innerHTML=props36[kind];
    if(!reduced())target.classList.add('pb-'+kind+'35');
    target.append(prop);
    return {target,kind,prop};
  }
  function unmount36({target,kind,prop}){
    target.classList.remove('pb-'+kind+'35');
    prop.remove();
  }
  function stopRoam36(){
    if(ambient36)unmount36(ambient36);
    ambient36=null;freeTime35=0;
    if(!strength36)resetRoll36();
  }
  function roam36(ms){
    if(ambient36){
      ambient36.elapsed+=ms;
      if(ambient36.elapsed>=TRICK_MS36)stopRoam36();
      return;
    }
    freeTime35+=ms;
    if(freeTime35<(actIndex35===0?6000:18000))return;
    let kind=acts35[actIndex35++%acts35.length];
    if(kind==='spin'&&!strength36)kind=acts35[actIndex35++%acts35.length];
    ambient36={...mount36(rider36,kind),elapsed:0};
    freeTime35=0;
  }
  function clearAct35(){
    if(!show35)return;
    const finished=show35;
    show35=null;
    clearTimeout(finished.timeout);unmount36(finished);
    finished.banner?.remove();
    if(finished.control){
      finished.control.setAttribute('aria-pressed','false');
      const quote=el('quote');
      if(quote)quote.textContent='Pick a trick or tap me!';
    }
  }
  function stage35(target,kind,duration){
    clearAct35();
    const show=show35=mount36(target,kind);
    show.timeout=setTimeout(()=>{
      if(show35!==show)return;
      clearAct35();run34();
    },duration);
    run34();
    return show;
  }
  function perform35(target,kind){
    if(show35?.kind===kind){clearAct35();return}
    const show=stage35(target,kind,TRICK_MS36);
    show.control=panel.querySelector('[data-guide="'+kind+'"]');
    show.control.setAttribute('aria-pressed','true');
    const lines={spin:'Watch me spin!',read:'Just one more chapter…',nap:'A quick power nap…',dance:'I’ve got the beat!',juggle:'One, two, three… catch!',magic:'A little stardust!'};
    el('quote').textContent=lines[kind];
  }
  function lastSpin36(){
    if(!lastHit36||!strength36)return '';
    const {angle,rate}=lastHit36,dir=rate<0?'counterclockwise':'clockwise';
    return `<small class="last36">Last bounce · ${angle}° <span aria-label="${dir}">${rate<0?'↺':'↻'}</span> ${Math.abs(rate).toFixed(2)} turns/s</small>`;
  }
  function corner35(){
    const dx=vx,dy=vy;
    const show=stage35(face,'win',2450);
    // The ID belongs to the physical collision, never to an animation event.
    const id=Date.now().toString(36)+'-'+leg35+'-'+Math.random().toString(36).slice(2);
    const paid=bank35(portable,id);
    const banner=show.banner=document.createElement('div');
    banner.className='corner35 '+(dx<0?'east35 ':'')+(dy<0?'south35 ':'')+(reduced()?'still35':'');
    banner.setAttribute('role','status');
    banner.innerHTML=`<div class="ticket35"><span aria-hidden="true">${coin35}</span><div><strong>Perfect corner!</strong>
      <span>${paid?'+'+CORNER_COINS+' coins':'Couldn’t save coins'}</span></div></div>`;
    document.body.append(banner);
    if(paid&&!room){arcade.syncCorner(paid);if(typeof home38!=='undefined')home38.refresh()}
    if(paid)StudyPrefs.cornerChime?.();
    face.style.setProperty('--jump-x',dx*14+'px');
    face.style.setProperty('--jump-y',dy*31+'px');
    face.style.setProperty('--spin',dx*dy*720+'deg');
    if(!reduced()&&StudyPrefs.particles!==false){
      sparkle34(true,true,true);
      for(let i=0;i<12;i++){
        const bit=document.createElement('i');
        bit.className='reward35';bit.setAttribute('aria-hidden','true');
        bit.innerHTML=paid&&i%2===0?coin35:'✦';
        const a=(i+.8)*Math.PI/25,reach=72+(i*47)%94;
        bit.style.cssText=`--x:${Math.cos(a)*reach*dx}px;--y:${Math.sin(a)*reach*dy}px;--delay:${i*43}ms;--angle:${dx*(i%2===0?360:165)}deg`;
        banner.append(bit);
      }
    }
  }
  function sparkle34(side,vertical,corner){
    if(reduced()||StudyPrefs.particles===false||!face.animate)return;
    const n=corner?9:4;
    for(let i=0;i<n;i++){
      const bit=document.createElement('i');
      bit.className='pb-pixel34';bit.setAttribute('aria-hidden','true');
      bit.style.cssText='left:'+(side?(vx>0?4:96):50)+'%;top:'+(vertical?(vy>0?8:92):50)+'%;background:'+['#ffc856','#7bddff','#d3afff','#fff1ce'][i%4];
      const span=(i/(n-1)-.5)*(corner?94:54),spread=(i%2)*14+8;
      const dx=side?spread*vx:span,dy=vertical?spread*vy:span;
      mascot.append(bit);
      const a=bit.animate([{transform:'translate(-50%,-50%)',opacity:1},
        {transform:'translate('+dx+'px,'+dy+'px) scale(.4)',opacity:0}],{duration:corner?590:345,easing:'ease-out'});
      a.onfinish=a.oncancel=()=>bit.remove();
    }
  }
  function run34(){
    if(frame)cancelAnimationFrame(frame);
    frame=last=0;
    if(inFlight37()&&!canThrow37())stopThrow37();
    faceMotion();
    const next=reduced()?0:([0,.5,1,1.52][Number(prefs().roll)]??1);
    if(next!==strength36){strength36=next;lastHit36=null;resetRoll36()}
    const interrupted=press||playing||!panel.hidden||!moving37()||parkedRound||hidden();
    if(interrupted||reduced()||prefs().tricks==='off'||(!strength36&&ambient36?.kind==='spin'))stopRoam36();
    if(interrupted||reduced())resetRoll36();
    const active=!blocked();
    mascot.classList.toggle('moving34',active);
    if(active)frame=requestAnimationFrame(tick34);
  }
  function park34(enable){
    if(!enable)savePos();
    StudyPrefs.setBounce(enable);
    run34();
  }
  function refresh34(){
    // Keep the moving sprite away from answers during a round.
    const inRound=!!(!room&&document.querySelector('#app .pb-hold33'));
    if(show35&&(inRound||hidden()||document.hidden||document.querySelector('dialog[open]')||
        (show35.target===face&&!moving37()&&show35.kind!=='win')||(!show35.target.isConnected)||reduced()&&show35.target.classList.contains('pb-'+show35.kind+'35')))clearAct35();
    if(press&&(inRound!==parkedRound||hidden()||document.hidden||document.querySelector('dialog[open]')))release37(null,false);
    if(inRound!==parkedRound){
      stopThrow37();
      if(inRound){freePos=pos;pos=[.994,.986]}
      else{pos=freePos;freePos=null}
      parkedRound=inRound;
    }
    if(hidden()&&(!panel.hidden||playing)){
      clearTimeout(auto);
      if(playing){playing=false;pos=playingPos}
      panel.hidden=pop.hidden=true;panel.innerHTML='';chip.setAttribute('aria-expanded','false');
    }
    arrange();run34();
  }
  function arrange(){
    const [w,h]=bounds=range();
    halfW36=chip.offsetWidth/2;halfH36=chip.offsetHeight/2;
    const x=Math.round(pad()+w*(pos?.[0]??.996)),y=Math.round(pad()+h*(pos?.[1]??.984));
    place(x,y);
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
  function syncLook(){clearAct35();stopThrow37();const id=getLook();mascot.classList.toggle('keeper34',id===ETERNAL);stopRoam36();resetRoll36();rider36.innerHTML=companion(id);arrange()}
  function say(text){
    clearTimeout(timer);pop.textContent=text;pop.hidden=false;arrange();run34();timer=setTimeout(()=>{pop.hidden=true;run34()},3200);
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
    clearAct35();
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
  function close(){clearAct35();panel.hidden=true;chip.setAttribute('aria-expanded','false');panel.innerHTML='';run34()}
  function tab(name){
    clearAct35();
    const p=profile(),id=getLook();
    const live=!room&&(arcade.running||knowledgeTest.running||session&&!session.result||section==='big-quiz'&&!document.querySelector('.bq-results'));
    const profileLink=room?'<a class="pb-action33" href="./index.html?app=games#profile">Open study profile</a>':'<button data-guide="profile">Study profile</button>';
    const info=room?null:studyGuide.totals(),weak=info?.weak;
    const hint=room?'Open your study profile to see where to focus next.':weak?`Try <b>${escape(weak.label)}</b> in ${escape(weak.subject)}. You got ${weak.h} of ${weak.n} right. Let’s revisit the tricky ones.`:
      info?.total?'All clear so far. Mix in a new subject to keep it interesting.':'Try an Everything Quiz. I’ll spot topics to review as you answer.';
    const study=`<div class="pb-advice33"><p>${hint}</p>
      ${live?'<small>Finish or leave this round to start another.</small>':room?profileLink:
        `<div>${weak?`<button class="pb-action33" data-guide="practice">Quick practice</button>`:`<button class="pb-action33" data-guide="mix">Everything Quiz</button>`}${profileLink}${window.studio43?.guide(p)||""}</div>`}
      </div>`;
    const costume=`<p>Choose a study guide. Unlock more looks in the Shop.</p><div class="pb-faces33">${[ETERNAL,...p.owned.filter(i=>i!==ETERNAL&&crew[i])].map(i=>`<button data-guide="skin" data-id="${i}" aria-pressed="${i===id}">${companion(i)}<span>${i===ETERNAL?'Beaver':crew[i][0]}</span></button>`).join('')}</div><small>Your guide is separate from your game character.</small>`;
    const play=`<div class="pb-play33"><button id="pb-avatar33" data-guide="boop" aria-label="Boop companion">${companion(id)}</button>
      <p id="pb-quote33" role="status">Pick a trick or tap me!</p>
      <div class="tricks35">
        <button data-guide="spin" aria-pressed="false" title="30 seconds · Tap again to stop">Spin</button><button data-guide="read" aria-pressed="false" title="30 seconds · Tap again to stop">Read</button><button data-guide="nap" aria-pressed="false" title="30 seconds · Tap again to stop">Nap</button>
        <button data-guide="dance" aria-pressed="false" title="30 seconds · Tap again to stop">Dance</button><button data-guide="juggle" aria-pressed="false" title="30 seconds · Tap again to stop">Juggle</button><button data-guide="magic" aria-pressed="false" title="30 seconds · Tap again to stop">Magic</button>
        <button data-guide="boop">Boop</button><button data-guide="snack">Feed</button><button data-guide="catch">Catch me</button></div>
      <small class="record35">${coin35}<b>${Number(p.cornerHits35)||0} perfect corner${p.cornerHits35===1?'':'s'}</b> · ${CORNER_COINS} coins each</small>${lastSpin36()}${throwInfo37()}</div>`;
    const toggle34=reducedQuery.matches?'<small>Reduced motion is on</small>':
      '<button type="button" data-guide="bounce"><svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" fill="currentColor"><path d="'+(bouncing()?'M3 2h4v12H3zM9 2h4v12H9z':'M3 2l11 6-11 6z')+'"/></svg>'+(bouncing()?'Pause bounce':'Start bouncing')+'</button>';
    panel.innerHTML=`<div class="pb-cap33">${companion(id)}<div><strong>${crew[id][0]}</strong><small>Study guide · by Purple Beaver</small></div>
      <button data-guide="close" aria-label="Close study guide">×</button></div>
      <div class="pb-switch33">${[['study','Study'],['play','Play'],['look','Looks']].map(([k,n])=>`<button data-guide="${k}" aria-pressed="${name===k}">${n}</button>`).join('')}</div>
      ${name==='play'?play:name==='look'?costume:study}<div class="pb-tail33">${toggle34}<button data-guide="home" title="Park in the bottom right">Park in corner</button></div>`;
    panel.hidden=false;chip.setAttribute('aria-expanded','true');pop.hidden=true;arrange();run34();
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
    if(cmd==='home'||cmd==='bounce'){
      const start=cmd==='bounce'&&!bouncing();
      if(cmd==='home'){pos=null;freePos=null}
      if(!start&&parkedRound)freePos=pos;
      park34(start);close();arrange();
      if(e.detail===0)chip.focus();
      return;
    }
    if(acts35.includes(cmd))return perform35(el('avatar'),cmd);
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
  let suppressTimer37=0,ignoreHover37=0;
  function record37(e){
    const points=e.getCoalescedEvents?.()||[];
    for(const p of points)sample37(press.path,p.clientX,p.clientY,p.timeStamp);
    sample37(press.path,e.clientX,e.clientY,e.timeStamp);
  }
  function drag37(e){
    if(!press||press.id!==e.pointerId)return;
    record37(e);
    const x=e.clientX-press.x,y=e.clientY-press.y;
    if(!suppress&&Math.hypot(x,y)<6)return;
    if(!suppress){
      if(!panel.hidden)close();
      clearTimeout(timer);pop.hidden=true;
      if(playing){clearTimeout(auto);playing=false}
      suppress=true;
      mascot.classList.add('grab37');
      for(const a of face.getAnimations?.()||[])a.cancel();
    }
    const [w,h]=bounds;
    pos=[clamp((press.left-pad()+x)/w),clamp((press.top-pad()+y)/h)];
    place(pad()+pos[0]*w,pad()+pos[1]*h);
  }
  function release37(e,allow){
    if(!press||(e&&press.id!==e.pointerId))return;
    if(allow)drag37(e);
    const hold=press;
    press=null;
    mascot.classList.remove('grab37');
    if(suppress){
      savePos();
      if(parkedRound)freePos=pos;
      const [w,h]=bounds;
      const shot=allow&&canThrow37()&&flick37(hold.path,hold.gx,hold.gy,w,h,strength36);
      if(shot){
        lastThrow37=shot;lastHit36=null;
        flight35=launch37(pos,w,h,shot);
        vx=Math.sign(shot.dx)||vx;vy=Math.sign(shot.dy)||vy;
        spin36.angle=0;spin36.rate=shot.rate;
        // Mouse hover usually holds the guide still. Let it clear the pointer
        // before restoring that behaviour so mouse throws work like touch.
        over=keyboard=false;ignoreHover37=performance.now()+180;
      }
      suppressTimer37=setTimeout(()=>{suppress=false},350);
    }
    if(!allow&&chip.hasPointerCapture?.(hold.id))chip.releasePointerCapture(hold.id);
    run34();
  }
  chip.onpointerdown=e=>{
    if(press||e.button!==0||!e.isPrimary)return;
    clearTimeout(suppressTimer37);
    clearAct35();stopThrow37();
    const r=chip.getBoundingClientRect();
    press={id:e.pointerId,x:e.clientX,y:e.clientY,left:r.left,top:r.top,path:[],
      gx:clamp((e.clientX-r.left)/r.width)*2-1,gy:clamp((e.clientY-r.top)/r.height)*2-1};
    record37(e);
    over=keyboard=suppress=false;run34();
    chip.setPointerCapture(e.pointerId);
  };
  chip.onpointermove=drag37;
  chip.onpointerup=e=>release37(e,true);
  chip.onpointercancel=chip.onlostpointercapture=e=>release37(e,false);
  chip.ondragstart=()=>false;
  chip.oncontextmenu=e=>{if(press)e.preventDefault()};
  window.addEventListener('blur',()=>release37(null,false));
  chip.onclick=()=>{
    if(suppress)return;
    if(playing){round++;catchMe();return;}
    if(!panel.hidden){close();return;}
    hit++;spring('boop');tab('study');
  };
  chip.onkeydown=e=>{
    const delta={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[e.key];
    if(!delta)return;
    e.preventDefault();e.stopPropagation();clearAct35();stopThrow37();keyboard=true;run34();
    pos=(pos||[1,1]).map((n,i)=>clamp(n+delta[i]*.05));arrange();savePos();
  };
  document.addEventListener('pointerdown',e=>{if(!panel.hidden&&!mascot.contains(e.target))close()},true);
  document.addEventListener('keydown',e=>{
    if(press&&e.key==='Escape'){e.stopImmediatePropagation();release37(null,false);return;}
    if(playing&&e.key==='Escape'){e.stopImmediatePropagation();clearTimeout(auto);playing=false;pos=playingPos;arrange();pop.hidden=true;run34();return;}
    if(!panel.hidden&&e.key==='Escape'){e.stopImmediatePropagation();close();chip.focus();return;}
    if(e.target.closest?.('#beaver33')&&!e.key.startsWith('Arrow')){e.stopImmediatePropagation();return;}
    if(e.key.toLowerCase()==='p'&&!e.ctrlKey&&!e.metaKey&&!e.altKey&&!e.repeat&&!e.target.closest('input,select,textarea,[contenteditable],dialog')){
      const pause=[...document.querySelectorAll('.pb-hold33')].find(b=>b.offsetWidth);
      if(pause){e.preventDefault();e.stopImmediatePropagation();pause.click()}
    }
  },true);
  window.addEventListener('storage',e=>{if(e.key===portable.accountKey&&room)location.reload();if(e.key===portable.prefix+'arcade26:profile'){syncLook();close()}});
  // Hover, touching the guide, and moving keyboard focus to it all hold it still.
  chip.addEventListener('pointermove',e=>{if(!press&&!over&&performance.now()>=ignoreHover37&&e.pointerType==='mouse'&&(e.movementX||e.movementY)){over=true;run34()}});
  chip.addEventListener('pointerleave',()=>{over=false;run34()});
  chip.addEventListener('focus',()=>{keyboard=chip.matches(':focus-visible');run34()});
  chip.addEventListener('blur',()=>{keyboard=false;run34()});
  document.addEventListener('focusin',run34);
  document.addEventListener('focusout',()=>queueMicrotask(run34));
  document.addEventListener('visibilitychange',refresh34);
  window.addEventListener('resize',refresh34);
  window.addEventListener('pagehide',()=>{release37(null,false);stopThrow37();clearAct35();stopRoam36();if(frame)cancelAnimationFrame(frame);frame=last=0});
  window.addEventListener('pageshow',()=>{syncLook();refresh34()});
  reducedQuery.addEventListener('change',refresh34);
  new MutationObserver(refresh34).observe(document.documentElement,{attributes:true,attributeFilter:['data-helper','data-bounce','data-pace','data-motion','data-roll','data-tricks','data-flick']});
  new MutationObserver(refresh34).observe(document.body,{attributes:true,attributeFilter:['class']});
  // A round, dialog or page change can move the active area. Avoid observing the moving sprite itself.
  const main34=document.getElementById('app');
  if(main34)new MutationObserver(refresh34).observe(main34,{childList:true});
  const modal34=new MutationObserver(rows=>{
    if(rows.some(r=>r.type==='attributes'||[...r.addedNodes,...r.removedNodes].some(node=>node.nodeName==='DIALOG')))refresh34();
  });
  modal34.observe(document.body,{childList:true,attributes:true,subtree:true,attributeFilter:['open']});
  if('ResizeObserver' in window){
    const observer=new ResizeObserver(refresh34);
    observer.observe(document.documentElement);observer.observe(chip);
  }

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
  syncLook();brand();refresh34();
})();
