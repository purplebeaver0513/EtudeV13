// A restored pack never leaves this browser. It is absent by default, even
// if this profile has been used on another device. No cloud save keys here.
window.privatePack46=(()=>{
  'use strict';
  let pictures=Object.create(null);
  const dir=new URL('./',document.baseURI).pathname;
  const auth='etude-player-v29:'+dir;
  function profile(){
    try{const a=JSON.parse(localStorage.getItem(auth));if(/^[a-f0-9]{20}$/.test(a?.slot))return a.slot}catch{}
    return 'guest';
  }
  const slot=profile();
  const key='pack:'+slot;
  const scope=()=>{if(profile()!==slot)throw Error('The active profile changed. Reload Study room.')};
  addEventListener('storage',e=>{if((!e.key||e.key===auth)&&profile()!==slot)location.reload()});
  addEventListener('pageshow',e=>{if(e.persisted&&profile()!==slot)location.reload()});
  function record(op,blob){
    scope();
    return new Promise((ok,fail)=>{
      if(!window.indexedDB){fail(Error('This browser cannot store a private pack.'));return}
      const q=indexedDB.open('etude-local-packs46:'+dir,1);
      q.onupgradeneeded=()=>q.result.createObjectStore('local');
      q.onerror=()=>fail(Error('Enable browser storage to use a restored pack.'));
      q.onsuccess=()=>{
        const db=q.result,t=db.transaction('local',op==='get'?'readonly':'readwrite'),store=t.objectStore('local');
        const r=op==='put'?store.put(blob,key):store[op](key);
        t.oncomplete=()=>{db.close();ok(r.result)};
        t.onabort=()=>{db.close();fail(Error('Could not save this pack. Check free space in this browser.'))};
      };
    });
  }
  // Only accept the exact, private archive. No script, external URL or
  // arbitrary file can be introduced by changing a pack's file extension.
  async function decode(blob){
    if(!blob)return null;
    const invalid=()=>{throw Error('Choose your original .etude backup. This file does not match it.')};
    if(blob.size!==20199127)invalid();
    if(!window.DecompressionStream||!crypto.subtle)throw Error('Open Étude over HTTPS in a current browser to restore your pack.');
    const hash=await crypto.subtle.digest('SHA-256',await blob.arrayBuffer());
    if(Array.from(new Uint8Array(hash),c=>c.toString(16).padStart(2,'0')).join('')!=='7739ca4f47995ef6f57a78411075d10d4850e820c80b2980032850027a03372d')invalid();
    const bytes=new Uint8Array(await new Response(blob.stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer());
    let pos=bytes.indexOf(10)+1;
    const {pack,files}=JSON.parse(new TextDecoder().decode(bytes.slice(0,pos-1)));
    const urls={};
    for(const [name,length] of files){
      const type=name.endsWith('.pdf')?'application/pdf':name.endsWith('.wav')?'audio/wav':'image/png';
      urls[name]=URL.createObjectURL(new Blob([bytes.subarray(pos,pos+length)],{type}));
      pos+=length;
    }
    scope();
    pictures=Object.fromEntries(Object.entries(urls).filter(([p])=>p.endsWith('.png')).map(([p,url])=>[p.split('/').at(-1),url]));
    const restore=(_,x)=>typeof x==='string'&&x.startsWith('/science/')?urls[x]:x;
    const current=JSON.parse(JSON.stringify(pack),restore);
    current.preview=urls['/science/study-preview.png'];
    current.narration=Object.fromEntries(current.sections.map(s=>[s.id,urls['/science/audio/'+s.id+'.wav']]));
    return current;
  }
  const read=async()=>decode(await record('get'));
  function select(report){
    const el=document.createElement('input');el.type='file';el.accept='.etude';
    el.hidden=true;
    document.body?.append(el);
    el.oncancel=()=>el.remove?.();
    el.onchange=async()=>{
      el.remove?.();
      const f=el.files?.[0];if(!f)return;
      try{
        report('Checking the backup on this device…');
        await decode(f);
        await record('put',new Blob([await f.arrayBuffer()],{type:'application/octet-stream'}));
        location.reload();
      }catch(e){report(e.message)}
    };
    el.click();
  }
  async function remove(report){
    if(!confirm('Remove the restored pack from this browser? You can restore it again with your private file. Your progress and other PDFs will stay here.'))return;
    try{await record('delete');location.reload()}catch(e){report(e.message)}
  }
  return {read,select,remove,image:name=>{scope();return Object.hasOwn(pictures,name)?pictures[name]:null}};
})();

