// Separate the user's own cards from the built-in glossary and leaderboards.
function inPack(){return section==='pack';}
let packConnector=null;
function connectEtudePack(pack,callbacks){
  if(!inPack()||packConnector)return;
  packConnector=callbacks;
  const topicName=pack.title;
  const cards=pack.cards.map((card,i)=>{
    const key='pack-'+pack.id+'-'+card.id;
    const known=pack.learned.includes(card.id);
    stats[key]={...stats[key],known};
    return {id:key,packCard:card.id,packId:pack.id,topic:topicName,prompt:card.front,answer:card.back,
      explanation:'',options:[],origin:'pack',pageNum:card.page||null,packIndex:i};
  });
  studyCatalog.byID.set('pack',{id:'pack',name:pack.title,group:'Study room',topics:[topicName],
    periods:[],collections:{},cards,art:'books'});
  document.body.classList.add('pack-session');
  document.addEventListener('pointerdown',()=>window.focus(),{once:true});
  topic='All topics';inGallery=false;mode='cards';fillDeck();render();
  new ResizeObserver(()=>callbacks.resize(app.getBoundingClientRect().height)).observe(app);
  window.addEventListener('pagehide',()=>callbacks.focus(false));
  window.addEventListener('focus',()=>{if(!modal.open)document.body.focus();});
}
function packFrame(){
  if(!packConnector){app.innerHTML='<p>Opening your cards…</p>';return;}
  const known=deck.filter(q=>record(q).known).length;
  app.innerHTML='<div class="study-frame'+(studio.focused?' is-focused':'')+'">'+
    '<div class="focus-return">'+button('focus',icon('shrink',17)+'Exit focus','text')+'</div>'+
    '<div class="study-bar pack-tools"><strong>'+known+' of '+deck.length+' learned</strong>'+studio.daily()+
    (review.count(deck)?button('cards-due','Due now · '+review.count(deck),'text due-now'):'')+
    '<div class="bar-tail">'+button('focus',icon('focus',17)+'Focus','text')+
    '<details class="study-menu more-menu"><summary aria-label="Study options">'+icon('dots',20)+'</summary><div class="menu-body">'+
    button('pack-weak','Only cards to review','text menu-item')+button('cards-more','All cards','text menu-item')+
    (review.state().progress&&!review.state().closed?button('cards-finish','Finish session','text menu-item'):'')+
    button('pack-classic','Classic flashcards','text menu-item')+'</div></details></div></div>'+
    '<div id="activity" aria-live="polite">'+studio.cards()+'</div></div>';
}
