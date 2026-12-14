// Native system voices first, then the audio engine bundled with the study room.
window.studyVoice=(()=>{
  let sound, loading, token=0, wait, deadline;
  function engine(){
    if(loading) return loading;
    loading = new Promise((resolve,reject)=>{
      const script=document.createElement('script');
      script.src='./vendor/mespeak/mespeak.js';
      script.onerror=()=>reject(Error('Could not load the recording voice.'));
      script.onload=()=>{
        const api=window.meSpeak;
        if (!api) return reject(Error('No recording voice found.'));
        api.loadVoice('en/en-us',ok=>ok?resolve(api):reject(Error('No English voice found.')));
      };
      document.head.append(script);
    }).catch(err=>{loading=null;throw err;});
    return loading;
  }
  function stop(){
    token++;
    clearTimeout(wait);
    clearTimeout(deadline);
    window.speechSynthesis?.cancel();
    if(sound){sound.pause(); URL.revokeObjectURL(sound.src); sound=null;}
  }
  function read(words,rate,role,done,fail){
    stop();
    const current=token;
    let started=false;
    function finish(){
      if(current!==token)return;
      clearTimeout(deadline);
      done();
    }
    deadline=setTimeout(()=>{
      if(current===token)fail();
    },Math.max(35000,words.length*220/rate));
    async function fallback(){
      if(current!==token || started) return;
      started=true;
      clearTimeout(wait);
      window.speechSynthesis?.cancel();
      try{
        const voice=await engine();
        if(current!==token) return;
        const buffer=await new Promise((resolve,reject)=>{
          voice.speak(words,{voice:'en/en-us',speed:Math.round(155*rate),pitch:role?42:55,rawdata:true},
            (ok,id,data)=>ok&&data?resolve(data):reject(Error('Audio unavailable')));
        });
        if(current!==token) return;
        sound=new Audio(URL.createObjectURL(new Blob([buffer],{type:'audio/wav'})));
        sound.onended=finish;
        sound.onerror=()=>{if(current===token)fail();};
        await sound.play();
      }catch{if(current===token)fail();}
    }
    const synth=window.speechSynthesis;
    if(!synth || !window.SpeechSynthesisUtterance) return fallback();
    const voices=synth.getVoices().filter(v=>/^en[-_]/.test(v.lang));
    if(!voices.length && location.protocol!=='file:')return fallback();
    const line=new SpeechSynthesisUtterance(words);
    line.lang='en-CA';
    if(voices.length)line.voice=voices[role%voices.length];
    line.rate=rate;line.pitch=role?0.95:1.05;
    line.onstart=()=>{if(current===token)clearTimeout(wait);};
    line.onend=()=>{if(current===token&&!started){clearTimeout(wait);finish();}};
    line.onerror=fallback;
    wait=setTimeout(fallback,2600);
    try{synth.speak(line);}catch{fallback();}
  }
  window.addEventListener('pagehide',stop);
  return {read,stop};
})();
