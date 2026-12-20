// One header across the directory, learning tools, study packs and planner.
window.etudeNavigation = (()=>{
  const paths={
    "ib": "M5 3h3v18H5zM10 3h3v18h-3zM15 5l3-1 4 16-3 1zM5 8h8M5 17h8",
    "cap": "M2 9 12 4 22 9 12 14 2 9ZM6 11v6q6 5 12 0v-6M22 9v7",
    "book": "M12 6Q7 2 2 5v15q5-3 10 0 5-3 10 0V5q-5-3-10 1v14",
    "globe": "M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0ZM2 12h20M12 2C5 8 5 16 12 22 19 16 19 8 12 2Z",
    "spark": "M10 3C9 10 8 11 2 12c6 1 7 2 8 9 1-7 2-8 8-9-6-1-7-2-8-9ZM19 2v6m-3-3h6m-2 11v5m-2.5-2.5h5",
    "games": "M7 5h10c4 0 5 7 5 12q0 5-5-1H7q-5 6-5 1C2 12 3 5 7 5ZM8 9v5m-2.5-2.5h5M16 12h.1m2-2h.1",
    "settings": "M3 6h9m5 0h4M3 18h3m5 0h10M3 12h4m5 0h9M17 6a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0ZM12 12a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0ZM11 18a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0Z",
    "calendar": "M3 5h18v16H3zM7 3v4m10-4v4M3 10h18m-14 4h1m3 0h1m3 0h1m-9 3h1m3 0h1"
};
  const icon=(name,size=18)=>'<svg aria-hidden="true" width="'+size+'" height="'+size+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><path d="'+paths[name]+'"/></svg>';
  const links=[
    ['studies','General Studies','globe','./index.html?app=studies'],
    ['university','University Prep','cap','./index.html?app=university'],
    ['ib','IB Prep','ib','./index.html?app=ib'],
    ['learn','Learn anything','spark','./index.html?app=learn'],
    ['games','Games','games','./index.html?app=games'],
    ['study','Study room','book','./room.html?app=study'],
    ['planner','To-do list','calendar','./room.html?app=planner'],
    ['settings','Settings','settings']
  ];
  return function(selected){
    const inRoom=selected==='study'||selected==='planner';
    const elements=links.map(([id,label,ic,url],i)=>{
      const attributes=' data-destination="'+id+'"'+(id===selected?' aria-current="page"':'');
      const contents=icon(ic)+label;
      if(id==='settings'||(!inRoom&&i<5)){
        const action=id==='settings'?'settings':'section:'+id;
        return '<button type="button" data-do="'+action+'"'+(id==='settings'?' aria-haspopup="dialog"':'')+attributes+'>'+contents+'</button>';
      }
      return '<a href="'+url+'"'+attributes+'>'+contents+'</a>';
    });
    return '<a href="./index.html" class="etude-home" aria-label="Étude home"><span>'+icon('book',23)+'</span>étude<b>.</b></a>'+
      '<nav aria-label="Study sections">'+elements.slice(0,5).join('')+'</nav>'+
      '<div class="etude-rooms">'+elements.slice(5).join('')+'</div>';
  };
})();
;
// Loaded before first paint on all three workspaces. No study data is stored here.
window.StudyPrefs = (() => {
  const key='etude-user-preferences-v1';
  const system=matchMedia('(prefers-color-scheme: dark)');
  const reduce=matchMedia('(prefers-reduced-motion: reduce)');
  const defaults={theme:'light',helper:true,bounce:true,flick:true,pace:2,roll:2,tricks:true,motion:true,confetti:true,sound:false,volume:35,streaks:true,round:10};
  let prefs,dialog,audio,activeSounds=[],effects=[],previewTimer;
  const clean=raw=>{
    const p={...defaults};
    for(const name of Object.keys(defaults))if(typeof raw?.[name]===typeof defaults[name])p[name]=raw[name];
    if(!['light','dark','system'].includes(p.theme))p.theme='light';
    if(![1,2,3].includes(p.pace))p.pace=2;
    if(![0,1,2,3].includes(p.roll))p.roll=2;
    p.volume=Math.max(0,Math.min(100,p.volume));
    if(![5,10,15,20,30,40,50,75,100].includes(p.round))p.round=10;
    return p;
  };
  function apply(){
    const dark=prefs.theme==='dark'||(prefs.theme==='system'&&system.matches);
    const root=document.documentElement;
    root.dataset.helper=prefs.helper?'on':'off';
    root.dataset.bounce=prefs.bounce&&!reduce.matches?'on':'off';
    root.dataset.pace=String(prefs.pace);
    root.dataset.flick=prefs.flick?'on':'off';
    root.dataset.roll=String(prefs.roll);
    root.dataset.tricks=prefs.tricks?'on':'off';
    root.dataset.theme=dark?'dark':'light';
    root.dataset.motion=prefs.motion&&!reduce.matches?'on':'off';
    root.classList.toggle('no-streaks',!prefs.streaks);
    root.style.colorScheme=dark?'dark':'light';
  }
  function load(){
    try{prefs=clean(JSON.parse(localStorage.getItem(key)));}catch{prefs={...defaults};}
    apply();
  }
  load();
  system.addEventListener('change',apply);
  reduce.addEventListener('change',apply);
  window.addEventListener('storage',e=>{if(e.key===key){load();if(dialog?.open)draw();}});
  function save(){
    apply();
    try{localStorage.setItem(key,JSON.stringify(prefs));}
    catch{if(dialog)dialog.querySelector('.pref-save').textContent='Browser storage is unavailable. Settings apply for this visit.';}
  }
  function silent(){
    for(const voice of activeSounds){try{voice.stop();}catch{}}
    activeSounds=[];
  }
  function chime(type){
    silent();
    if(!prefs.sound||!prefs.volume)return;
    try{
      const Audio=window.AudioContext||window.webkitAudioContext;
      if(!Audio)return;
      if(!audio)audio=new Audio();
      if(audio.state==='suspended')audio.resume().catch(()=>{});
      const tune=type==='win'?[523.25,659.25,783.99,1046.5]:type==='right'?[659.25,987.77]:[329.63,261.63];
      tune.forEach((hz,i)=>{
        const t=audio.currentTime+i*.085;
        const osc=audio.createOscillator(),gain=audio.createGain();
        osc.type='sine';osc.frequency.value=hz;
        gain.gain.setValueAtTime(.00001,t);
        gain.gain.exponentialRampToValueAtTime(.0014*prefs.volume,t+.016);
        gain.gain.exponentialRampToValueAtTime(.00001,t+.31);
        osc.connect(gain).connect(audio.destination);osc.start(t);osc.stop(t+.34);
        activeSounds.push(osc);
      });
    }catch{/* A blocked audio context leaves visual feedback available. */}
  }
  function clear(){
    effects.forEach(e=>e.remove());effects=[];
    clearTimeout(previewTimer);
  }
  function play(type,element){
    clear();chime(type);
    const good=type!=='wrong';
    const target=element||document.querySelector('#activity .choice.wrong, #activity .choice.right, #activity .panel');
    if(!target||document.documentElement.dataset.motion==='off')return;
    if(target.animate){
      if(good)target.animate([{transform:'scale(1)'},{transform:'scale(1.02)',offset:.4},{transform:'scale(1)'}],{duration:290,easing:'ease-out'});
      else target.animate([0,-4,4,-2,2,0].map(x=>({transform:'translateX('+x+'px)'})),{duration:260});
    }
    if(!good||!prefs.confetti)return;
    const rect=target.getBoundingClientRect(),host=target.closest('dialog')||document.body;
    const layer=document.createElement('div');
    layer.className='spark-shower';layer.setAttribute('aria-hidden','true');
    layer.style.left=rect.left+rect.width/2+'px';layer.style.top=rect.top+Math.min(rect.height/2,78)+'px';
    host.append(layer);effects.push(layer);
    const count=type==='win'?42:18, palette=['#477dff','#ffae32','#12be89','#ff6589','#ac85ff','#20bade'];
    for(let i=0;i<count;i++){
      const part=document.createElement('i');
      const angle=(i+.5)/count*Math.PI, radius=(type==='win'?165:88)*(.55+Math.random()*.8);
      const x=Math.cos(angle)*radius*1.45,y=-Math.sin(angle)*radius;
      part.style.background=palette[i%palette.length];
      layer.append(part);
      part.animate?.([{opacity:1,transform:'translate(0,0) scale(.45)'},{opacity:1,transform:'translate('+x*.68+'px,'+y+'px) rotate(180deg)',offset:.42},{opacity:0,transform:'translate('+x+'px,'+(y+130)+'px) rotate(440deg)'}],{duration:650+Math.random()*330,easing:'ease-out',fill:'both'});
    }
    previewTimer=setTimeout(clear,1100);
  }
  const paths={light:'M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0Z',dark:'M21 14A9.5 9.5 0 0 1 10 3a9.4 9.4 0 1 0 11 11Z',system:'M3 4h18v13H3ZM8 21h8m-4-4v4',x:'M6 6l12 12M6 18 18 6',sliders:'M3 7h4m4 0h10M3 17h11m4 0h3M11 7a2 2 0 1 1-4 0 2 2 0 1 1 4 0m7 10a2 2 0 1 1-4 0 2 2 0 1 1 4 0'};
  const icon=name=>'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+paths[name]+'"/></svg>';
  function draw(){
    const toggle=(name,label)=>'<label class="pref-row">'+label+'<input type="checkbox" role="switch" data-setting="'+name+'" '+(prefs[name]?'checked':'')+'></label>';
    dialog.innerHTML='<div class="pref-head"><h2 id="pref-title">Settings</h2><button type="button" data-pref="close" aria-label="Close settings">'+icon('x')+'</button></div>'+
      '<div class="pref-theme" role="group" aria-label="Appearance">'+['light','dark','system'].map(theme=>'<button type="button" data-theme-choice="'+theme+'" aria-pressed="'+(theme===prefs.theme)+'">'+icon(theme)+theme[0].toUpperCase()+theme.slice(1)+'</button>').join('')+'</div>'+
      '<h3>Purple Beaver</h3>'+toggle('helper','Show floating study guide')+toggle('bounce','Bounce around the screen')+
      '<label class="pref-row">Bounce speed<select data-setting="pace">'+['Slow','Classic','Fast'].map((name,i)=>'<option value="'+(i+1)+'" '+(prefs.pace===i+1?'selected':'')+'>'+name+'</option>').join('')+'</select></label>'+
      '<label class="pref-row">Wall spin<select data-setting="roll">'+['Off','Gentle','Classic','Wild'].map((name,i)=>'<option value="'+i+'" '+(prefs.roll===i?'selected':'')+'>'+name+'</option>').join('')+'</select></label>'+
      toggle('tricks','Automatic tricks')+toggle('flick','Flick to throw')+
      '<p>Grab the guide and release while moving. Flick faster for speed or grab near the edge for spin. Hold still to drop. With bouncing paused, one throw glides to a stop.</p>'+
      '<p>Glancing hits add more spin. A perfect corner earns 25 coins. Dragging or parking doesn’t count.</p>'+
      '<p>Spin, Read and Nap last 30 seconds. Try them in Play and tap again to stop. Your guide parks during rounds.</p>'+
      '<h3>Answer effects</h3>'+toggle('motion','Animate correct answers and misses')+
      toggle('confetti','Confetti for correct answers')+toggle('streaks','Show study and answer streaks')+
      (reduce.matches?'<p>Your device’s reduced motion setting pauses animations and confetti.</p>':'')+
      toggle('sound','Play sound effects')+
      '<label class="pref-row pref-volume">Volume <input data-setting="volume" type="range" min="0" max="100" value="'+prefs.volume+'"><output>'+prefs.volume+'%</output></label>'+
      '<div class="pref-test"><button type="button" data-pref="right">✓ Preview correct</button><button type="button" data-pref="wrong">× Preview miss</button></div>'+
      '<h3>Flashcards and multiple choice</h3><label class="pref-row">Questions per round<select data-setting="round">'+[5,10,15,20,30,40,50,75,100].map(n=>'<option '+(prefs.round===n?'selected':'')+'>'+n+'</option>').join('')+'</select></label>'+
      '<p class="pref-save">Saved on this device. Shorter decks use all available questions.</p>'+
      '<div class="pref-bottom">'+(document.getElementById('app')?'<button type="button" data-pref="tools">'+icon('sliders')+'AI connection</button>':'')+
      '<button type="button" data-pref="close">Done</button></div>';
    sync();
  }
  function sync(){
    dialog.querySelectorAll('[data-theme-choice]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.themeChoice===prefs.theme));
    dialog.querySelector('[data-setting="bounce"]').disabled=!prefs.helper||reduce.matches;
    dialog.querySelector('[data-setting="pace"]').disabled=!prefs.helper||!prefs.bounce||reduce.matches;
    dialog.querySelector('[data-setting="tricks"]').disabled=!prefs.helper||!prefs.bounce||!prefs.motion||reduce.matches;
    dialog.querySelector('[data-setting="flick"]').disabled=!prefs.helper||!prefs.motion||reduce.matches;
    dialog.querySelector('[data-setting="roll"]').disabled=!prefs.helper||(!prefs.flick&&!prefs.bounce)||!prefs.motion||reduce.matches;
    dialog.querySelector('[data-setting="confetti"]').disabled=!prefs.motion||reduce.matches;
    dialog.querySelector('[data-setting="volume"]').disabled=!prefs.sound;
    dialog.querySelector('output').textContent=prefs.volume+'%';
  }
  function open(){
    if(!dialog){
      dialog=document.createElement('dialog');dialog.className='pref-dialog';dialog.setAttribute('aria-labelledby','pref-title');
      document.body.append(dialog);
      dialog.addEventListener('close',clear);
      dialog.addEventListener('click',e=>{
        const b=e.target.closest('button');
        if(!b)return;
        if(b.dataset.themeChoice){prefs.theme=b.dataset.themeChoice;save();sync();return;}
        const name=b.dataset.pref;
        if(name==='close'||name==='tools'){dialog.close();if(name==='tools')window.aiSettings?.();return;}
        play(name,b);
      });
      dialog.addEventListener('input',e=>{
        const field=e.target,name=field.dataset.setting;
        if(!Object.hasOwn(defaults,name))return;
        prefs[name]=field.type==='checkbox'?field.checked:Number(field.value);
        if(!prefs.motion||!prefs.confetti)clear();
        if(!prefs.sound||!prefs.volume)silent();
        save();sync();
      });
    }
    draw();dialog.showModal();dialog.scrollTop=0;
  }
  return {open,play,cornerChime(){chime('win')},get particles(){return prefs.confetti},setBounce(value){prefs.bounce=!!value;save();if(dialog?.open)draw()},get round(){return prefs.round;},get isOpen(){return !!dialog?.open;}};
})();
