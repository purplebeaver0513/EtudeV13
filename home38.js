// Étude dashboard and account controls. All devices share the original player save.
const home38=(()=>{
  const key='arcade26:profile', player=()=>initPlayer(portable.read(key,{}));
  const n=x=>Number(x||0).toLocaleString('en-CA');
  const art=i=>`<span class="tile-art38 tile38-${i}" aria-hidden="true"></span>`;
  const avatar=p=>p.avatar38===-1?companion(ETERNAL):p.avatar38>=100&&p.avatar38<=103?`<i class="v38-actor hero${p.avatar38-100}"></i>`:companion(p.owned.includes(p.avatar38)?p.avatar38:p.wear);
  const action=(code,text,cls='')=>`<button type="button" class="btn38 ${cls}" data-h38="${code}">${text}</button>`;
  const coin=`<svg viewBox="0 0 24 24" height="22" width="22" aria-hidden="true"><circle cx="12" cy="12" r="10.5" fill="#ffba32" stroke="#bb6a06" stroke-width="1.5"/><circle cx="12" cy="12" r="7.9" fill="#ffdb59" stroke="#fff09a" stroke-width="1.6"/><path d="m12 5 1.9 4.6L19 11l-5.1 2-1.9 5-2-5-5-2 5-1.4Z" fill="#bd6906"/></svg>`;
  const destinations=[
    ['studies','General Studies','Browse topics'],
    ['university','University Prep','Explore majors'],
    ['ib','IB Prep','Study by course'],
    ['learn','Learn anything','Create a lesson'],
    ['games','Games','Adventures & quizzes'],
    ['shop','Shop','Open journals'],
    ['study','Study room','Work on your cards'],
    ['planner','To-do list','Plan your day']
  ];
  function destination([id,title,desc],i){
    const content=art(i)+`<span><strong>${title}</strong><small>${desc}</small></span>`;
    return i>5?`<a class="tile38" href="./room.html?app=${id}">${content}</a>`:
      `<button class="tile38" type="button" ${id==='shop'?'data-h38="shop"':'data-do="section:'+id+'"'}>${content}</button>`;
  }
  function render(){
    document.title='Étude · Dashboard';
    const p=player(),logged=portable.active,me=p.nickname||'',lv=1+Math.floor(p.xp/100);
    const done=p.date===new Date().toDateString()?Math.min(5,p.clear?.length||0):0;
    const topic=studyGuide.totals();
    header.innerHTML=`<a href="./index.html" class="etude-home" aria-label="Étude home"><span></span>étude<b>.</b></a>
      <div class="tools38"><span class="streak38" title="Daily study streak">${icon('flame',21,true)} ${review.streak()}<span> ${review.streak()===1?'day':'days'}</span></span>
      <button class="purse38" type="button" data-h38="shop" title="Open shop">${coin}<span id="cash38">${n(p.coins)}</span></button>
      <button class="me38" type="button" data-h38="profile" aria-haspopup="dialog" aria-label="Profile"><span aria-hidden="true">${avatar(p)}</span>Profile</button>
      <button type="button" data-do="settings" class="pref38" aria-label="Settings" title="Settings">${icon('settings',21)}</button></div>`;
    const landing=`<section class="panorama38"><div class="hello38">
       <span class="eyebrow38">${icon('stars',16,true)} ${logged?'Level '+lv+' &nbsp; · &nbsp; '+n(p.xp)+' XP':'Study & play'}</span>
       <h1 class="${me.length>10?'long38':''}">${me?'Hi, '+esc(me)+'!':'Welcome to Étude'}</h1>
       <p>${logged?(done===5?'Daily goal complete! Ready for another challenge?':(5-done)+(done===4?' more correct answer':' more correct answers')+' to reach your daily goal.'):'Keep your progress, coins and characters across devices.'}</p>
       <div class="calls38">${logged?button('section:everything-quiz',icon('play',17,true)+'Everything Quiz','btn38 primary38')+action('profile','My profile','glass38'):action('create','Create account','primary38')+action('login','Log in','glass38')}</div>
       ${logged?'<button class="sync38" type="button" data-h38="profile" data-cloud38>'+esc(portable.message())+'</button>':''}
       </div></section>`;
    const ms=[
      ['stars','Level '+lv,n(p.xp)+' XP',100-p.xp%100+' XP to level '+(lv+1),p.xp%100],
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
      <div class="row38"><h2>Explore</h2>${button('section:everything-quiz',icon('shuffle',18)+'Everything Quiz','all38')}</div>
      <nav class="grid38" aria-label="Explore Étude">${destinations.map(destination).join('')}</nav>
      <div class="row38"><h2>Your progress</h2>${action('collection',icon('spark',16)+'Collection · '+p.owned.length+'/'+crew.length,'text38')}</div>
      <section class="stats38" aria-label="Game statistics">${ms.map(([ic,label,v,note,bar],i)=>`<div class="stat38 s38-${i}"><span>${icon(ic,17)}${label}</span><b>${v}</b><small>${note}</small>${bar==null?'':`<div class="track38"><i style="width:${bar}%"></i></div>`}</div>`).join('')}</section>
      <div class="lower38"><section class="progress38"><div class="row38"><h3>Study insights</h3>${button('profile33','All topics','text38')}</div>
       <p>${topic.total?n(topic.right)+' of '+n(topic.total)+' right across '+n(topic.rows.length)+' topics':'Answer a few questions to find your strongest and weakest topics.'}</p>
       ${topic.total?[[topic.strong,'Strong topic'],[topic.weak,'Needs practice']].map(([row,l])=>`<div class="insight38"><small>${l}</small><b>${row?esc(row.label)+' · '+row.pc+'%':'—'}</b></div>`).join(''):''}
       ${topic.weak?button('drill33:'+studyGuide.encoded(topic.weak),'Quick practice','btn38 solid38'):button('section:studies','Browse topics','btn38')}</section>
       <section class="recent38"><div class="row38"><h3>Recent games</h3>${action('sets','My sets','text38')}</div>
       ${entries?'<ul>'+entries+'</ul>':'<p>Your last five games and coin rewards will appear here.</p>'+button('section:games','Play games','btn38')}</section></div></div>`;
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
  const close=()=>{if(dialog&&!busy){dialog.close();dialog.replaceChildren();screen=''}};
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
    screen=next;
    let body='';
    if(next==='profile'){
      body=`<div class="card38"><span aria-hidden="true">${avatar(p)}</span><div><b>${esc(name||'Guest')}</b><small>${signed?(handle?'@'+esc(handle):'Save key account'):'Local profile'} · Level ${1+Math.floor(p.xp/100)}</small><small data-cloud38>${esc(portable.message())}</small></div>${action('edit','Edit profile')}</div>`+
        (signed?
        `<p data-cloud-warning role="status"></p>${line(action('cloud','Use cloud save'),action('device','Keep this device'))}
        ${line(action('sync','Sync now'),action('password',heading.password),action('recovery','Recovery key'))}
        ${line(action('progress','Study profile'),action('collection','Collection'))}
        <hr>${line(action('logout','Log out'),action('erase','Delete account','red38'))}`:
        `<p>Guest progress stays in this browser. Create an account to take it with you.</p>
        ${line(action('create','Create account','solid38'),action('login','Log in'))}
        ${line(action('progress','Study profile'),action('collection','Collection'))}`);
    }else if(next==='edit'){
      const icons=[-1,100,101,102,103,...p.owned.filter(x=>x!==ETERNAL&&crew[x])];
      const selected=icons.includes(p.avatar38)?p.avatar38:p.wear===ETERNAL?-1:p.wear;
      body=nick+`<fieldset><legend>Profile picture</legend><div class="icons38">${icons.map(i=>`<label title="${esc(i<0?'Purple Beaver':i>=100?['Knight','Ranger','Mage','Healer'][i-100]:crew[i][0])}"><input aria-label="${esc(i<0?'Purple Beaver':i>=100?['Knight','Ranger','Mage','Healer'][i-100]:crew[i][0])}" type="radio" name="avatar" value="${i}" ${i===selected?'checked':''}><span>${avatar({...p,avatar38:i})}</span></label>`).join('')}</div></fieldset>
        <small>This picture is separate from your equipped game companion.</small>`+line(submit('Save changes'),cancel);
    }else if(next==='create'){
      body='<p>Your games, coins, sets and study progress will carry over. Notes, files and tasks stay on this device.</p>'+user+nick+fresh+line(submit('Create account'),action('login','Log in'));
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
      body='<p>Delete <b>'+esc(name)+'</b> permanently? This removes your cloud progress, characters, coins and sets and signs you out here. You cannot undo it. Your separate guest save stays on this device.</p>'+(handle?pass:secret)+line(cancel,submit('Yes, delete my account','danger38'));
    }
    dialog.innerHTML=`<form><div class="cap38"><h2 id="title38">${heading[next]}</h2><button class="x38" type="button" data-h38="close" aria-label="Close">×</button></div>${body}<p id="response38" role="status" aria-live="polite">${esc(status)}</p></form>`;
    if(!dialog.open)dialog.showModal();
    const focus=dialog.querySelector(next==='erase'||next==='logout'?'[data-h38="profile"]':'input:not([readonly]),.card38 button');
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
        if(!/^[\p{L}\p{N}][\p{L}\p{M}\p{N} ._'’-]{0,17}$/u.test(nickname))throw Error('Start your name with a letter or number. Use up to 18 characters.');
        const updated={...player(),nickname,avatar38:Number(v.avatar)};
        portable.write(key,updated);
        if(section==='home')render();else arcade.syncCorner(updated);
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
    if(cmd==='vale')return vale38.open();
    if(cmd==='dash')return comet38.open();
    if(['shop','collection','sets','progress'].includes(cmd)){
      close();
      if(!arcade.active){arcade.launch(cmd==='progress'?'profile':cmd);return navigate('section:games')}
      return arcade.act('panel-'+(cmd==='progress'?'profile':cmd));
    }
    if(['sync','cloud','device','copy'].includes(cmd))return run(cmd);
    open(cmd);
  });
  return {render,open,refresh};
})();
