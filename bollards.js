// Original two-view examples and quiz from the supplied GeoHints photo practice set.
// The image order and location links are kept together for offline use.
const roadPosts=(()=>{
  const originals=[
  {
    "n": 1,
    "round": 0,
    "ids": [
      1
    ],
    "places": [
      "Iceland"
    ],
    "choices": [
      "Norway",
      "Finland",
      "Iceland",
      "Sweden"
    ],
    "answer": "Iceland",
    "ask": "Which Nordic country is this?",
    "hint": "Look below the reflectors. How far down does the yellow go?",
    "note": "The whole post is yellow, right down to the gravel. One face has a pale slanted reflector. The other has two pale markings.",
    "maps": [
      "https://goo.gl/maps/6deuXzCVt9eD1vv26"
    ]
  },
  {
    "n": 2,
    "round": 0,
    "ids": [
      2
    ],
    "places": [
      "Thailand"
    ],
    "choices": [
      "Thailand",
      "Malaysia",
      "Sri Lanka",
      "Bangladesh"
    ],
    "answer": "Thailand",
    "ask": "Where is this striped post?",
    "hint": "Count the black sections, then check the shape of the white top.",
    "note": "The short, chunky post has a black base, a second black band and a peaked white top. One side has a vertical strip and the other has two dots.",
    "maps": [
      "https://maps.app.goo.gl/yhqVLKBPgVb6WQUX7"
    ]
  },
  {
    "n": 3,
    "round": 0,
    "ids": [
      3
    ],
    "places": [
      "Poland"
    ],
    "choices": [
      "France",
      "Denmark",
      "Czechia",
      "Poland"
    ],
    "answer": "Poland",
    "ask": "Where is this numbered post?",
    "hint": "Trace the edges of the red band, then look just below it.",
    "note": "The red band runs diagonally across a flat white post. The black numbers underneath are a second clue. A round post with a level red band would be a different lead.",
    "maps": [
      "https://maps.app.goo.gl/tNmwRAZQRoSNdV297"
    ]
  },
  {
    "n": 4,
    "round": 0,
    "ids": [
      4
    ],
    "places": [
      "Japan"
    ],
    "choices": [
      "Taiwan",
      "Japan",
      "South Korea",
      "Thailand"
    ],
    "answer": "Japan",
    "ask": "Where is this round reflector?",
    "hint": "Check the disk on the right. Which part of it is orange?",
    "note": "Look for a round orange reflector mounted like a button at the top of a thin white pole. The other view shows a pale disk in the same spot.",
    "maps": [
      "https://goo.gl/maps/2KmagioZmU4BQUcc7"
    ]
  },
  {
    "n": 5,
    "round": 1,
    "ids": [
      5
    ],
    "places": [
      "France"
    ],
    "choices": [
      "Spain",
      "Portugal",
      "Italy",
      "France"
    ],
    "answer": "France",
    "ask": "Where is this pointed white post?",
    "hint": "Look at the silhouette of the cap against the leaves.",
    "note": "The thick white post ends in a point, like a little roof. A wide grey band sits below it. French posts can also have a red band, so learn the shape first.",
    "maps": [
      "https://maps.app.goo.gl/vSdQ7JBuTvAmFNut6"
    ]
  },
  {
    "n": 6,
    "round": 1,
    "ids": [
      6
    ],
    "places": [
      "Argentina"
    ],
    "choices": [
      "Uruguay",
      "Chile",
      "Argentina",
      "Brazil"
    ],
    "answer": "Argentina",
    "ask": "Which country has this blue band?",
    "hint": "Check whether the blue wraps around the sides or sits in a small panel.",
    "note": "A sky-blue band wraps around the angular white post, directly below its sloping top. The blue-and-white colours can help you remember the Argentine flag.",
    "maps": [
      "https://goo.gl/maps/ta5JkiPmGbGjYJA18"
    ]
  },
  {
    "n": 7,
    "round": 1,
    "ids": [
      7
    ],
    "places": [
      "Denmark"
    ],
    "choices": [
      "Sweden",
      "Denmark",
      "Belgium",
      "Netherlands"
    ],
    "answer": "Denmark",
    "ask": "Where is this yellow panel?",
    "hint": "Zoom in just above the large panel. There is a second colour there.",
    "note": "A thin orange stripe runs across the slanted top, just above the big yellow reflector. The stacked numbers below it give you another detail to check.",
    "maps": [
      "https://goo.gl/maps/zW9u3QscWwHkPpmg7"
    ]
  },
  {
    "n": 8,
    "round": 1,
    "ids": [
      8
    ],
    "places": [
      "Peru"
    ],
    "choices": [
      "Ecuador",
      "Bolivia",
      "Chile",
      "Peru"
    ],
    "answer": "Peru",
    "ask": "Where is this yellow-topped post?",
    "hint": "Read the colours in order from the top down.",
    "note": "Yellow, black, white. The yellow cap holds a small reflector, with a separate black band immediately below it. Only the top of this post is yellow.",
    "maps": [
      "https://maps.app.goo.gl/o39osAKXd9HpJyG77"
    ]
  },
  {
    "n": 9,
    "round": 2,
    "ids": [
      9
    ],
    "places": [
      "Taiwan"
    ],
    "choices": [
      "Malaysia",
      "Taiwan",
      "Japan",
      "Thailand"
    ],
    "answer": "Taiwan",
    "ask": "Where is this striped pole?",
    "hint": "Check the angle of the stripes and count the round reflectors.",
    "note": "Black and yellow stripes spiral up the pole. The black panel above them holds two stacked disks, amber in one view and red in the other.",
    "maps": [
      "https://maps.app.goo.gl/4tR6TxcJPE4osT4MA"
    ]
  },
  {
    "n": 10,
    "round": 2,
    "ids": [
      10
    ],
    "places": [
      "Uganda"
    ],
    "choices": [
      "Uganda",
      "Ghana",
      "Rwanda",
      "Kenya"
    ],
    "answer": "Uganda",
    "ask": "Which country do the letters point to?",
    "hint": "Read the four letters from top to bottom. The last three stand for National Roads Authority.",
    "note": "UNRA stands for Uganda National Roads Authority. When the letters are legible, the initial U is a better clue than the white paint.",
    "maps": [
      "https://goo.gl/maps/JKRSPLP26TVzfSK58"
    ]
  },
  {
    "n": 11,
    "round": 2,
    "ids": [
      11
    ],
    "places": [
      "Malaysia"
    ],
    "choices": [
      "Malaysia",
      "Thailand",
      "Indonesia",
      "Japan"
    ],
    "answer": "Malaysia",
    "ask": "Where is this black-and-white post?",
    "hint": "Count the dark bands below the reflector. Check how tall the white top is.",
    "note": "This slim post has three black bands below a long white panel. Compare it with the stockier Thai example, which has two black sections and a pointed top.",
    "maps": [
      "https://maps.app.goo.gl/eb8evhvLw141HuQ8A"
    ]
  },
  {
    "n": 12,
    "round": 2,
    "ids": [
      12
    ],
    "places": [
      "South Korea"
    ],
    "choices": [
      "Japan",
      "Taiwan",
      "South Korea",
      "Malaysia"
    ],
    "answer": "South Korea",
    "ask": "Where is this slim grey post?",
    "hint": "Look for two narrow bands of the same colour near the very top.",
    "note": "Two yellow rings circle the slim grey post, with a pale gap between them. Compare those horizontal rings with the large round disk on the Japanese example.",
    "maps": [
      "https://goo.gl/maps/LjAv1LYzpq2sN3ZU7"
    ]
  },
  {
    "n": 13,
    "round": 3,
    "ids": [
      13
    ],
    "places": [
      "Switzerland"
    ],
    "choices": [
      "Germany",
      "Switzerland",
      "Italy",
      "Austria"
    ],
    "answer": "Switzerland",
    "ask": "Which country has this rounded top?",
    "hint": "Ignore the two dots for a moment. Trace the outline above the black band.",
    "note": "The smooth, domed white cap is the useful detail here. Germany also has posts with a strip on one face and two dots on the other, but compare the shape at the top.",
    "maps": [
      "https://goo.gl/maps/gtUMbkZKs9BESbbR9"
    ]
  },
  {
    "n": 14,
    "round": 3,
    "ids": [
      14
    ],
    "places": [
      "Italy"
    ],
    "choices": [
      "Italy",
      "Spain",
      "Belgium",
      "Poland"
    ],
    "answer": "Italy",
    "ask": "Which country matches this dark top?",
    "hint": "See whether the black panel reaches the very top of the post.",
    "note": "The sloping black top surrounds a tall red reflector on one face and a pale one on the other. Albania and San Marino also use this design, so look for another clue there.",
    "maps": [
      "https://maps.app.goo.gl/xxQDFzxj3oDupbvJ6"
    ]
  },
  {
    "n": 15,
    "round": 3,
    "ids": [
      15
    ],
    "places": [
      "Germany"
    ],
    "choices": [
      "Austria",
      "Switzerland",
      "Germany",
      "France"
    ],
    "answer": "Germany",
    "ask": "Where is this slant-topped post?",
    "hint": "Look above the black panel. Is the top rounded, flat or sloped?",
    "note": "The top slopes sharply, leaving a white section above the angled black band. Its long white reflector and two dots look much like those on the rounder Swiss example.",
    "maps": [
      "https://maps.app.goo.gl/1DoTBDbioK63CZz49"
    ]
  },
  {
    "n": 16,
    "round": 3,
    "ids": [
      16
    ],
    "places": [
      "Norway"
    ],
    "choices": [
      "Sweden",
      "Norway",
      "Iceland",
      "Denmark"
    ],
    "answer": "Norway",
    "ask": "Which Nordic country is shown?",
    "hint": "Follow the black panel upwards. Is there a tall white section above it?",
    "note": "The narrow black panel reaches the top edge of this post. One face has a long white strip and the other has two circles. Those two circles alone are easy to mix up.",
    "maps": [
      "https://goo.gl/maps/KFEWYfPo2pYKBZvo6"
    ]
  },
  {
    "n": 17,
    "round": 4,
    "ids": [
      17
    ],
    "places": [
      "Mexico"
    ],
    "choices": [
      "Guatemala",
      "Costa Rica",
      "Mexico",
      "Colombia"
    ],
    "answer": "Mexico",
    "ask": "Where is this short white post?",
    "hint": "Check the very bottom of the post, where it meets the grass.",
    "note": "A black base sits under a thick, round white body. The small raised cap and the ring just below it help you recognise the shape even when the paint is faded.",
    "maps": [
      "https://maps.app.goo.gl/oeJ2Jz7g61ubfyTB9"
    ]
  },
  {
    "n": 18,
    "round": 4,
    "ids": [
      18
    ],
    "places": [
      "Ghana"
    ],
    "choices": [
      "Ghana",
      "Kenya",
      "Senegal",
      "Uganda"
    ],
    "answer": "Ghana",
    "ask": "Which African country is shown?",
    "hint": "Count the broad red bands. Is the top surface also red?",
    "note": "Two broad red bands alternate with white on this short post. The top face is white. Check the number of bands before you guess. A single red band would be a different clue.",
    "maps": [
      "https://goo.gl/maps/Dz7Nnxt4SBh1cKcR7"
    ]
  },
  {
    "n": 19,
    "round": 4,
    "ids": [
      19
    ],
    "places": [
      "Spain"
    ],
    "choices": [
      "Portugal",
      "Italy",
      "France",
      "Spain"
    ],
    "answer": "Spain",
    "ask": "Where is this angled black band?",
    "hint": "Check the reflector colour and the amount of white above the black band.",
    "note": "A narrow yellow reflector sits inside a diagonal black band. A tall wedge of white rises above it. Compare the Italian example, where black reaches the top edge.",
    "maps": [
      "https://maps.app.goo.gl/cQz48xEtsDS36Xqz5"
    ]
  },
  {
    "n": 20,
    "round": 4,
    "ids": [
      20
    ],
    "places": [
      "Brazil"
    ],
    "choices": [
      "Argentina",
      "Peru",
      "Chile",
      "Brazil"
    ],
    "answer": "Brazil",
    "ask": "Where is this small round post?",
    "hint": "Look at the shape of the dark surround and the thin cap just above it.",
    "note": "This slim, round post has a dark collar with a tall red rectangle on one side and a pale one on the other. A small pale cap sits above the collar.",
    "maps": [
      "https://maps.app.goo.gl/4Uc9QC6vsr5ZNhEK7"
    ]
  },
  {
    "n": 21,
    "round": 5,
    "ids": [
      21,
      22
    ],
    "places": [
      "New Zealand",
      "Australia"
    ],
    "choices": [
      "Australia + Ireland",
      "New Zealand + Australia",
      "New Zealand + South Africa",
      "Ireland + South Africa"
    ],
    "answer": "New Zealand + Australia",
    "ask": "Which pair of countries is shown?",
    "hint": "Compare how far the red marking extends across each white post.",
    "note": "New Zealand is on the left. The red band wraps around the edges, leaving a white gap on one face. Australia is on the right, with a narrow red rectangle set into the post.",
    "maps": [
      "https://maps.app.goo.gl/gRAPnM75VYjrxTFd9",
      "https://goo.gl/maps/FHPXCD5CJmfCv3kK9"
    ]
  },
  {
    "n": 22,
    "round": 5,
    "ids": [
      23,
      24
    ],
    "places": [
      "France",
      "Senegal"
    ],
    "choices": [
      "France + Ghana",
      "Poland + Senegal",
      "Poland + Ghana",
      "France + Senegal"
    ],
    "answer": "France + Senegal",
    "ask": "Which pair shares this red-banded design?",
    "hint": "Both posts are round and pointed. Look at the level red band and the different surroundings.",
    "note": "France is on the left and Senegal is on the right. A pointed white post with one red band can occur in both countries. Check the wider landscape and road signs next.",
    "maps": [
      "https://maps.app.goo.gl/McvCQyajTxhKu9SJ9",
      "https://goo.gl/maps/tWm3Q2SZTsSbJTY49"
    ]
  },
  {
    "n": 23,
    "round": 5,
    "ids": [
      25,
      26
    ],
    "places": [
      "Austria",
      "Slovenia"
    ],
    "choices": [
      "Austria + Slovenia",
      "Italy + Slovenia",
      "Austria + Croatia",
      "Italy + Croatia"
    ],
    "answer": "Austria + Slovenia",
    "ask": "Which pair is shown with black caps?",
    "hint": "Look for a white gap between the black cap and the long red reflector.",
    "note": "Austria is on the left and Slovenia is on the right. Both have a black cap above a separate reflector. The Austrian red looks darker here, but shade can change its appearance.",
    "maps": [
      "https://goo.gl/maps/p7mbKdAnz79rHtd89",
      "https://maps.app.goo.gl/1pqrGFMH7BkMN7sS7"
    ]
  },
  {
    "n": 24,
    "round": 5,
    "ids": [
      27,
      28
    ],
    "places": [
      "Czechia",
      "Slovakia"
    ],
    "choices": [
      "Poland + Hungary",
      "Czechia + Hungary",
      "Czechia + Slovakia",
      "Poland + Slovakia"
    ],
    "answer": "Czechia + Slovakia",
    "ask": "Which pair shares this double reflector?",
    "hint": "Zoom in on the orange area. Can you see a dark line splitting it in two?",
    "note": "Czechia is on the left and Slovakia is on the right. Both use two orange rectangles on one face and one pale rectangle on the other. This clue gets you to the pair.",
    "maps": [
      "https://goo.gl/maps/g9vainxxnbPsoomC6",
      "https://maps.app.goo.gl/kZ1pMsTdnNeV6rfc7"
    ]
  }
];
  const topics=['GeoHints challenge','Spot the detail','Find the post','Side by side','Field clues'];
  const sources=[
    ['GeoHints · Bollards','https://geohints.com/meta/bollards'],
    ['Metatlas · Bollard guide','https://metatlas.cc/guides/infrastructure/bollards'],
    ['Plonk It · Look-alikes','https://www.plonkit.net/beginners-guide/spillover-countries'],
    ['NZ Transport Agency · Edge marker posts, §11.1','https://www.nzta.govt.nz/assets/resources/colours-for-traffic-control-devices/m28-specification-for-colours-for-traffic-control-devices.pdf#page=29'],
    ...['Czechia','Slovakia','Austria','Australia','Japan','Poland','Malaysia','Belgium'].map(country=>['Plonk It · '+country,'https://www.plonkit.net/'+country.toLowerCase()])
  ];
  const photos={}, cards=[];
  function add(block,n,ids,prompt,answer,options,explanation,hint,rank,ref=0){
    cards.push({id:'roads-'+block+'-'+n,topic:topics[block],prompt,answer,options,explanation,
      road:{ids,hint,rank,ref,block}});
  }
  for(const x of originals){
    x.ids.forEach((id,i)=>photos[id]={name:x.places[i],map:x.maps[i],note:x.note,hint:x.hint});
    add(0,x.n,x.ids,x.ask,x.answer,x.choices,x.note,x.hint,[1,2,2,1,3,2,4,3,3,2,4,4,5,5,5,6,4,4,6,6,5,6,7,7][x.n-1]);
  }
  // One close-reading exercise per photograph. These focus on the sample in view.
  const details=[
    [0,'On this Icelandic marker, what colour meets the gravel?','Yellow','Black','White','Red'],
    [1,'How many separate black sections are on the Thai post, including the base?','Two','One','Three','Four'],
    [1,'Where are the printed numbers on this Polish marker?','Below the red band','Above the red band','Across a grey cap','In a yellow box'],
    [0,'What shape is the orange reflector on this Japanese pole?','A circle','A triangle','A long strip','A square'],
    [1,'Which outline best describes the top of this French example?','A roof-like point','A flat disk','An open fork','A smooth dome'],
    [1,'How does the blue marking sit on the Argentine post?','It wraps around the sides','It forms a small dot','It runs down to the ground','It covers only the top face'],
    [3,'What sits just above the yellow panel in this Danish example?','A thin warm-coloured stripe','Two white circles','A large black cap','A vertical blue strip'],
    [1,'In what order do the colours appear on this Peruvian post, starting at the top?','Yellow, black, white','Black, white, yellow','Yellow, white, black','White, yellow, black'],
    [2,'Which pattern runs up the pole below the Taiwanese reflectors?','Diagonal yellow and black stripes','Vertical red bars','Horizontal black rings','One yellow rectangle'],
    [2,'Which letters run down this Ugandan roadside marker?','UNRA','NRAU','URNA','UARN'],
    [2,'Below the tall white panel in Malaysia, how many dark bands are visible?','Three','Two','Four','One'],
    [1,'Which detail circles the upper end of this South Korean post?','Two yellow rings','One blue band','A broad black sleeve','A red spiral'],
    [2,'Where is the curved white dome on this Swiss example?','Above the black band','At the base','Between the two dots','Inside the pale reflector'],
    [2,'On the Italian example, what colour touches the upper edge around the reflector?','Black','White','Blue','Yellow'],
    [3,'What is the profile of the white section above this German marker’s black band?','Sloping','Domed','Flat with a lip','Forked'],
    [3,'What is on the opposite face from the long pale strip on this Norwegian post?','Two pale circles','Two orange rectangles','One red disk','A yellow stripe'],
    [0,'Where is the dark paint on this short Mexican example?','At ground level','On top of the cap','Around the middle','Down one edge'],
    [1,'Which pattern appears on this short Ghanaian post?','Two red bands on white','One red band on grey','Three black bands on white','One white band on yellow'],
    [2,'Which shape contains the narrow yellow reflector on this Spanish example?','An angled black band','A white circular housing','A black cap at the top','A blue rectangle'],
    [3,'What is the shape of the red insert in this slim Brazilian marker?','A vertical rectangle','A horizontal stripe','A round disk','Two separate squares'],
    [3,'What does the second view reveal about the red marking on this New Zealand post?','A white centre between red edges','A solid black centre','Two round amber lamps','An unbroken blue band'],
    [2,'How much of this Australian marker’s width does the red strip cover?','A narrow part of the face','The entire face and both edges','The full width of a black cap','One half of a yellow disk'],
    [1,'How does the red band sit on the French post by the trees?','Level across the body','Slanted down the body','Vertically along a side','At the very base'],
    [2,'Which part of the Senegalese marker is visible above the wide red band?','A pointed white cap','A black rectangular cap','Two yellow dots','A blue panel'],
    [3,'What separates the dark red insert from the black top on the Austrian marker?','A thin white gap','A yellow stripe','A wide blue ring','A pair of bolts in a black panel'],
    [3,'In the second view of the Slovenian marker, which feature stays black?','The cap above the insert','The entire body','The area below the grass','A band around the base'],
    [3,'On the Czech example, what separates the two orange parts?','A thin dark dividing line','A row of white circles','A thick yellow bar','A tall white number panel'],
    [2,'On the Slovak example, what is on the reverse of the double orange insert?','One pale rectangle','Two more orange rectangles','A red disk','Three yellow rings']
  ];
  details.forEach(([rank,prompt,...opts],i)=>{
    const id=i+1,photo=photos[id];
    add(1,id,[id],prompt,opts[0],opts,photo.name+' · '+(id>20?'Look for '+opts[0].toLowerCase()+'.':photo.note),
      'Inspect both views. Follow the outline from the cap down to the base.',rank);
  });
  const names=['','Yellow shaft','Black base and band','Slanted red band','Round disk','Grey band','Blue band','Yellow panel','Yellow cap','Striped pole','Lettering','Three dark bands','Twin rings','Rounded cap','Sloping black top','Sloping white top','Narrow black panel','Dark foot','Two red bands','Angled dark band','Dark collar','Red edges','Narrow red strip','Wide red band','Red band on white','Separated dark insert','Separated red insert','Twin orange panels','Double orange strip'];
  // All four choices come from the set. Avoid asking for a single country where
  // the featured identifying detail is shared by both members of a pair.
  const picks=[
    [1,7,8,12],[2,11,9,17],[3,18,23,14],[4,12,9,20],
    [5,13,17,3],[6,7,5,8],[7,3,19,6],[8,1,7,19],
    [9,2,4,11],[10,3,17,7],[11,2,16,13],[12,4,9,8],
    [13,16,15,14],[14,20,19,25],[15,16,13,19],[16,15,13,11],
    [17,2,18,5],[18,23,3,21],[19,15,14,7],[20,14,16,26],
    [21,22,3,23],[22,21,18,20],[25,14,20,15],[27,15,19,7]
  ];
  picks.forEach(([id,...others],i)=>{
    const ids=others.slice(),slot=[1,3,0,2,2,0,3,1,0,2,1,3,3,2,0,1,2,1,3,0,1,0,2,3][i];
    ids.splice(slot,0,id);
    const place=id===25?'Austria and Slovenia':id===27?'Czechia and Slovakia':photos[id].name;
    const prompt=id>=25?'Which post shows a design shared by '+place+'?':'Which of these posts was photographed in '+place+'?';
    const opts=ids.map((p,j)=>'Post '+(j+1)+' · '+names[p]);
    add(2,id,ids,prompt,opts[slot],opts,
      names[id]+'. '+(id<21?photos[id].note:id<=22?'Check the width of the red marking. New Zealand’s wraps around, while Australia’s sits inside the edges.':id===25?'The black cap sits just above the long, separate reflector.':'Look for two orange rectangles paired with a single pale one on the other side.'),
      photos[id].hint,Math.min(8,cards[i].road.rank+1.3),id===21||id===22?7:id===27?4:id===25?6:0);
  });
  // The first two indices are the actual subjects, the others plausible alternatives.
  const pairs=[
    [1,8,7,12,'yellow body and yellow cap'],[2,11,9,12,'stocky and slender stripes'],
    [3,23,18,21,'diagonal and level red bands'],[4,12,9,11,'a disk and two rings'],
    [5,6,17,3,'grey and blue collars'],[7,19,8,3,'two yellow panels'],
    [8,9,1,4,'a cap and a spiral'],[10,17,18,11,'lettering and a dark base'],
    [11,9,2,12,'horizontal and diagonal stripes'],[13,15,16,14,'a dome and a slope'],
    [14,25,20,16,'two different black tops'],[15,16,19,13,'white above black and black to the tip'],
    [16,13,15,20,'a narrow head and a rounded cap'],[17,18,2,24,'two short posts'],
    [18,24,3,21,'two red bands and one'],[19,14,7,26,'a yellow insert and a red one'],
    [20,26,14,22,'a collar and a separate cap'],[21,3,22,18,'wrapping and sloping red markings'],
    [22,6,21,5,'a thin red insert and a blue band'],[23,5,18,13,'two band colours in the same country'],
    [25,27,14,19,'a black cap and a divided orange panel'],[28,19,15,7,'double and single inserts'],
    [26,15,16,22,'a flat black cap and a white slope'],[12,7,4,8,'yellow rings and a numbered panel']
  ];
  const explain=id=>id<=20?photos[id].note:({
    21:'The red band goes around the edges.',22:'The red insert sits within the edges.',
    23:'One level red band sits under a point. Senegal has this design too.',24:'The level red band resembles the French version.',
    25:'A separate black cap sits above the reflector. Slovenia has a similar design.',
    26:'The red strip sits below the black cap. Austria uses a close relative of this design.',
    27:'Two orange rectangles share the dark panel. Slovakia uses these too.',
    28:'The split orange panel is a clue shared with Czechia.'
  })[id];
  pairs.forEach(([a,b,c,d,feature],i)=>{
    const pair=(x,y)=>photos[x].name+' → '+photos[y].name;
    const opts=[pair(a,b),pair(b,a),pair(c,b),pair(a,d)];
    if(a===23)opts[1]=pair(3,17);
    add(3,i+1,[a,b],'Which locations match posts 1 and 2 in order? Look for '+feature+'.',opts[0],opts,
      '1 · '+photos[a].name+'. '+explain(a)+'  2 · '+photos[b].name+'. '+explain(b),
      'Read the numbered images in order. Each image shows both faces of one post.',4.3+((i*7)%24)*0.19);
  });
  // Study the limits of each clue. A named variant refers to the text in the
  // question. The photos are the comparisons, not stand-ins for unseen variants.
  const field=[
    [1,1,2,'A player sees yellow at the top and calls Iceland. Which second check would help rule out Peru?','Follow the yellow to the ground','Count the clouds','Look for grey gravel','Check for a white road line','On this Icelandic example the entire shaft is yellow. A yellow cap over a dark band and white body suggests the Peruvian example instead.'],
    [4,1,3,'Which part of this Japanese marker does the Metatlas guide suggest looking for from a distance?','An orange disk on a white pole','A thick black band with dots','A yellow shaft','A tall rectangular red insert','The bright disk can stand out even when the post itself nearly disappears into the background.'],
    [14,2,6,'An Italian-style sloping black top is visible. Which two other countries should stay on your shortlist?','Albania and San Marino','Peru and Argentina','Ireland and Iceland','Ghana and Senegal','This design also occurs in Albania and San Marino. Look for writing, route signs or another independent clue before deciding.'],
    [23,2,4,'Outside Europe, where might a French-style pointed post with a single red band mislead you?','Senegal','Brazil','Uganda','Taiwan','Senegal also uses this design. A familiar band can still leave you on the wrong continent.'],
    [27,4,5,'A blurred orange block comes into focus as two rectangles. Which pair deserves a second look?','Czechia and Slovakia','Spain and Portugal','Italy and Austria','Denmark and Germany','The adjacent orange rectangles and the single pale insert on the other face are shared clues.'],
    [28,5,7,'A Slovak post shows one white reflector on the reverse. What would you expect on the usual front?','Two orange reflectors','Three white disks','A sky-blue band','One yellow ring','Here the single pale panel and the double orange panel belong to the same design. Czechia uses it too.'],
    [27,4,8,'Which nearby infrastructure would strengthen a Czechia or Slovakia guess based on this post?','An unusually wide type B guardrail','A bilingual stop sign in French and English','A Japanese octagonal reflector','A row of entirely yellow Icelandic markers','A wide type B guardrail is another clue for the same pair. It still leaves both countries in play.'],
    [28,4,8,'Which utility poles would fit the Czech or Slovak hypothesis suggested by these orange panels?','Broad round concrete poles, sometimes paired','Only thin bamboo poles','Bright blue timber poles with striped bases','Exclusively underground cables','Paired round concrete poles are another shared feature. Use language or route numbers to narrow the guess further.'],
    [25,6,7,'Which other Balkan country, besides Slovenia, uses a similar black-cap design according to the Austria guide?','Montenegro','Spain','Germany','Denmark','Austria, Slovenia and Montenegro can share this general shape. Brighter red inserts often favour the latter two, but light affects colour.'],
    [26,6,7,'The cap looks Austrian but the insert is bright red. Which pair should you consider before locking in Austria?','Slovenia or Montenegro','Spain or Argentina','Germany or Norway','Thailand or Malaysia','Compare several posts. A bright red insert under a separate cap can point towards Slovenia or Montenegro.'],
    [22,7,5,'What reverse colour does the Australia guide pair with the red front insert on this common design?','Grey','Orange','Blue','Green','In this Australian pattern a slim red front insert pairs with a grey reverse. Use the width of the marking as a second check.'],
    [21,7,4,'Viewed at an angle, what makes this New Zealand example easier to separate from Australia?','Red continues to the edges','The cap is always black','The body is yellow','Two dots sit in a black panel','On this New Zealand design the band extends round the edges. The Australian comparison has a narrow inset.'],
    [21,3,8,'In New Zealand’s specifications, what does the abbreviation EMP mean for posts like this?','Edge marker post','Elevated mapping point','Electronic mileage panel','Emergency marker plate','The NZ Transport Agency uses the term edge marker post. These markers help show the alignment of the road.'],
    [21,3,9,'The New Zealand guide treats the red band separately. Which two colours does it list for the reflective material on edge markers?','White and yellow','Green and red','Blue and orange','Red and black','Section 11.1 lists white and yellow reflective materials. The red band itself is listed as non-reflective.'],
    [4,8,8,'This is a round Japanese example. Which change would fit the Akita variant described by Plonk It?','An octagonal reflector with two yellow stripes below','An all-yellow post','Three black bands at the base','A red stripe with distance numbers','The Akita example has an eight-sided reflector and two yellow stripes beneath it. The simple disk shown here cannot establish a prefecture.'],
    [4,8,9,'Compare the plain pole shown here with Japan’s Toyama variant. What extra detail would you look for on an extendable post with one reflector?','A red stripe below the reflector','A blue band at the base','Two black-and-white spirals','A solid yellow shaft','The Toyama example has one reflector with a red stripe underneath it. A similar-looking marker with a second reflector is less specific.'],
    [3,9,6,'On a usual Polish post, why might the front insert disappear into its background?','A red reflector sits in a red band','It is buried at ground level','The panel is behind the numbers','The post has a transparent shaft','Red on red can be hard to see. Look for a white reflector on the other face and any printed numbers below.'],
    [11,10,5,'This Malaysian example has a red insert. Which palette also fits other common Malaysian designs?','Black, white, grey and red','Yellow, violet and green','Solid yellow only','Blue and orange only','Malaysia has several designs. Look at the arrangement of the bands as well as the familiar colour combination.'],
    [7,11,8,'Which other European country also uses white markers with a yellow front panel, but commonly has a rectangular reflector without the Danish top stripe?','Belgium','Spain','Iceland','Portugal','The Belgian version can look similar. In Denmark, look for a narrow coloured line above a sloping yellow panel.'],
    [27,4,9,'The common Czech design pictured has orange inserts. What other colours can rarer Czech variants use?','Blue and red','Pink and brown','Gold and purple','Green and black','Blue and red variants also occur. Pay attention to the arrangement of the inserts as well as colour.']
  ];
  const fieldHints=[
    'Compare the lower halves of the two designs.',
    'Find the shape that looks like a button.',
    'Think of a small state surrounded by Italy and a country across the Adriatic.',
    'Think of a French-speaking country on the west coast of Africa.',
    'Look for two countries that were once a single state.',
    'The dividing line in the coloured panel matters.',
    'Think about the metal barrier that runs parallel to a road.',
    'Look beyond the foreground to the tall supports carrying wires.',
    'Think of a country bordering Croatia and Albania.',
    'Both possibilities are on the Adriatic.',
    'The reverse insert is more muted than the red front.',
    'Compare the sides of the post in both views.',
    'The E refers to where the post sits in relation to the roadway.',
    'Separate the painted band from the material that catches the headlights.',
    'Consider the shape of the housing as well as the count of stripes.',
    'Think about a single coloured line positioned just below the disk.',
    'Consider how much contrast there is between the insert and its surround.',
    'Start with the three neutral tones, then look at the inset.',
    'Look west of Germany towards the Low Countries.',
    'One of the two colours is also common on French posts.'
  ];
  field.forEach(([id,ref,rank,prompt,a,b,c,d,note],i)=>add(4,i+1,[id],prompt,a,[a,b,c,d],note,
    fieldHints[i],Math.min(9,rank+0.05),ref));
  window.STUDY_COLLECTIONS.bollards=['Bollards','Geography','bollard bolard bolards bollards geoguessr geo guessr geohints roadside posts guideposts delineators road markers geography quiz photo','books',topics];
  window.STUDY_READING.bollards=sources;
  const src=id=>'./road-v15-'+String(id).padStart(2,'0')+'.jpg';
  function cover(title,key='bollards'){
    const poles=key==='poles';
    const slot=1+(poles?poleQuiz.topics:topics).indexOf(title);
    const sheet=poles?'pole':'bollard';
    return '<span aria-hidden="true" class="art road-watercolour '+sheet+'-art '+('abcdef'[slot]||'a')+'"></span>';
  }
  function image(id,i,count,compact){
    const label=count===1?'Bollard':'Post '+(i+1);
    const img='<img src="'+src(id)+'" alt="'+label+', two views" width="1280" height="800"'+(compact?' loading="lazy"':'')+'>';
    const badge=count<2?'':'<span class="road-num">'+(i+1)+'</span>';
    return compact?'<span class="road-shot">'+img+badge+'</span>':
      button('roadzoom:'+id,img+badge+'<span class="road-zoom">'+icon('search',15)+'</span>','road-shot','aria-label="Enlarge '+label.toLowerCase()+'"');
  }
  function show(q,compact=false){
    if(!q.road)return '';
    if(q.road.pole)return poleQuiz.show(q,compact);
    const ids=q.road.ids;
    return '<div class="road-grid road-n'+ids.length+(compact?' road-mini':'')+'">'+ids.map((id,i)=>image(id,i,ids.length,compact)).join('')+'</div>';
  }
  function zoom(id){
    if(!Object.hasOwn(photos,id))return;
    openDialog('Two views of the same post','<div class="road-large"><img src="'+src(id)+'" alt="Two enlarged views of the roadside marker"></div>');
  }
  function credit(q){
    if(q.road.pole)return poleQuiz.credit(q);
    const {ids,ref}=q.road;
    const link=(name,url)=>'<a href="'+esc(url)+'" target="_blank" rel="noopener noreferrer">'+esc(name)+'</a>';
    return '<div class="road-sources">'+link('GeoHints photos',sources[0][1])+
      (ref?link(...sources[ref]):'')+
      ids.map((id,i)=>link((ids.length>1?i+1+' · ':'')+photos[id].name+' ↗',photos[id].map)).join('')+'</div>';
  }
  // Change positions between rounds while keeping the numbered answers, map
  // links and posted photographs in the same order for the entire review.
  function draw(q){
    if(q.road.pole)return poleQuiz.draw(q);
    const target=q.road.ids[q.options.indexOf(q.answer)];
    const ids=shuffle([...q.road.ids]);
    const options=ids.map((p,j)=>'Post '+(j+1)+' · '+names[p]);
    return {...q,road:{...q.road,ids},options,answer:options[ids.indexOf(target)]};
  }
  return {cards,photos,cover,show,zoom,credit,topics,draw};
})();
