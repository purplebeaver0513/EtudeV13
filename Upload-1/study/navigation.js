// One header across the directory, learning tools, study packs and planner.
window.etudeNavigation = (()=>{
  const paths={
    "book": "M12 6Q7 2 2 5v15q5-3 10 0 5-3 10 0V5q-5-3-10 1v14",
    "globe": "M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0ZM2 12h20M12 2C5 8 5 16 12 22 19 16 19 8 12 2Z",
    "spark": "M10 3C9 10 8 11 2 12c6 1 7 2 8 9 1-7 2-8 8-9-6-1-7-2-8-9ZM19 2v6m-3-3h6m-2 11v5m-2.5-2.5h5",
    "settings": "M3 6h9m5 0h4M3 18h3m5 0h10M3 12h4m5 0h9M17 6a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0ZM12 12a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0ZM11 18a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0Z",
    "calendar": "M3 5h18v16H3zM7 3v4m10-4v4M3 10h18m-14 4h1m3 0h1m3 0h1m-9 3h1m3 0h1"
};
  const icon=(name,size=18)=>'<svg aria-hidden="true" width="'+size+'" height="'+size+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><path d="'+paths[name]+'"/></svg>';
  const links=[
    ['studies','General Studies','globe','./index.html'],
    ['learn','Learn anything','spark','./index.html?app=learn'],
    ['settings','Settings','settings'],
    ['study','Study room','book','./room.html?app=study'],
    ['planner','To-do list','calendar','./room.html?app=planner']
  ];
  return function(selected){
    const inRoom=selected==='study'||selected==='planner';
    const elements=links.map(([id,label,ic,url],i)=>{
      const attributes=' data-destination="'+id+'"'+(id===selected?' aria-current="page"':'');
      const contents=icon(ic)+label;
      if(id==='settings'||(!inRoom&&i<2)){
        const action=id==='settings'?'settings':'section:'+id;
        return '<button type="button" data-do="'+action+'"'+(id==='settings'?' aria-haspopup="dialog"':'')+attributes+'>'+contents+'</button>';
      }
      return '<a href="'+url+'"'+attributes+'>'+contents+'</a>';
    });
    return '<a href="./index.html" class="etude-home" aria-label="Étude home"><span>'+icon('book',23)+'</span>étude<b>.</b></a>'+
      '<nav aria-label="Study sections">'+elements.slice(0,3).join('')+'</nav>'+
      '<div class="etude-rooms">'+elements.slice(3).join('')+'</div>';
  };
})();
