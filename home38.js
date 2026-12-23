// Étude dashboard and account controls. All devices share the original player save.
const home38=(()=>{
  const key='arcade26:profile', player=()=>initPlayer(portable.read(key,{}));
  const n=x=>Number(x||0).toLocaleString('en-CA');
  const art=i=>`<span class="tile-art38 tile38-${i}" aria-hidden="true"></span>`;
  // The four V38 hero choices use codes 100–103. Keep those saves readable
  // while giving every new companion, including IDs 100–103, a distinct code.
  const hero42=i=>i>=100&&i<=103;
  const picture42=i=>i===ETERNAL?-1:hero42(i)?i+100:i;
  const fromPicture42=i=>i>=200&&i<=203?i-100:i;
  const pictureName42=i=>i<0?'Purple Beaver':hero42(i)?['Knight','Ranger','Mage','Healer'][i-100]:crew[fromPicture42(i)][0];
  // V45. Only a flat, bounded thumbnail goes into the existing private save.
  const validPhoto45=v=>typeof v==='string'&&v.length<=48000&&/^data:image\/(jpeg|webp);base64,[A-Za-z0-9+/]+={0,2}$/.test(v);
  const badge45=()=>'<span class="badge45" aria-hidden="true">'+avatar(player())+'</span>';
  let editor45;
  function editPicture45(p,icons,selected){
    const usePhoto=validPhoto45(p.photo45);
    return `<fieldset class="pictures45"><legend>Profile picture</legend>
      <div class="pick45"><div class="preview45"><span>${avatar(p)}</span><canvas width="256" height="256" hidden tabindex="0" aria-label="Move picture using arrow keys"></canvas></div>
      <div><button type="button" class="btn38" id="upload45">${usePhoto?'Change photo':'Upload photo'}</button>
        <input type="file" id="file45" accept="image/jpeg,image/png,image/webp" hidden aria-label="Choose a photo">
        <button type="button" class="text38" id="remove45" ${usePhoto?'':'hidden'}>Remove photo</button>
        <small>JPG, PNG or WebP · Up to 12 MB</small></div></div>
      <div class="crop45" hidden><label>Zoom <input id="zoom45" type="range" min="1" max="4" step=".01" value="1"></label>
        <small>Drag the picture or use the arrow keys to centre it.</small></div>
      <small role="status" id="status45"></small>
      <div class="or45">Choose a character</div>
      <div class="icons38">${icons.map(i=>`<label title="${esc(pictureName42(i))}"><input aria-label="${esc(pictureName42(i))}" type="radio" name="avatar" value="${i}" ${!usePhoto&&i===selected?'checked':''}><span>${avatar({avatar38:i,owned:p.owned,wear:p.wear})}</span></label>`).join('')}</div>
      <small>Your picture is private. Your game companion stays the same.</small></fieldset>`;
  }
  function mountPicture45(root,p,selected){
    const one=s=>root.querySelector(s),file=one('#file45'),upload=one('#upload45'),remove=one('#remove45');
    const status=one('#status45'),thumb=one('.preview45 span'),canvas=one('.preview45 canvas'),zoom=one('#zoom45');
    const radios=Array.from(root.querySelectorAll('[name=avatar]'));
    let active=validPhoto45(p.photo45)?p.photo45:'',icon=selected,source=null,x=0,y=0,drag=null,ticket=0,loading=false;
    function state(){
      const crop=!!source,photo=crop||!!active;
      thumb.hidden=crop;canvas.hidden=!crop;one('.crop45').hidden=!crop;
      remove.hidden=!photo;upload.textContent=photo?'Change photo':'Upload photo';
      for(const radio of radios)radio.checked=!photo&&Number(radio.value)===icon;
      if(!photo)thumb.innerHTML=avatar({avatar38:icon,owned:p.owned,wear:p.wear});
    }
    function choose(i){
      ticket++;icon=i;source=drag=null;active='';loading=false;status.textContent='';state();
    }
    for(const radio of radios)radio.onchange=()=>{if(radio.checked)choose(Number(radio.value))};
    remove.onclick=()=>{choose(icon);upload.focus()};
    upload.onclick=()=>file.click();
    function draw(){
      if(!source)return;
      const ctx=canvas.getContext('2d'),w=source.naturalWidth,h=source.naturalHeight;
      const size=Math.min(w,h)/Number(zoom.value);
      x=Math.max(size/2,Math.min(x,w-size/2));y=Math.max(size/2,Math.min(y,h-size/2));
      ctx.fillStyle='#e6dbff';ctx.fillRect(0,0,256,256);
      ctx.imageSmoothingQuality='high';ctx.drawImage(source,x-size/2,y-size/2,size,size,0,0,256,256);
    }
    const scale=()=>Math.min(source.naturalWidth,source.naturalHeight)/Number(zoom.value)/canvas.clientWidth;
    zoom.oninput=draw;
    canvas.onpointerdown=e=>{
      if(drag||!source)return;
      canvas.setPointerCapture(e.pointerId);drag={id:e.pointerId,x:e.clientX,y:e.clientY};
    };
    canvas.onpointermove=e=>{
      if(!source||drag?.id!==e.pointerId)return;
      const n=scale();x-=(e.clientX-drag.x)*n;y-=(e.clientY-drag.y)*n;
      drag.x=e.clientX;drag.y=e.clientY;draw();
    };
    canvas.onlostpointercapture=()=>{drag=null};
    canvas.onkeydown=e=>{
      const dir={ArrowLeft:[1,0],ArrowRight:[-1,0],ArrowUp:[0,1],ArrowDown:[0,-1]}[e.key];
      if(!dir||!source)return;e.preventDefault();const n=scale()*(e.shiftKey?10:2);
      x+=dir[0]*n;y+=dir[1]*n;draw();
    };
    file.onchange=async()=>{
      const f=file.files?.[0];file.value='';if(!f)return;
      const token=++ticket;loading=false;
      if(!/^image\/(jpeg|png|webp)$/.test(f.type)||f.size>12*1024*1024){
        status.textContent='Choose a JPG, PNG or WebP up to 12 MB.';return;
      }
      loading=true;status.textContent='Preparing preview…';
      let url;
      try{
        url=URL.createObjectURL(f);
        const img=new Image();img.src=url;await img.decode();
        if(token!==ticket||!canvas.isConnected)return;
        if(!img.naturalWidth||!img.naturalHeight||img.naturalWidth*img.naturalHeight>52000000)throw Error();
        source=img;x=img.naturalWidth/2;y=img.naturalHeight/2;zoom.value='1';drag=null;
        draw();state();status.textContent='';canvas.focus({preventScroll:true});
      }catch{
        if(token===ticket)status.textContent='Couldn’t open that picture. Try a smaller JPG or PNG.';
      }finally{if(url)URL.revokeObjectURL(url);if(token===ticket)loading=false}
    };
    return updated=>{
      if(loading)throw Error('Please wait for the photo preview.');
      updated.avatar38=icon;
      if(source){
        let photo=canvas.toDataURL('image/webp',.86);
        for(const q of [.82,.68,.5,.32]){
          if(validPhoto45(photo))break;
          photo=canvas.toDataURL('image/jpeg',q);
        }
        if(!validPhoto45(photo))throw Error('Try a different image.');
        updated.photo45=photo;
      }else if(active)updated.photo45=active;
      else delete updated.photo45;
    };
  }
  function avatar(p){
    if(validPhoto45(p.photo45))return `<img class="photo45" alt="" src="${p.photo45}">`;
    const i=p.avatar38;
    if(i===-1)return companion(ETERNAL);
    if(hero42(i))return `<i class="v38-actor hero${i-100}"></i>`;
    const id=fromPicture42(i);
    return companion(p.owned.includes(id)?id:p.wear);
  }

  // Local wall time follows the device, even after travel, sleep or a DST change.
  function light42(now){
    const h=now.getHours();
    return {
      sky:h<5||h>=20?'night':h<10?'morning':h<17?'day':'sunset',
      hello:h<5?'Hello':h<12?'Good morning':h<17?'Good afternoon':'Good evening'
    };
  }
  const goalCount42=(p,date)=>p.date===date?Math.min(5,p.clear?.length||0):0;
  const goalLine42=done=>done===5?'Daily goal complete! Ready for another challenge?':(5-done)+(done===4?' more correct answer':' more correct answers')+' to reach your daily goal.';
  function followClock42(){
    if(document.hidden)return;
    const scene=document.querySelector('#app .panorama38[data-sky42]');
    if(!scene?.dataset?.sky42)return;
    const now=new Date(),{sky,hello}=light42(now);
    const greeting=scene.querySelector('[data-hello42]');
    if(greeting&&greeting.textContent!==hello)greeting.textContent=hello;
    if(scene.dataset.sky42!==sky){
      const old=scene.dataset.sky42;
      scene.dataset.sky42=sky;
      // Leave the previous picture in place until the new one can be painted.
      if(document.documentElement.dataset.motion!=='off'&&!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches){
        const film=document.createElement('div');
        film.className='fade42';film.dataset.sky42=old;
        film.setAttribute('aria-hidden','true');
        scene.prepend(film);
        const next=new Image();
        const fade=()=>{
          if(film.isConnected)film.classList.add('clear42');
          setTimeout(()=>film.remove(),1500);
        };
        next.onload=next.onerror=fade;
        next.src=sky==='sunset'?'./home-v38.webp':'./sky-'+sky+'-v42.webp';
        setTimeout(()=>film.remove(),5000);
      }
    }
    // Refresh goal text at local midnight without resetting forms, dialogs or focus.
    const date=now.toDateString();
    if(scene.dataset.date42!==date){
      scene.dataset.date42=date;
      const count=goalCount42(player(),date);
      const line=scene.querySelector('[data-goal42]');
      if(line)line.textContent=goalLine42(count);
      const stat=document.querySelector('#app .dash38 .stat38.s38-5');
      if(stat){
        stat.querySelector('b').textContent=count+' / 5';
        stat.querySelector('small').textContent=count===5?'50 coins earned':'Bonus of 50 coins';
        stat.querySelector('i').style.width=count*20+'%';
      }
    }
  }
  // A single listener set serves every visit to the dashboard.
  setInterval(followClock42,15000);
  document.addEventListener('visibilitychange',followClock42);
  window.addEventListener('pageshow',followClock42);
  window.addEventListener('focus',followClock42);
  const action=(code,text,cls='')=>`<button type="button" class="btn38 ${cls}" data-h38="${code}">${text}</button>`;
  const coin=`<svg viewBox="0 0 24 24" height="22" width="22" aria-hidden="true"><circle cx="12" cy="12" r="10.5" fill="#ffba32" stroke="#bb6a06" stroke-width="1.5"/><circle cx="12" cy="12" r="7.9" fill="#ffdb59" stroke="#fff09a" stroke-width="1.6"/><path d="m12 5 1.9 4.6L19 11l-5.1 2-1.9 5-2-5-5-2 5-1.4Z" fill="#bd6906"/></svg>`;
  function render(){
    document.title='Étude · Dashboard';
    const p=player(),logged=portable.active,me=p.nickname||'',growth=level43(p),lv=growth.level;
    const now=new Date(),date=now.toDateString(),{sky,hello}=light42(now),done=goalCount42(p,date);
    const topic=studyGuide.totals();
    header.innerHTML=`${window.sidebar39?.lead('home')||''}
      <div class="tools38"><span class="streak38" title="Daily study streak">${icon('flame',21,true)} ${review.streak()}<span> ${review.streak()===1?'day':'days'}</span></span>
      <button class="purse38" type="button" data-h38="shop" title="Open shop">${coin}<span id="cash38">${n(p.coins)}</span></button>
      <button class="me38" type="button" data-h38="profile" aria-haspopup="dialog" aria-label="Profile"><span aria-hidden="true">${avatar(p)}</span>Profile</button>
      <button type="button" data-do="settings" class="pref38" aria-label="Settings" title="Settings">${icon('settings',21)}</button></div>`;
    const landing=`<section class="panorama38" data-sky42="${sky}" data-date42="${date}"><div class="air43" aria-hidden="true"></div><button type="button" data-act43="weather" class="weather43">Local weather</button><div class="hello38">
       <span class="eyebrow38">${icon('stars',16,true)} ${logged?'Level '+lv+' &nbsp; · &nbsp; '+n(p.xp)+' XP':'Study & play'}</span>
       <h1 class="${me?'named42':''}${me.length>10?' long38':''}">${me?'<span data-hello42>'+hello+'</span>, '+esc(me)+'!':'Welcome to Étude'}</h1>
       <p${logged?' data-goal42':''}>${logged?goalLine42(done):'Keep your progress, coins and characters across devices.'}</p>
       <div class="calls38">${logged?button('section:studies',icon('globe',19)+'General Studies','btn38 primary38')+action('profile','My profile','glass38'):action('create','Create account','primary38')+action('login','Log in','glass38')}</div>
       ${logged?'<button class="sync38" type="button" data-h38="profile" data-cloud38>'+esc(portable.message())+'</button>':''}
       </div></section>`;
    const ms=[
      ['stars','Level '+lv,n(p.xp)+' XP',n(growth.need)+' XP to level '+(lv+1),growth.pct],
      ['quiz','Game accuracy',p.total?Math.round(100*p.correct/p.total)+'%':'—',n(p.correct)+' of '+n(p.total)+' correct'],
      ['game','Games finished',n(p.matches),n(p.vale38?.wins)+(p.vale38?.wins===1?' Vale victory':' Vale victories')],
      ['flame','Best streak',n(p.best),'Correct in a row'],
      ['stars','Quest crowns',n(p.crowns),n(p.vaults)+' vaults cleared'],
      ['check','Daily goal',done+' / 5',done===5?'50 coins earned':'Bonus of 50 coins',done*20]
    ];
    const entries=p.history.slice(0,5).map(h=>`<li><div><b>${esc(h.name)}</b> <small>${esc(h.title||'')}</small></div>
      <span>${h.vale38?esc(h.vale38):(h.rank?'Rank '+n(h.rank)+' · ':'')+n(h.right)+'/'+n(h.total)+' correct'}</span>
      <strong>${coin}+${n(h.coins)}</strong><small>${new Date(h.at).toLocaleDateString('en-CA',{month:'short',day:'numeric'})}</small></li>`).join('');
    app.innerHTML=`<div class="dash38">${landing}
      ${window.studio43?.panels(p)||""}
      <div class="row38"><h2>Your progress</h2>${action('collection',icon('spark',16)+'Collection · '+p.owned.length+'/'+crew.length,'text38')}</div>
      <section class="stats38" aria-label="Game statistics">${ms.map(([ic,label,v,note,bar],i)=>`<div class="stat38 s38-${i}"><span>${icon(ic,17)}${label}</span><b>${v}</b><small>${note}</small>${bar==null?'':`<div class="track38"><i style="width:${bar}%"></i></div>`}</div>`).join('')}</section>
      <button class="record41" type="button" data-h38="board">
        <span class="crest41" aria-hidden="true">${icon('stars',24,true)}</span><span><small>Crown of Dawn · Personal best</small>
        <strong>${n(p.bestBattle40)} ${p.bestBattle40===1?'battle':'battles'} cleared</strong></span>
        <span class="link41">Leaderboard ${icon('next',18)}</span>
      </button>
      ${window.plan39?.html()||''}
      <div class="lower38"><section class="progress38"><div class="row38"><h3>Study insights</h3>${button('profile33','All topics','text38')}</div>
       <p>${topic.total?n(topic.right)+' of '+n(topic.total)+' right across '+n(topic.rows.length)+' topics':'Answer a few questions to find your strongest and weakest topics.'}</p>
       ${topic.total?[[topic.strong,'Strong topic'],[topic.weak,'Needs practice']].map(([row,l])=>`<div class="insight38"><small>${l}</small><b>${row?esc(row.label)+' · '+row.pc+'%':'—'}</b></div>`).join(''):''}
       ${topic.weak?button('drill33:'+studyGuide.encoded(topic.weak),'Quick practice','btn38 solid38'):button('section:studies','Browse topics','btn38')}</section>
       <section class="recent38"><div class="row38"><h3>Recent games</h3>${action('sets','My sets','text38')}</div>
       ${entries?'<ul>'+entries+'</ul>':'<p>Your last five games and coin rewards will appear here.</p>'+button('section:games','Play games','btn38')}</section></div></div>`;
    window.plan39?.paint();window.studio43?.refreshWeather();
  }
  function refresh(){
    const cash=document.getElementById('cash38');
    if(cash)cash.textContent=n(player().coins);
    for(const node of document.querySelectorAll('[data-cloud38]'))node.textContent=portable.message();
    if(dialog?.open&&screen==='profile'){
      const state=portable.info();
      for(const act of ['cloud','device']){
        const el=dialog.querySelector('[data-h38="'+act+'"]');
        if(el)el.hidden=!state.conflict&&!(act==='cloud'&&state.pending);
      }
      const el=dialog.querySelector('[data-cloud-warning]');
      if(el)el.textContent=state.error||(state.conflict?'Both devices have changes. Choose the copy to keep.':state.pending?'A newer save is available on another device.':'');
    }
  }
  window.addEventListener('storage',event=>{if(event.key===portable.prefix+key)refresh()});
  let dialog,screen='',busy=false;
  const field=(title,name,type='text',autocomplete='off',attrs='')=>`<label>${title}<input name="${name}" type="${type}" autocomplete="${autocomplete}" ${attrs} required></label>`;
  const line=(...args)=>'<div class="line38">'+args.join('')+'</div>';
  const submit=(name,cls='solid38')=>`<button class="btn38 ${cls}" type="submit">${name}</button>`;
  const close=()=>{if(dialog&&!busy){dialog.close();dialog.replaceChildren();editor45=null;screen=''}};
  function open(next='profile',status=''){
    if(!dialog){
      dialog=document.createElement('dialog');dialog.id='profile38';document.body.append(dialog);
      dialog.setAttribute('aria-labelledby','title38');
      dialog.addEventListener('cancel',e=>{e.preventDefault();close()});
      dialog.addEventListener('submit',e=>{e.preventDefault();run(screen,new FormData(e.target))});
      dialog.addEventListener('keydown',e=>e.stopPropagation());
      dialog.addEventListener('click',e=>{if(e.target===dialog&&e.clientX<dialog.getBoundingClientRect().left)close()});
      window.addEventListener('popstate',close);
    }
    const p=player(),name=p.nickname||'',signed=portable.active,handle=portable.handle;
    const heading={profile:'Profile',edit:'Edit profile',login:'Log in',create:'Create account',key:'Use a save key',recovery:'Your recovery key',password:handle?'Change password':'Set a password',erase:'Are you sure?',logout:'Log out?'};
    const user=field('Username','user','text','username','maxlength="24" autocapitalize="none" spellcheck="false" placeholder="3–24 letters, numbers or _"');
    const nick=field('Display name','name','text','nickname','maxlength="18" placeholder="Your nickname" value="'+esc(name)+'"');
    const pass=field('Password','pass','password','current-password','maxlength="256"');
    const secret=field('Private save key','secret','password','off','spellcheck="false" maxlength="70" placeholder="ET-…"');
    const fresh=field('New password','fresh','password','new-password','minlength="15" maxlength="256"')+'<small>Use at least 15 characters. Try a phrase with several unrelated words.</small>'+field('Confirm password','repeat','password','new-password','maxlength="256"');
    const cancel=action('profile','Cancel');
    screen=next;editor45=null;
    let body='';
    if(next==='profile'){
      body=`<div class="card38"><button type="button" class="change45" data-h38="edit" aria-label="Change profile picture" title="Change profile picture"><span>${avatar(p)}</span><i aria-hidden="true"><svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"><path d="m4 15 12-12 5 5-12 12-6 1zM14 5l5 5"/></svg></i></button><div><b>${esc(name||'Guest')}</b><small>${signed?(handle?'@'+esc(handle):'Save key account'):'Local profile'} · Level ${1+Math.floor(p.xp/100)}</small><small data-cloud38>${esc(portable.message())}</small></div>${action('edit','Edit profile')}</div>`+
        (signed?
        `<p data-cloud-warning role="status"></p>${line(action('cloud','Use cloud save'),action('device','Keep this device'))}
        ${line(action('sync','Sync now'),action('password',heading.password),action('recovery','Recovery key'))}
        ${line(action('progress','Study profile'),action('collection','Collection'))}
        <hr>${line(action('logout','Log out'),action('erase','Delete account','red38'))}`:
        `<p>Guest progress stays in this browser. Create an account to take it with you.</p>
        ${line(action('create','Create account','solid38'),action('login','Log in'))}
        ${line(action('progress','Study profile'),action('collection','Collection'))}`);
    }else if(next==='edit'){
      const icons=[-1,100,101,102,103,...p.owned.filter(x=>x!==ETERNAL&&crew[x]).map(picture42)];
      const selected=icons.includes(p.avatar38)?p.avatar38:picture42(p.wear);
      body=(!signed&&!name?nick.replace(' required',''):nick)+editPicture45(p,icons,selected)+line(submit('Save changes'),cancel);
    }else if(next==='create'){
      body='<p>Your games, coins, sets and study progress will carry over. Notes, files and tasks stay on this device.</p>'+user+'<small>Your unique username appears on sets and scores you choose to share. Display names may be shared by several players.</small>'+nick+fresh+line(submit('Create account'),action('login','Log in'));
    }else if(next==='login'){
      body=user+pass+line(submit('Log in'),action('create','Create account'))+action('key','Use a private save key','text38')+'<small>Guest progress is kept separate on this device.</small>';
    }else if(next==='key'){
      body='<p>Use a recovery key or the private save key from an earlier version of Étude.</p>'+secret+line(submit('Log in with key'),action('login','Back'));
    }else if(next==='password'){
      body=(handle?'<p>Change the password for @'+esc(handle)+'.</p>'+pass:user+secret)+fresh+line(submit(heading.password),cancel);
    }else if(next==='recovery'){
      body='<p>Keep this key private. Whoever has it can open your account. Store it in a safe place.</p><input id="recovery38" readonly aria-label="Recovery key" value="'+esc(portable.key)+'">'+line(action('copy','Copy key','solid38'),action('profile','Done'));
    }else if(next==='logout'){
      body='<p>Your guest profile will return. To log back in, use '+(handle?'your username and password.':'your private save key.')+'</p>'+line(cancel,submit('Log out'))+action('recovery','View recovery key','text38');
    }else if(next==='erase'){
      body='<p>Delete <b>'+esc(name)+'</b> permanently? This removes your cloud progress, characters, coins, sets and public listings and signs you out here. Copies saved by other players stay with them. You cannot undo it. Your separate guest save stays on this device.</p>'+(handle?pass:secret)+line(cancel,submit('Yes, delete my account','danger38'));
    }
    dialog.innerHTML=`<form><div class="cap38"><h2 id="title38">${heading[next]}</h2><button class="x38" type="button" data-h38="close" aria-label="Close">×</button></div>${body}<p id="response38" role="status" aria-live="polite">${esc(status)}</p></form>`;
    if(next==='edit'){
      const icons=[...dialog.querySelectorAll('[name=avatar]')].map(el=>Number(el.value));
      editor45=mountPicture45(dialog,p,icons.includes(p.avatar38)?p.avatar38:picture42(p.wear));
    }
    if(!dialog.open)dialog.showModal();
    const focus=dialog.querySelector(next==='edit'?'#upload45':next==='erase'||next==='logout'?'[data-h38="profile"]':'input:not([readonly]),.card38 button');
    (focus||dialog.querySelector('.x38')).focus({preventScroll:true});dialog.scrollTop=0;
    refresh();
  }
  function note(message){
    const out=dialog.querySelector('#response38');
    if(out){out.textContent=message;out.scrollIntoView({block:'nearest'})}
  }
  async function run(cmd,data){
    if(busy)return;
    const v=Object.fromEntries(data||[]);
    busy=true;
    const form=dialog.querySelector('form');form.setAttribute('aria-busy','true');
    for(const b of form.querySelectorAll('button'))b.disabled=true;
    try{
      if(v.fresh!==v.repeat)throw Error('The passwords don’t match.');
      if(cmd==='copy'){
        dialog.querySelector('#recovery38').select();
        try{await navigator.clipboard.writeText(portable.key);note('Key copied. Store it somewhere private.')}catch{note('Copy the selected key manually.')}return;
      }
      if(cmd==='edit'){
        const nickname=v.name.trim();
        if((nickname||portable.active||player().nickname)&&!/^[\p{L}\p{N}][\p{L}\p{M}\p{N} ._'’-]{0,17}$/u.test(nickname))throw Error('Start your name with a letter or number. Use up to 18 characters.');
        const updated={...player(),nickname};
        editor45(updated);
        portable.write(key,updated);
        if(section==='home')render();else {
          arcade.syncCorner(updated);
          const badge=document.querySelector('.profile39 .badge45');if(badge)badge.innerHTML=avatar(updated);
        }
        return open('profile','Profile updated.');
      }
      note('Connecting…');
      if(cmd==='create')return await portable.register(v.user,v.fresh,v.name);
      if(cmd==='login')return await portable.signin(v.user,v.pass);
      if(cmd==='key')return await portable.connect(v.secret,'',true);
      if(cmd==='password'){await portable.setPassword(v.user,v.pass||v.secret,v.fresh);return open('profile','Password saved.')}
      if(cmd==='erase'){await portable.remove(v.pass||v.secret);return}
      if(cmd==='logout'){
        await portable.sync();
        if(!portable.logout())throw Error('Your latest changes haven’t synced yet. Cancel and check your sync status.');
        return;
      }
      if(cmd==='cloud'||cmd==='device'){
        const ok=confirm(cmd==='cloud'?'Replace this device’s account progress with the cloud copy?':'Replace the cloud save with this device’s progress?');
        if(!ok)return note('');
        await portable.sync(cmd);
      }else if(cmd==='sync')await portable.sync();
      refresh();note(portable.info().error||portable.message());
    }catch(e){note(e.message||'Please try again.')}
    finally{busy=false;form.removeAttribute('aria-busy');for(const b of form.querySelectorAll('button'))b.disabled=false}
  }
  document.addEventListener('click',e=>{
    const cmd=e.target.closest('[data-h38]')?.dataset.h38;
    if(!cmd||busy)return;
    if(cmd==='close')return close();
    if(cmd==='vale')return vale38.open(arcade.deck43());
    if(cmd==='board')return companions41.board();
    if(['sets','shop','collection'].includes(cmd)){
      close();return handle('section:'+cmd);
    }
    if(['progress'].includes(cmd)){
      close();
      if(!arcade.active){arcade.launch(cmd==='progress'?'profile':cmd);return navigate('section:games')}
      return arcade.act('panel-'+(cmd==='progress'?'profile':cmd));
    }
    if(['sync','cloud','device','copy'].includes(cmd))return run(cmd);
    open(cmd);
  });
  return {render,open,refresh,badge45};
})();
