// The hosted release is a complete ZIP. Use short, verified transfers, then
// expose a normal Save link so no auto-download permission is required.
const archiveName='Etude_General_Studies_v13.zip';
const archiveFolder='./release/';
async function websiteBlob(report){
  const get=async path=>{
    const r=await fetch(path,{cache:'no-cache',signal:AbortSignal.timeout(60000)});
    if(!r.ok||r.headers.get('content-type')?.includes('text/html')&&!path.endsWith('.html'))throw Error('Could not retrieve '+path);
    return r;
  };
  try{
    if(!archiveFolder)throw Error("Use the file manifest");
    const metadata=await (await get(archiveFolder+'index.json')).json();
    if(metadata.name!==archiveName||!Array.isArray(metadata.parts)||metadata.parts.length<1)throw Error('Different release');
    const parts=[];
    let amount=0;
    for(const [index,part] of metadata.parts.entries()){
      if(!/^site-[a-f0-9]+\.bin$/.test(part.path))throw Error('Unexpected file');
      for(let attempt=0;attempt<2;attempt++){
        try{
          const bytes=await (await get(archiveFolder+part.path)).arrayBuffer();
          if(bytes.byteLength!==part.length)throw Error('Incomplete transfer');
          if(globalThis.crypto?.subtle){
            const sum=await crypto.subtle.digest('SHA-256',bytes);
            const hex=Array.from(new Uint8Array(sum),b=>b.toString(16).padStart(2,'0')).join('');
            if(hex!==part.sha256)throw Error('Transfer checksum failed');
          }
          parts.push(bytes);amount+=bytes.byteLength;
          report('Preparing ZIP · '+Math.round(amount*100/metadata.length)+'%',amount/metadata.length);
          break;
        }catch(err){if(attempt)throw err;}
      }
    }
    if(amount!==metadata.length)throw Error('Missing data');
    return new Blob(parts,{type:'application/zip'});
  }catch{
    // A copy published by the user may not include the optional release cache.
    report('Building a fresh ZIP from the website…',0);
    const manifest=await (await get('./study/files.json')).json();
    const entries=[];
    for(let i=0;i<manifest.length;i+=6){
      report('Collecting files · '+i+' / '+manifest.length,i/manifest.length);
      const batch=await Promise.all(manifest.slice(i,i+6).map(async name=>{
        if(name==='.nojekyll')return [name,new Uint8Array()];
        let last;
        for(let tries=0;tries<3;tries++){
          try{return [name,new Uint8Array(await (await get('./'+name)).arrayBuffer())];}
          catch(err){last=err;}
        }
        throw last;
      }));
      entries.push(...batch);
    }
    return makeZip(entries);
  }
}
async function downloadProject(page=false){
  const label=document.getElementById('download-status');
  const trigger=document.querySelector('[data-do="download"]');
  const progress=document.getElementById('release-progress');
  const links=document.getElementById('save-link')||label;
  const report=(message,amount)=>{
    label.textContent=message;
    if(progress){progress.hidden=false;progress.value=amount;}
  };
  trigger.disabled=true;
  report('Preparing your website ZIP…',0);
  try{
    if(location.protocol==='file:')throw Error('This folder already contains the website. Open the online version to download a new copy.');
    const blob=await websiteBlob(report);
    const link=document.createElement('a');
    link.href=URL.createObjectURL(blob);
    link.download=archiveName;
    link.className=page?'btn solid ready':'simple';
    link.textContent='Save ZIP · '+(blob.size/1000000).toFixed(1)+' MB';
    label.textContent='Your ZIP is ready.';
    links.replaceChildren(link);
    trigger.hidden=page;
    if(!page){
      link.click();
      setTimeout(()=>{URL.revokeObjectURL(link.href);link.remove();},600000);
    }
  }catch(error){
    label.textContent=location.protocol==='file:'?error.message:'The download was interrupted. Check your connection and try again.';
    trigger.textContent='Try again';
    trigger.hidden=location.protocol==='file:';
  }finally{
    if(progress)progress.hidden=true;
    trigger.disabled=false;
  }
}
function makeZip(entries){
  const table=Uint32Array.from({length:256},(_,i)=>{
    for(let j=0;j<8;j++)i=i&1?0xedb88320^(i>>>1):i>>>1;
    return i;
  });
  const records=[],directory=[];
  let offset=0,size=0;
  const encoder=new TextEncoder();
  for(const [path,bytes] of entries){
    let crc=0xffffffff;
    for(const byte of bytes)crc=table[(crc^byte)&255]^(crc>>>8);
    const name=encoder.encode(path);
    const header=new DataView(new ArrayBuffer(30));
    header.setUint32(0,0x04034b50,true);
    header.setUint16(4,20,true);
    header.setUint16(6,0x800,true);
    header.setUint16(12,0x21,true);
    header.setUint32(14,~crc,true);
    header.setUint32(18,bytes.length,true);
    header.setUint32(22,bytes.length,true);
    header.setUint16(26,name.length,true);
    records.push(header.buffer,name,bytes);
    const entry=new DataView(new ArrayBuffer(46));
    entry.setUint32(0,0x02014b50,true);
    entry.setUint16(4,20,true);
    new Uint8Array(entry.buffer).set(new Uint8Array(header.buffer,4),6);
    entry.setUint32(42,offset,true);
    directory.push(entry.buffer,name);
    size+=46+name.length;
    offset+=30+name.length+bytes.length;
  }
  const end=new DataView(new ArrayBuffer(22));
  end.setUint32(0,0x06054b50,true);
  end.setUint16(8,entries.length,true);
  end.setUint16(10,entries.length,true);
  end.setUint32(12,size,true);
  end.setUint32(16,offset,true);
  return new Blob([...records,...directory,end.buffer],{type:'application/zip'});
}
