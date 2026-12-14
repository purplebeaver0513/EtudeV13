// Use the room's own switcher so changing tabs keeps the current pack and planner mounted.
(()=>{
  const root=document.getElementById('root'),bar=document.getElementById('header');
  const initial=new URLSearchParams(location.search).get('app')==='planner'?'planner':'study';
  bar.innerHTML=window.etudeNavigation(initial);
  function select(id){
    if(document.body.dataset.workspace===id)return;
    document.body.dataset.workspace=id;
    for(const link of bar.querySelectorAll('[data-destination]')){
      if(link.dataset.destination===id)link.setAttribute('aria-current','page');
      else link.removeAttribute('aria-current');
    }
    document.title=(id==='planner'?'To-do list':'Study room')+' · Étude';
  }
  select(initial);
  const measure=()=>document.body.style.setProperty('--bar-height',bar.parentElement.offsetHeight+'px');
  measure();
  new ResizeObserver(measure).observe(bar.parentElement);
  bar.addEventListener('click',e=>{
    const id=e.target.closest('[data-destination]')?.dataset.destination;
    if(id==='settings'){StudyPrefs.open();return;}
    if(!['study','planner'].includes(id)||e.button!==0||e.ctrlKey||e.shiftKey||e.metaKey||e.altKey)return;
    const target=root.querySelectorAll('.mobile-workspace-switcher .workspace-nav')[id==='study'?0:1];
    if(!target)return;
    e.preventDefault();
    target.click();
    select(id);
  });
  const observer=new MutationObserver(()=>{
    const workspace=root.querySelector('.workspace');
    if(!workspace)return;
    select(workspace.hidden?'planner':'study');
    observer.disconnect();
    observer.observe(workspace,{attributes:true,attributeFilter:['hidden']});
  });
  observer.observe(root,{childList:true,subtree:true});
})();

// Only animate an answer when the learner chooses it. Revisiting a graded card is silent.
document.addEventListener('click',event=>{
  const option=event.target.closest('.options button.option:not(:disabled)');
  if(!option)return;
  requestAnimationFrame(()=>{
    if(option.matches('.correct,.wrong'))StudyPrefs.play(option.matches('.correct')?'right':'wrong',option);
  });
},true);
