// React adapter for the original pack reader. No PDF contents are sent or placed
// in a link. The child receives just the cards and the pack's learned flags.
window.etudeRoomCards=function roomCards(React,jsx,props,Original){
  const ref=React.useRef(null);
  const [legacy,useLegacy]=React.useState(false);
  const active=React.useRef(props);
  active.current=props;
  const connect=()=>{
    const parent=ref.current;
    if(!parent||!active.current.ready)return;
    try{
      const child=parent.contentWindow;
      if(child.document.readyState!=='complete'||child.location.href==='about:blank')return;
      if(!child.connectEtudePack){useLegacy(true);return;}
      const {pack,progress}=active.current;
      child.connectEtudePack({id:pack.id,title:pack.title,cards:pack.flashcards,learned:progress.known},{
        mark:(id,known)=>active.current.mark(id,known),
        focus:on=>{
          document.body.classList.toggle('focused-room',on);
          if(on)parent.focus();
        },
        resize:height=>{parent.style.height=Math.max(350,Math.ceil(height)+6)+'px';},
        classic:()=>useLegacy(true)
      });
    }catch{useLegacy(true);}
  };
  React.useEffect(()=>{
    connect();
    return ()=>document.body.classList.remove('focused-room');
  },[props.pack.id,props.ready,legacy]);
  if(legacy||!props.pack.flashcards.length)return jsx.jsxs('div',{children:[
    legacy?jsx.jsx('button',{className:'pack-switch',onClick:()=>useLegacy(false),children:'Open spaced review'}):null,
    jsx.jsx(Original,props)]});
  if(!props.ready)return jsx.jsx(Original,props);
  const locationProps=location.protocol==='file:'?{srcDoc:window.etudeLocalFrame}:{src:'./index.html?app=pack'};
  return jsx.jsx('iframe',{...locationProps,ref,onLoad:connect,className:'etude-pack-frame',title:'Spaced review for '+props.pack.title});
};
