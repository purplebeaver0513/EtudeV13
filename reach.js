// Original Canadian school quiz practice. One card identity per prompt across all views.
const reachPack=(()=>{
  const levels=['Junior','Intermediate','Senior'],grades=['7–8','9–10','11–12'];
  const names=['All topics','Spelling','Canadian place names','Animals','Mental math','Canadian history & government','Music','Lakes & rivers','Astronomy','Fractions & percentages','Science & technology','Books & authors','Sports','World geography','World history','French'];
  const topics=['Spelling','Canadian place names','Animals & adaptations','Mental math','Canadian history & government','Music & composers','Lakes & rivers','Astronomy challenge','Fractions & percentages','Science & technology challenge','Books & authors','Sports & champions','World geography challenge','World history challenge','French vocabulary & grammar'];
  const subjects='languages canada nature general canada pop water astronomy general science literature international general general languages'.split(' ');
  // Counts are observations in the learner's nine packs, not a prediction.
  const frequency=[0,9,9,9,8,8,7,7,6,6];
  const rows=[

    [1,1,0,"How do you spell the word meaning “for the reason that”?","because",["becuase","beacause","becouse"],"B · E · C · A · U · S · E. The word has 7 letters."],
    [1,2,0,"How do you spell the word meaning “someone you like and trust”?","friend",["freind","frend","friende"],"F · R · I · E · N · D. The word has 6 letters."],
    [1,3,0,"How do you spell the word meaning “a place to borrow books”?","library",["libary","librery","liberry"],"L · I · B · R · A · R · Y. The word has 7 letters."],
    [1,4,0,"How do you spell the word meaning “to accept something as true”?","believe",["beleive","belive","beleeve"],"B · E · L · I · E · V · E. The word has 7 letters."],
    [1,5,0,"How do you spell the word meaning “unlike something else”?","different",["diferent","diffrent","differant"],"D · I · F · F · E · R · E · N · T. The word has 9 letters."],
    [1,6,0,"How do you spell the word meaning “the day after today”?","tomorrow",["tommorow","tommorrow","tomorow"],"T · O · M · O · R · R · O · W. The word has 8 letters."],
    [1,7,0,"How do you spell the word meaning “human beings”?","people",["peaple","peeple","peopel"],"P · E · O · P · L · E. The word has 6 letters."],
    [1,8,0,"How do you spell the word meaning “very pleasing to look at”?","beautiful",["beautifull","beutiful","beatiful"],"B · E · A · U · T · I · F · U · L. The word has 9 letters."],
    [1,9,0,"How do you spell the word meaning “as much as needed”?","enough",["enuf","enogh","ennough"],"E · N · O · U · G · H. The word has 6 letters."],
    [1,10,0,"How do you spell the word meaning “land surrounded by water”?","island",["iland","iseland","islland"],"I · S · L · A · N · D. The word has 6 letters."],
    [1,11,0,"How do you spell the word meaning “without a bend”?","straight",["straigt","straght","streight"],"S · T · R · A · I · G · H · T. The word has 8 letters."],
    [1,12,0,"How do you spell the word meaning “making very little noise”?","quiet",["quyet","quiete","quiot"],"Q · U · I · E · T. The word has 5 letters."],
    [1,13,0,"How do you spell the word meaning “a drawing or photograph”?","picture",["pictur","picter","pikture"],"P · I · C · T · U · R · E. The word has 7 letters."],
    [1,14,0,"How do you spell the word meaning “a pass that allows entry”?","ticket",["tickit","tiket","tickett"],"T · I · C · K · E · T. The word has 6 letters."],
    [1,15,0,"How do you spell the word meaning “the state of the air outside”?","weather",["wether","wheather","weater"],"W · E · A · T · H · E · R. The word has 7 letters."],
    [1,16,0,"How do you spell the word meaning “the day after Tuesday”?","Wednesday",["Wensday","Wednsday","Wendesday"],"W · E · D · N · E · S · D · A · Y. The word has 9 letters."],
    [1,17,0,"How do you spell the word meaning “the month after January”?","February",["Febuary","Febrary","Feburary"],"F · E · B · R · U · A · R · Y. The word has 8 letters."],
    [1,18,0,"How do you spell the word meaning “a living creature such as a fox”?","animal",["anamal","animel","annimal"],"A · N · I · M · A · L. The word has 6 letters."],
    [1,19,0,"How do you spell the word meaning “the systematic study of the natural world”?","science",["sience","sciense","scince"],"S · C · I · E · N · C · E. The word has 7 letters."],
    [1,20,0,"How do you spell the word meaning “a unit equal to sixty seconds”?","minute",["minit","minuet","minnute"],"M · I · N · U · T · E. The word has 6 letters."],
    [1,21,0,"How do you spell the word meaning “a room for preparing food”?","kitchen",["kichen","kitchin","kitcken"],"K · I · T · C · H · E · N. The word has 7 letters."],
    [1,22,0,"How do you spell the word meaning “a writing tool with a graphite core”?","pencil",["pencel","pensil","pencill"],"P · E · N · C · I · L. The word has 6 letters."],
    [1,23,0,"How do you spell the word meaning “a sentence that asks for an answer”?","question",["qustion","questian","quesstion"],"Q · U · E · S · T · I · O · N. The word has 8 letters."],
    [1,24,0,"How do you spell the word meaning “a high natural elevation of land”?","mountain",["mountin","mountan","mountian"],"M · O · U · N · T · A · I · N. The word has 8 letters."],
    [1,25,0,"How do you spell the word meaning “a reply to a question”?","answer",["anwser","anser","answear"],"A · N · S · W · E · R. The word has 6 letters."],
    [1,26,0,"How do you spell the word meaning “someone who helps students learn”?","teacher",["techer","teatcher","teecher"],"T · E · A · C · H · E · R. The word has 7 letters."],
    [1,27,0,"How do you spell the word meaning “things you wear”?","clothes",["cloths","cloathes","clohthes"],"C · L · O · T · H · E · S. The word has 7 letters."],
    [1,28,0,"How do you spell the word meaning “the number after seven”?","eight",["eigth","eigt","ayght"],"E · I · G · H · T. The word has 5 letters."],
    [1,29,0,"How do you spell the word meaning “from one side to the other”?","across",["accross","acros","accros"],"A · C · R · O · S · S. The word has 6 letters."],
    [1,30,0,"How do you spell the word meaning “a meal eaten early in the day”?","breakfast",["brekfast","breakfest","brakefast"],"B · R · E · A · K · F · A · S · T. The word has 9 letters."],
    [1,31,0,"How do you spell the word meaning “a plot for growing plants”?","garden",["gardin","gaarden","gardan"],"G · A · R · D · E · N. The word has 6 letters."],
    [1,32,0,"How do you spell the word meaning “a place where pupils take classes”?","school",["scool","schol","skool"],"S · C · H · O · O · L. The word has 6 letters."],
    [1,33,0,"How do you spell the word meaning “a group of relatives”?","family",["famly","familey","familly"],"F · A · M · I · L · Y. The word has 6 letters."],
    [1,34,0,"How do you spell the word meaning “unusual in a good way”?","special",["speical","speshal","spechial"],"S · P · E · C · I · A · L. The word has 7 letters."],
    [1,35,0,"How do you spell the word meaning “in one group”?","together",["togather","togeather","toghether"],"T · O · G · E · T · H · E · R. The word has 8 letters."],
    [1,36,0,"How do you spell the word meaning “a nation”?","country",["contry","countrey","cuntry"],"C · O · U · N · T · R · Y. The word has 7 letters."],
    [1,37,1,"How do you spell the word meaning “required or essential”?","necessary",["neccessary","necesary","nessesary"],"N · E · C · E · S · S · A · R · Y. The word has 9 letters."],
    [1,38,1,"How do you spell the word meaning “to divide into parts”?","separate",["seperate","seperete","separrate"],"S · E · P · A · R · A · T · E. The word has 8 letters."],
    [1,39,1,"How do you spell the word meaning “to be given something”?","receive",["recieve","receve","reseive"],"R · E · C · E · I · V · E. The word has 7 letters."],
    [1,40,1,"How do you spell the word meaning “a chart showing days and months”?","calendar",["calender","callendar","calandar"],"C · A · L · E · N · D · A · R. The word has 8 letters."],
    [1,41,1,"How do you spell the word meaning “with certainty”?","definitely",["definately","definitly","defiantly"],"D · E · F · I · N · I · T · E · L · Y. The word has 10 letters."],
    [1,42,1,"How do you spell the word meaning “a particular event”?","occasion",["ocassion","occassion","ocasion"],"O · C · C · A · S · I · O · N. The word has 8 letters."],
    [1,43,1,"How do you spell the word meaning “to make someone feel awkward”?","embarrass",["embarass","embarras","embarres"],"E · M · B · A · R · R · A · S · S. The word has 9 letters."],
    [1,44,1,"How do you spell the word meaning “the surroundings in which something lives”?","environment",["enviroment","environmant","enviornment"],"E · N · V · I · R · O · N · M · E · N · T. The word has 11 letters."],
    [1,45,1,"How do you spell the word meaning “a business that serves meals”?","restaurant",["restaraunt","restuarant","resteraunt"],"R · E · S · T · A · U · R · A · N · T. The word has 10 letters."],
    [1,46,1,"How do you spell the word meaning “the group that governs a country”?","government",["goverment","governmant","governemnt"],"G · O · V · E · R · N · M · E · N · T. The word has 10 letters."],
    [1,47,1,"How do you spell the word meaning “a commercial enterprise”?","business",["buisness","busines","bussiness"],"B · U · S · I · N · E · S · S. The word has 8 letters."],
    [1,48,1,"How do you spell the word meaning “extremely good”?","excellent",["exellent","excelent","excellant"],"E · X · C · E · L · L · E · N · T. The word has 9 letters."],
    [1,49,1,"How do you spell the word meaning “a reason given in support of a claim”?","argument",["arguement","argumant","arguemant"],"A · R · G · U · M · E · N · T. The word has 8 letters."],
    [1,50,1,"How do you spell the word meaning “a special right or advantage”?","privilege",["priviledge","privelege","privlige"],"P · R · I · V · I · L · E · G · E. The word has 9 letters."],
    [1,51,1,"How do you spell the word meaning “the starting point”?","beginning",["begining","beggining","begginning"],"B · E · G · I · N · N · I · N · G. The word has 9 letters."],
    [1,52,1,"How do you spell the word meaning “to suggest as a good choice”?","recommend",["reccomend","recomend","reccommend"],"R · E · C · O · M · M · E · N · D. The word has 9 letters."],
    [1,53,1,"How do you spell the word meaning “having achieved a desired result”?","successful",["succesful","successfull","sucessful"],"S · U · C · C · E · S · S · F · U · L. The word has 10 letters."],
    [1,54,1,"How do you spell the word meaning “a pattern of beats in music”?","rhythm",["rythm","rhythym","rhythem"],"R · H · Y · T · H · M. The word has 6 letters."],
    [1,55,1,"How do you spell the word meaning “a person trained in a sport”?","athlete",["athelete","athleat","athlet"],"A · T · H · L · E · T · E. The word has 7 letters."],
    [1,56,1,"How do you spell the word meaning “a measure of how hot or cold something is”?","temperature",["temprature","temperture","tempereture"],"T · E · M · P · E · R · A · T · U · R · E. The word has 11 letters."],
    [1,57,1,"How do you spell the word meaning “understanding gained through learning”?","knowledge",["knowlege","knowladge","knowledje"],"K · N · O · W · L · E · D · G · E. The word has 9 letters."],
    [1,58,1,"How do you spell the word meaning “a means of transport”?","vehicle",["vehical","vechicle","vehicule"],"V · E · H · I · C · L · E. The word has 7 letters."],
    [1,59,1,"How do you spell the word meaning “an inner sense of right and wrong”?","conscience",["concience","consience","consciense"],"C · O · N · S · C · I · E · N · C · E. The word has 10 letters."],
    [1,60,1,"How do you spell the word meaning “from another country”?","foreign",["foriegn","forein","foreighn"],"F · O · R · E · I · G · N. The word has 7 letters."],
    [1,61,1,"How do you spell the word meaning “an unexpected event”?","surprise",["suprise","surprize","surpirse"],"S · U · R · P · R · I · S · E. The word has 8 letters."],
    [1,62,1,"How do you spell the word meaning “a pedal-powered vehicle with two wheels”?","bicycle",["bycicle","bicicle","bicycal"],"B · I · C · Y · C · L · E. The word has 7 letters."],
    [1,63,1,"How do you spell the word meaning “without delay”?","immediately",["immediatly","imediately","immedietely"],"I · M · M · E · D · I · A · T · E · L · Y. The word has 11 letters."],
    [1,64,1,"How do you spell the word meaning “an electrical flash during a storm”?","lightning",["lightening","litning","lightnning"],"L · I · G · H · T · N · I · N · G. The word has 9 letters."],
    [1,65,1,"How do you spell the word meaning “the distance from bottom to top”?","height",["hieght","heighth","hight"],"H · E · I · G · H · T. The word has 6 letters."],
    [1,66,1,"How do you spell the word meaning “to go out of sight”?","disappear",["dissapear","disapear","dissappear"],"D · I · S · A · P · P · E · A · R. The word has 9 letters."],
    [1,67,1,"How do you spell the word meaning “space almost entirely empty of matter”?","vacuum",["vaccum","vacum","vaccuum"],"V · A · C · U · U · M. The word has 6 letters."],
    [1,68,1,"How do you spell the word meaning “a promise that something will happen”?","guarantee",["gaurantee","guarentee","gurantee"],"G · U · A · R · A · N · T · E · E. The word has 9 letters."],
    [1,69,1,"How do you spell the word meaning “relating to the body”?","physical",["phisical","physicle","fysical"],"P · H · Y · S · I · C · A · L. The word has 8 letters."],
    [1,70,1,"How do you spell the word meaning “a timetable of events”?","schedule",["shedule","schedual","scedule"],"S · C · H · E · D · U · L · E. The word has 8 letters."],
    [1,71,1,"How do you spell the word meaning “the plural of the red fruit tomato”?","tomatoes",["tomatos","tometoes","tommatoes"],"T · O · M · A · T · O · E · S. The word has 8 letters."],
    [1,72,1,"How do you spell the word meaning “a group appointed for a task”?","committee",["comittee","commitee","committe"],"C · O · M · M · I · T · T · E · E. The word has 9 letters."],
    [1,73,2,"How do you spell the word meaning “to provide room for someone”?","accommodate",["acommodate","accomodate","acomodate"],"A · C · C · O · M · M · O · D · A · T · E. The word has 11 letters."],
    [1,74,2,"How do you spell the word meaning “careful and thorough in doing what is right”?","conscientious",["consciencious","consientious","conscientous"],"C · O · N · S · C · I · E · N · T · I · O · U · S. The word has 13 letters."],
    [1,75,2,"How do you spell the word meaning “made up of assorted items”?","miscellaneous",["miscellanious","misscellaneous","miscelaneous"],"M · I · S · C · E · L · L · A · N · E · O · U · S. The word has 13 letters."],
    [1,76,2,"How do you spell the word meaning “a person who starts a business”?","entrepreneur",["entreprenuer","entrepeneur","entrepreneaur"],"E · N · T · R · E · P · R · E · N · E · U · R. The word has 12 letters."],
    [1,77,2,"How do you spell the word meaning “a device that helps you remember”?","mnemonic",["nemonic","mneumonic","pneumonic"],"M · N · E · M · O · N · I · C. The word has 8 letters."],
    [1,78,2,"How do you spell the word meaning “to take the place of something older”?","supersede",["supercede","superscede","superseed"],"S · U · P · E · R · S · E · D · E. The word has 9 letters."],
    [1,79,2,"How do you spell the word meaning “continued effort despite difficulty”?","perseverance",["perserverance","perseverence","persevarance"],"P · E · R · S · E · V · E · R · A · N · C · E. The word has 12 letters."],
    [1,80,2,"How do you spell the word meaning “a distinctive personal peculiarity”?","idiosyncrasy",["idiosyncracy","ideosyncrasy","idiosyncrazy"],"I · D · I · O · S · Y · N · C · R · A · S · Y. The word has 12 letters."],
    [1,81,2,"How do you spell the word meaning “a word formation that imitates a sound”?","onomatopoeia",["onomatopeia","onomatopoea","onomatopoiea"],"O · N · O · M · A · T · O · P · O · E · I · A. The word has 12 letters."],
    [1,82,2,"How do you spell the word meaning “a system of administration by officials”?","bureaucracy",["beaurocracy","bureacracy","bureaucrasy"],"B · U · R · E · A · U · C · R · A · C · Y. The word has 11 letters."],
    [1,83,2,"How do you spell the word meaning “a link between two groups”?","liaison",["liason","laison","liaision"],"L · I · A · I · S · O · N. The word has 7 letters."],
    [1,84,2,"How do you spell the word meaning “a dark outline seen against a lighter background”?","silhouette",["silouette","silhuette","silhoette"],"S · I · L · H · O · U · E · T · T · E. The word has 10 letters."],
    [1,85,2,"How do you spell the word meaning “a ruler of ancient Egypt”?","pharaoh",["pharoah","pharoh","faraoh"],"P · H · A · R · A · O · H. The word has 7 letters."],
    [1,86,2,"How do you spell the word meaning “glowing brightly when exposed to ultraviolet light”?","fluorescent",["flourescent","fluorescant","fluorecent"],"F · L · U · O · R · E · S · C · E · N · T. The word has 11 letters."],
    [1,87,2,"How do you spell the word meaning “in complete agreement”?","unanimous",["unanymous","unanamous","unanimus"],"U · N · A · N · I · M · O · U · S. The word has 9 letters."],
    [1,88,2,"How do you spell the word meaning “a span of one thousand years”?","millennium",["millenium","milennium","milenium"],"M · I · L · L · E · N · N · I · U · M. The word has 10 letters."],
    [1,89,2,"How do you spell the word meaning “a written set of survey questions”?","questionnaire",["questionaire","questionnair","quesstionnaire"],"Q · U · E · S · T · I · O · N · N · A · I · R · E. The word has 13 letters."],
    [1,90,2,"How do you spell the word meaning “to make someone feel excited and happy”?","exhilarate",["exhilirate","exhilerate","exilerate"],"E · X · H · I · L · A · R · A · T · E. The word has 10 letters."],
    [1,91,2,"How do you spell the word meaning “to make something seem greater than it is”?","exaggerate",["exagerate","exagerrate","exaggeratte"],"E · X · A · G · G · E · R · A · T · E. The word has 10 letters."],
    [1,92,2,"How do you spell the word meaning “absolutely necessary”?","indispensable",["indispensible","indespensable","indispensabel"],"I · N · D · I · S · P · E · N · S · A · B · L · E. The word has 13 letters."],
    [1,93,2,"How do you spell the word meaning “work that keeps something in good condition”?","maintenance",["maintainance","maintenence","maintanance"],"M · A · I · N · T · E · N · A · N · C · E. The word has 11 letters."],
    [1,94,2,"How do you spell the word meaning “an expert judge in matters of taste”?","connoisseur",["conoisseur","connoiseur","connoissieur"],"C · O · N · N · O · I · S · S · E · U · R. The word has 11 letters."],
    [1,95,2,"How do you spell the word meaning “a lack of balance between two halves”?","asymmetry",["assymmetry","asymetry","assymetry"],"A · S · Y · M · M · E · T · R · Y. The word has 9 letters."],
    [1,96,2,"How do you spell the word meaning “a special right attached to a position”?","prerogative",["perogative","prerogitive","prerrogative"],"P · R · E · R · O · G · A · T · I · V · E. The word has 11 letters."],
    [1,97,2,"How do you spell the word meaning “relating to a legislature”?","parliamentary",["parlimentary","parliamentery","parlimentory"],"P · A · R · L · I · A · M · E · N · T · A · R · Y. The word has 13 letters."],
    [1,98,2,"How do you spell the word meaning “to agree quietly without protest”?","acquiesce",["aquiesce","acquiese","acqueisce"],"A · C · Q · U · I · E · S · C · E. The word has 9 letters."],
    [1,99,2,"How do you spell the word meaning “general agreement among a group”?","consensus",["concensus","consencus","conscensus"],"C · O · N · S · E · N · S · U · S. The word has 9 letters."],
    [1,100,2,"How do you spell the word meaning “a burial ground”?","cemetery",["cemetary","cemeterry","semetery"],"C · E · M · E · T · E · R · Y. The word has 8 letters."],
    [1,101,2,"How do you spell the word meaning “a system of ranked positions”?","hierarchy",["heirarchy","hierachy","hierrarchy"],"H · I · E · R · A · R · C · H · Y. The word has 9 letters."],
    [1,102,2,"How do you spell the word meaning “showing disrespect for something sacred”?","sacrilegious",["sacreligious","sacriligious","sacrilegeous"],"S · A · C · R · I · L · E · G · I · O · U · S. The word has 12 letters."],
    [1,103,2,"How do you spell the word meaning “always the same distance apart in a plane”?","parallel",["paralell","parrallel","paralel"],"P · A · R · A · L · L · E · L. The word has 8 letters."],
    [1,104,2,"How do you spell the word meaning “a state of overwhelming joy”?","ecstasy",["ecstacy","extasy","ecstasey"],"E · C · S · T · A · S · Y. The word has 7 letters."],
    [1,105,2,"How do you spell the word meaning “representing the perfect example of a quality”?","quintessential",["quintessencial","quintesential","quintissential"],"Q · U · I · N · T · E · S · S · E · N · T · I · A · L. The word has 14 letters."],
    [1,106,2,"How do you spell the word meaning “a collection of varied items”?","miscellany",["misscellany","miscelany","miscellaney"],"M · I · S · C · E · L · L · A · N · Y. The word has 10 letters."],
    [1,107,2,"How do you spell the word meaning “showing colours that shift with the angle of view”?","iridescent",["irridescent","iridescant","iridecent"],"I · R · I · D · E · S · C · E · N · T. The word has 10 letters."],
    [1,108,2,"How do you spell the word meaning “an agreed meeting at a certain time and place”?","rendezvous",["rendevous","rendezvouz","rondezvous"],"R · E · N · D · E · Z · V · O · U · S. The word has 10 letters."],
    [2,1,0,"Which Canadian city is home to the CN Tower and the Rogers Centre?","Toronto",["Winnipeg","Whitehorse","Trois-Rivières"],"Both landmarks stand close to Lake Ontario."],
    [2,2,0,"Which Canadian capital city stands across a river from Gatineau?","Ottawa",["Charlottetown","Lloydminster","Trois-Rivières"],"Bridges connect Ontario and Quebec across the Ottawa River."],
    [2,3,0,"Which Alberta city hosts K-Days and is home to the Oilers?","Edmonton",["Winnipeg","Ottawa","Lloydminster"],"K-Days is held in the provincial capital of Alberta."],
    [2,4,0,"Which city on the Red and Assiniboine rivers has a market at The Forks?","Winnipeg",["Charlottetown","Edmonton","Regina"],"The Forks stands at the rivers’ meeting point."],
    [2,5,0,"Which Nova Scotia capital has a star-shaped Citadel overlooking its harbour?","Halifax",["Trois-Rivières","Lloydminster","Winnipeg"],"A hilltop fort helped protect the harbour."],
    [2,6,0,"Which city on Vancouver Island is the capital of British Columbia?","Victoria",["Nanaimo","Courtenay","Duncan"],"The provincial legislature overlooks the Inner Harbour."],
    [2,7,0,"Which city, known for its annual international jazz festival, takes its name from Mount Royal?","Montreal",["Saint John","Calgary","Victoria"],"Its French name is Montréal."],
    [2,8,0,"Which Saskatchewan capital was once called Pile of Bones in English?","Regina",["St. John’s","Saint John","Montreal"],"Its present name means queen in Latin."],
    [2,9,0,"Which city on the Bow River hosted Canada’s first Winter Olympics in 1988?","Calgary",["Thunder Bay","Toronto","Victoria"],"It lies east of the Rocky Mountains."],
    [2,10,0,"What Newfoundland and Labrador capital has colourful row houses and Signal Hill?","St. John’s",["Charlottetown","Toronto","Thunder Bay"],"Saint John, without the final s, is in New Brunswick."],
    [2,11,1,"Which city became the capital of Nunavut when the territory was created in 1999?","Iqaluit",["Kingston","Regina","Toronto"],"The city was formerly called Frobisher Bay."],
    [2,12,1,"Which Yukon capital takes its name from the foaming crests of former river rapids?","Whitehorse",["Charlottetown","Ottawa","Saint John"],"The rapids were compared to the manes of white horses."],
    [2,13,1,"Which Ontario city stands where Lake Ontario flows into the St. Lawrence, near the Thousand Islands?","Kingston",["Halifax","Trois-Rivières","Regina"],"The Rideau Canal ends here at Lake Ontario."],
    [2,14,1,"Which Canadian city gave its name to the famous 1864 conference held on Prince Edward Island?","Charlottetown",["Saint John","Whitehorse","Trois-Rivières"],"The gathering helped set Confederation in motion."],
    [2,15,1,"Which Quebec city at the mouth of the Saint-Maurice River has a name meaning three rivers?","Trois-Rivières",["Ottawa","Iqaluit","Winnipeg"],"Islands divide the river near its mouth."],
    [2,16,1,"Which Canadian capital on Great Slave Lake gets its English name from a translation of the name of a local Dene people?","Yellowknife",["Whitehorse","Iqaluit","Inuvik"],"It became the capital of the Northwest Territories in 1967."],
    [2,17,1,"What Labrador town is paired with Happy Valley and named for a nearby bay?","Goose Bay",["North Bay","Thunder Bay","Glace Bay"],"The combined town is Happy Valley–Goose Bay."],
    [2,18,1,"Which Canadian city is split by the Alberta–Saskatchewan boundary?","Lloydminster",["St. John’s","Victoria","Winnipeg"],"The provincial boundary runs down 50th Avenue."],
    [2,19,1,"Which New Brunswick port city is known for the Reversing Falls Rapids?","Saint John",["Iqaluit","Lloydminster","Ottawa"],"Tides in the Bay of Fundy change the river flow."],
    [2,20,1,"Which port on Lake Superior resulted from the amalgamation of Fort William and Port Arthur in 1970?","Thunder Bay",["Regina","Saint John","Trois-Rivières"],"Its name comes from a large bay on the lake."],
    [2,21,2,"Which island in Lake Huron is the world’s largest freshwater lake island?","Manitoulin Island",["Pelee Island","Wolfe Island","Anticosti Island"],"It contains lakes that themselves contain islands."],
    [2,22,2,"Which Arctic island is shared by Nunavut and the Northwest Territories and is Canada’s second largest?","Victoria Island",["Banks Island","Ellesmere Island","Devon Island"],"Only Baffin Island is larger among Canadian islands."],
    [2,23,2,"What archipelago off British Columbia was known in English as the Queen Charlotte Islands until 2010?","Haida Gwaii",["Gulf Islands","Magdalen Islands","Belcher Islands"],"Its name is often translated as Islands of the People."],
    [2,24,2,"Which Ontario city on the St. Marys River shares its name with a city in Michigan?","Sault Ste. Marie",["Windsor","Sarnia","Brockville"],"The river links lakes Superior and Huron."],
    [2,25,2,"Which Prince Edward Island community gives its name to the ferry crossing to Caribou, Nova Scotia?","Wood Islands",["Souris","Borden-Carleton","Tignish"],"The ferry crosses the Northumberland Strait."],
    [2,26,2,"Which strait links the Gulf of St. Lawrence to the Labrador Sea between Labrador and Newfoundland?","Strait of Belle Isle",["Cabot Strait","Strait of Canso","Northumberland Strait"],"It lies north of Newfoundland’s Great Northern Peninsula."],
    [2,27,2,"Which northern national park contains Mount Logan, Canada’s highest point?","Kluane",["Auyuittuq","Nahanni","Ivvavik"],"The peak is in the St. Elias Mountains of Yukon."],
    [2,28,2,"What modern Nunavut community was formerly known in English as Cape Dorset?","Kinngait",["Arviat","Kugluktuk","Pangnirtung"],"The community is renowned for Inuit printmaking."],
    [2,29,2,"What Quebec peninsula lies between the St. Lawrence estuary and Chaleur Bay?","Gaspé Peninsula",["Avalon Peninsula","Bruce Peninsula","Burin Peninsula"],"Percé Rock lies off its eastern end."],
    [2,30,2,"Which point on Ellesmere Island is the northernmost point of land in Canada?","Cape Columbia",["Cape Spear","Point Pelee","Cape Chidley"],"It lies in Nunavut near the Arctic Ocean."],
    [3,1,0,"Which dam-building rodent has a broad flat tail and orange front teeth?","Beaver",["Muskrat","Capybara","Marmot"],"Iron compounds give its enamel an orange colour."],
    [3,2,0,"Which flightless bird incubates an egg on the male’s feet through the Antarctic winter?","Emperor penguin",["Kiwi","Okapi","Seahorse"],"A fold of skin keeps the egg warm."],
    [3,3,0,"Which striped big cat is the largest living member of the cat family?","Tiger",["Emperor penguin","Elephant","Southern cassowary"],"Each animal has a distinct stripe pattern."],
    [3,4,0,"Which marine mammal floats on its back and often cracks open shellfish with rocks?","Sea otter",["Octopus","Koala","Okapi"],"Some individuals keep a favourite stone."],
    [3,5,0,"Which insect produces honey from nectar and uses a waggle dance to signal food sources?","Honeybee",["Virginia opossum","Echidna","Pufferfish"],"The dance conveys direction and distance."],
    [3,6,0,"Which eight-armed mollusc can release a cloud of ink and change its skin colour?","Octopus",["Okapi","Leatherback turtle","Nautilus"],"Special skin cells produce fast colour changes."],
    [3,7,0,"Which North American marsupial is known for playing dead?","Virginia opossum",["Tuatara","Leatherback turtle","Narwhal"],"The apparent death can be an involuntary response."],
    [3,8,0,"What Australian mammal eats mostly eucalyptus leaves and carries its young in a pouch?","Koala",["Octopus","Honeybee","Pufferfish"],"It is a tree-dwelling marsupial."],
    [3,9,0,"Which large land mammal uses an elongated nose and upper lip as a trunk?","Elephant",["Tiger","Narwhal","Beaver"],"The trunk is also used for smelling and touching."],
    [3,10,0,"Which spotted cat is famous for very high sprint speeds on land?","Cheetah",["Kiwi","Tiger","Virginia opossum"],"Its long tail helps it turn during a chase."],
    [3,11,1,"Which Arctic whale’s long spiral tusk is actually a tooth?","Narwhal",["Elephant","Southern cassowary","Tiger"],"It most often grows from the left upper jaw of a male."],
    [3,12,1,"Which mammal with a ducklike bill lays eggs and senses electrical signals in water?","Platypus",["Tuatara","Honeybee","Pistol shrimp"],"It belongs to the egg-laying monotremes."],
    [3,13,1,"What Mexican amphibian often keeps its feathery external gills into adulthood?","Axolotl",["Bullfrog","Cane toad","Tree frog"],"Retention of juvenile traits into adulthood is called paedomorphosis."],
    [3,14,1,"Which fish can inflate its body into a ball to discourage predators?","Pufferfish",["Virginia opossum","Hummingbird","Sea otter"],"It rapidly takes in water."],
    [3,15,1,"Which animal is the only living member of the giraffe family besides giraffes?","Okapi",["Pufferfish","Sperm whale","Narwhal"],"This forest mammal has striped legs."],
    [3,16,1,"Which bird can hover and fly backwards while feeding on nectar?","Hummingbird",["Beaver","Nautilus","Narwhal"],"Its wings generate lift on both strokes."],
    [3,17,1,"Which marine fish is known for the male carrying embryos in a brood pouch and giving birth?","Seahorse",["Okapi","Beaver","Sperm whale"],"The female transfers eggs into the pouch."],
    [3,18,1,"Which group of mammals can sustain powered flight by flapping their wings?","Bats",["Flying squirrels","Sugar gliders","Colugos"],"Elongated fingers support their wing membranes."],
    [3,19,1,"Which large marine reptile can travel to cold Canadian waters and eats jellyfish, with a leathery shell instead of hard plates?","Leatherback turtle",["Octopus","Emperor penguin","Nautilus"],"Its shell has seven lengthwise ridges."],
    [3,20,1,"Which tailless New Zealand bird has nostrils near the end of its long bill?","Kiwi",["Kākāpō","Kea","Takahē"],"It uses smell to find underground food."],
    [3,21,2,"What spiny monotreme is sometimes called a spiny anteater?","Echidna",["Elephant","Axolotl","Honeybee"],"Its sticky tongue captures small invertebrates."],
    [3,22,2,"What large South American rodent is known for webbed toes and a semiaquatic lifestyle?","Capybara",["Sperm whale","Tardigrade","Pufferfish"],"It is the largest living rodent."],
    [3,23,2,"Which surviving reptile lineage from New Zealand is the sister group to lizards and snakes?","Tuatara",["Southern cassowary","Sea otter","Honeybee"],"It is the sole surviving lineage of the order Rhynchocephalia."],
    [3,24,2,"Which small marine crustacean is famous for the snapping claw that creates a collapsing bubble?","Pistol shrimp",["Kiwi","Octopus","Sperm whale"],"The collapse is an example of cavitation."],
    [3,25,2,"Which animal group has stinging cells called cnidocytes and includes corals?","Cnidarians",["Echinoderms","Annelids","Arthropods"],"The same group includes sea anemones and jellyfish."],
    [3,26,2,"Which deep-diving toothed whale has a large organ filled with spermaceti in its head?","Sperm whale",["Orca","Fin whale","Humpback whale"],"The organ plays a role in producing and directing sound."],
    [3,27,2,"Which bird has a large casque above its beak, blue neck and powerful legs in the forests of New Guinea and northeastern Australia?","Southern cassowary",["Emperor penguin","Seahorse","Okapi"],"It disperses the seeds of rainforest fruits."],
    [3,28,2,"What microscopic eight-legged animal can enter a dehydrated state known as a tun?","Tardigrade",["Capybara","Seahorse","Southern cassowary"],"Water bear is another name for this animal."],
    [3,29,2,"Which cephalopod has a chambered external shell and adjusts its buoyancy with a siphuncle?","Nautilus",["Hummingbird","Cheetah","Seahorse"],"The siphuncle runs through the shell chambers."],
    [3,30,2,"Which egg-laying Australian bird builds a mound and uses heat from decaying vegetation to incubate its eggs?","Australian brush-turkey",["Emu","Cockatiel","Kookaburra"],"The male regulates the temperature by moving material on the mound."],
    [4,1,0,"Add 46 and 29 in your head.","75",["85","70","76"],"Add 30, then subtract one from 76."],
    [4,2,0,"A team starts with 100 points and loses 17. What is its new score?","83",["82","93","88"],"Subtract 17 from 100."],
    [4,3,0,"What is the product of 7 and 12?","84",["94","81","74"],"Multiply 7 by 10, then add 14."],
    [4,4,0,"48 cards are shared equally among 6 teams. How many does each get?","8",["6","7","9"],"Check by multiplying 8 by 6."],
    [4,5,0,"Calculate 21 + 4 × 6.","45",["48","47","40"],"Do the product first. 4 × 6 is 24."],
    [4,6,0,"How many minutes are in 2 hours and 15 minutes?","135",["130","120","140"],"Multiply 2 by 60 and add 15."],
    [4,7,0,"Add 53 and 32 in your head.","85",["88","87","83"],"Add 33, then subtract one from 86."],
    [4,8,0,"A team starts with 120 points and loses 19. What is its new score?","101",["96","98","104"],"Subtract 19 from 120."],
    [4,9,0,"What is the product of 8 and 12?","96",["99","101","106"],"Multiply 8 by 10, then add 16."],
    [4,10,0,"63 cards are shared equally among 7 teams. How many does each get?","9",["10","11","6"],"Check by multiplying 9 by 7."],
    [4,11,0,"Calculate 25 + 5 × 6.","55",["60","56","52"],"Do the product first. 5 × 6 is 30."],
    [4,12,0,"How many minutes are in 3 hours and 20 minutes?","200",["185","250","205"],"Multiply 3 by 60 and add 20."],
    [4,13,0,"Add 60 and 35 in your head.","95",["98","96","85"],"Add 36, then subtract one from 96."],
    [4,14,0,"A team starts with 140 points and loses 21. What is its new score?","119",["116","118","124"],"Subtract 21 from 140."],
    [4,15,0,"What is the product of 9 and 12?","108",["111","107","110"],"Multiply 9 by 10, then add 18."],
    [4,16,0,"80 cards are shared equally among 8 teams. How many does each get?","10",["15","8","9"],"Check by multiplying 10 by 8."],
    [4,17,0,"Calculate 29 + 6 × 6.","65",["70","67","68"],"Do the product first. 6 × 6 is 36."],
    [4,18,0,"How many minutes are in 4 hours and 25 minutes?","265",["275","255","250"],"Multiply 4 by 60 and add 25."],
    [4,19,0,"Add 67 and 38 in your head.","105",["110","104","107"],"Add 39, then subtract one from 106."],
    [4,20,0,"A team starts with 160 points and loses 23. What is its new score?","137",["132","140","147"],"Subtract 23 from 160."],
    [4,21,0,"What is the product of 10 and 12?","120",["110","123","117"],"Multiply 10 by 10, then add 20."],
    [4,22,0,"99 cards are shared equally among 9 teams. How many does each get?","11",["1","9","8"],"Check by multiplying 11 by 9."],
    [4,23,0,"Calculate 33 + 7 × 6.","75",["76","70","73"],"Do the product first. 7 × 6 is 42."],
    [4,24,0,"How many minutes are in 5 hours and 30 minutes?","330",["315","325","355"],"Multiply 5 by 60 and add 30."],
    [4,25,0,"Add 74 and 41 in your head.","115",["113","120","105"],"Add 42, then subtract one from 116."],
    [4,26,0,"A team starts with 180 points and loses 25. What is its new score?","155",["157","165","153"],"Subtract 25 from 180."],
    [4,27,0,"What is the product of 11 and 12?","132",["133","137","142"],"Multiply 11 by 10, then add 22."],
    [4,28,0,"120 cards are shared equally among 10 teams. How many does each get?","12",["22","15","2"],"Check by multiplying 12 by 10."],
    [4,29,0,"Calculate 37 + 8 × 6.","85",["75","95","87"],"Do the product first. 8 × 6 is 48."],
    [4,30,0,"How many minutes are in 6 hours and 35 minutes?","395",["370","345","390"],"Multiply 6 by 60 and add 35."],
    [4,31,0,"Add 81 and 44 in your head.","125",["120","123","127"],"Add 45, then subtract one from 126."],
    [4,32,0,"A team starts with 200 points and loses 27. What is its new score?","173",["172","178","175"],"Subtract 27 from 200."],
    [4,33,0,"What is the product of 12 and 12?","144",["142","134","143"],"Multiply 12 by 10, then add 24."],
    [4,34,0,"143 cards are shared equally among 11 teams. How many does each get?","13",["18","8","16"],"Check by multiplying 13 by 11."],
    [4,35,0,"Calculate 41 + 9 × 6.","95",["92","93","105"],"Do the product first. 9 × 6 is 54."],
    [4,36,0,"How many minutes are in 7 hours and 40 minutes?","460",["470","465","445"],"Multiply 7 by 60 and add 40."],
    [4,37,1,"What is 25 times 24?","600",["350","575","475"],"Divide 24 by 4 and multiply by 100."],
    [4,38,1,"Calculate 31² − 29² mentally.","120",["114","116","126"],"The difference of squares equals 2 × 60."],
    [4,39,1,"If 3x + 5 = 44, what is x?","13",["14","8","11"],"Subtract 5, then divide 39 by 3."],
    [4,40,1,"What is the mean of 38, 49 and 51?","46",["43","49","47"],"The three deviations from 46 add to zero."],
    [4,41,1,"A train covers 180 km in 2.5 hours. How many kilometres per hour does it average?","72",["64","60","52"],"Multiply the distance by 2, then divide by 5."],
    [4,42,1,"What is 15 squared?","225",["245","195","235"],"Compute 15 × 10 plus 15 × 5."],
    [4,43,1,"What is 25 times 28?","700",["750","825","650"],"Divide 28 by 4 and multiply by 100."],
    [4,44,1,"Calculate 33² − 31² mentally.","128",["122","132","138"],"The difference of squares equals 2 × 64."],
    [4,45,1,"If 3x + 6 = 51, what is x?","15",["13","20","5"],"Subtract 6, then divide 45 by 3."],
    [4,46,1,"What is the mean of 45, 56 and 58?","53",["56","51","58"],"The three deviations from 53 add to zero."],
    [4,47,1,"A train covers 210 km in 2.5 hours. How many kilometres per hour does it average?","84",["80","124","44"],"Multiply the distance by 2, then divide by 5."],
    [4,48,1,"What is 16 squared?","256",["246","236","156"],"Compute 16 × 10 plus 16 × 6."],
    [4,49,1,"What is 25 times 32?","800",["1050","825","550"],"Divide 32 by 4 and multiply by 100."],
    [4,50,1,"Calculate 35² − 33² mentally.","136",["138","116","142"],"The difference of squares equals 2 × 68."],
    [4,51,1,"If 3x + 7 = 58, what is x?","17",["20","12","14"],"Subtract 7, then divide 51 by 3."],
    [4,52,1,"What is the mean of 52, 63 and 65?","60",["57","55","63"],"The three deviations from 60 add to zero."],
    [4,53,1,"A train covers 240 km in 2.5 hours. How many kilometres per hour does it average?","96",["92","76","136"],"Multiply the distance by 2, then divide by 5."],
    [4,54,1,"What is 17 squared?","289",["269","189","389"],"Compute 17 × 10 plus 17 × 7."],
    [4,55,1,"What is 25 times 36?","900",["650","875","950"],"Divide 36 by 4 and multiply by 100."],
    [4,56,1,"Calculate 37² − 35² mentally.","144",["124","134","142"],"The difference of squares equals 2 × 72."],
    [4,57,1,"If 3x + 8 = 65, what is x?","19",["9","29","16"],"Subtract 8, then divide 57 by 3."],
    [4,58,1,"What is the mean of 59, 70 and 72?","67",["65","70","64"],"The three deviations from 67 add to zero."],
    [4,59,1,"A train covers 270 km in 2.5 hours. How many kilometres per hour does it average?","108",["120","148","100"],"Multiply the distance by 2, then divide by 5."],
    [4,60,1,"What is 18 squared?","324",["374","304","224"],"Compute 18 × 10 plus 18 × 8."],
    [4,61,1,"What is 25 times 40?","1000",["750","875","1050"],"Divide 40 by 4 and multiply by 100."],
    [4,62,1,"Calculate 39² − 37² mentally.","152",["158","132","172"],"The difference of squares equals 2 × 76."],
    [4,63,1,"If 3x + 9 = 72, what is x?","21",["26","22","18"],"Subtract 9, then divide 63 by 3."],
    [4,64,1,"What is the mean of 66, 77 and 79?","74",["72","73","71"],"The three deviations from 74 add to zero."],
    [4,65,1,"A train covers 300 km in 2.5 hours. How many kilometres per hour does it average?","120",["132","112","160"],"Multiply the distance by 2, then divide by 5."],
    [4,66,1,"What is 19 squared?","361",["261","411","311"],"Compute 19 × 10 plus 19 × 9."],
    [4,67,1,"What is 25 times 44?","1100",["1150","1075","850"],"Divide 44 by 4 and multiply by 100."],
    [4,68,1,"Calculate 41² − 39² mentally.","160",["140","164","162"],"The difference of squares equals 2 × 80."],
    [4,69,1,"If 3x + 10 = 79, what is x?","23",["13","26","28"],"Subtract 10, then divide 69 by 3."],
    [4,70,1,"What is the mean of 73, 84 and 86?","81",["91","86","79"],"The three deviations from 81 add to zero."],
    [4,71,1,"A train covers 330 km in 2.5 hours. How many kilometres per hour does it average?","132",["136","112","92"],"Multiply the distance by 2, then divide by 5."],
    [4,72,1,"What is 20 squared?","400",["450","390","300"],"Compute 20 × 10 plus 20 × 10."],
    [4,73,2,"Find the product of 97 and 103 mentally.","9991",["9982","9973","10000"],"Use a difference of squares. 100² − 3² = 10000 − 9."],
    [4,74,2,"How many distinct pairs can be formed from 19 players?","171",["180","174","177"],"Divide 19 × 18 by two to count each pair once."],
    [4,75,2,"What is the sum of all integers from 1 through 24, inclusive?","300",["318","330","294"],"Use n(n + 1)/2 with n = 24."],
    [4,76,2,"If 2 raised to power n equals 128, what is n?","7",["5","9","6"],"2 to the power of 6 is 64. Doubling adds one to the exponent."],
    [4,77,2,"Find the positive square root of 1024.","32",["27","22","35"],"32 × 32 = 1024."],
    [4,78,2,"How many multiples of 7 are strictly between 7 and 112?","14",["24","19","4"],"The multipliers run from 2 through 15, inclusive."],
    [4,79,2,"Find the product of 102 and 108 mentally.","11016",["10971","10998","10926"],"Use a difference of squares. 105² − 3² = 11025 − 9."],
    [4,80,2,"How many distinct pairs can be formed from 21 players?","210",["201","207","195"],"Divide 21 × 20 by two to count each pair once."],
    [4,81,2,"What is the sum of all integers from 1 through 26, inclusive?","351",["339","363","345"],"Use n(n + 1)/2 with n = 26."],
    [4,82,2,"If 2 raised to power n equals 256, what is n?","8",["9","7","3"],"2 to the power of 7 is 128. Doubling adds one to the exponent."],
    [4,83,2,"Find the positive square root of 1225.","35",["34","40","30"],"35 × 35 = 1225."],
    [4,84,2,"How many multiples of 7 are strictly between 14 and 126?","15",["14","5","17"],"The multipliers run from 3 through 17, inclusive."],
    [4,85,2,"Find the product of 107 and 113 mentally.","12091",["12181","12118","12073"],"Use a difference of squares. 110² − 3² = 12100 − 9."],
    [4,86,2,"How many distinct pairs can be formed from 23 players?","253",["259","256","238"],"Divide 23 × 22 by two to count each pair once."],
    [4,87,2,"What is the sum of all integers from 1 through 28, inclusive?","406",["400","388","418"],"Use n(n + 1)/2 with n = 28."],
    [4,88,2,"If 2 raised to power n equals 512, what is n?","9",["11","12","14"],"2 to the power of 8 is 256. Doubling adds one to the exponent."],
    [4,89,2,"Find the positive square root of 1444.","38",["43","48","37"],"38 × 38 = 1444."],
    [4,90,2,"How many multiples of 7 are strictly between 21 and 140?","16",["6","13","15"],"The multipliers run from 4 through 19, inclusive."],
    [4,91,2,"Find the product of 112 and 118 mentally.","13216",["13198","13171","13306"],"Use a difference of squares. 115² − 3² = 13225 − 9."],
    [4,92,2,"How many distinct pairs can be formed from 25 players?","300",["315","285","297"],"Divide 25 × 24 by two to count each pair once."],
    [4,93,2,"What is the sum of all integers from 1 through 30, inclusive?","465",["525","459","447"],"Use n(n + 1)/2 with n = 30."],
    [4,94,2,"If 2 raised to power n equals 1024, what is n?","10",["5","7","12"],"2 to the power of 9 is 512. Doubling adds one to the exponent."],
    [4,95,2,"Find the positive square root of 1681.","41",["40","36","42"],"41 × 41 = 1681."],
    [4,96,2,"How many multiples of 7 are strictly between 28 and 154?","17",["18","7","27"],"The multipliers run from 5 through 21, inclusive."],
    [4,97,2,"Find the product of 117 and 123 mentally.","14391",["14409","14382","14373"],"Use a difference of squares. 120² − 3² = 14400 − 9."],
    [4,98,2,"How many distinct pairs can be formed from 27 players?","351",["336","354","345"],"Divide 27 × 26 by two to count each pair once."],
    [4,99,2,"What is the sum of all integers from 1 through 32, inclusive?","528",["468","588","546"],"Use n(n + 1)/2 with n = 32."],
    [4,100,2,"If 2 raised to power n equals 2048, what is n?","11",["16","13","6"],"2 to the power of 10 is 1024. Doubling adds one to the exponent."],
    [4,101,2,"Find the positive square root of 1936.","44",["39","47","41"],"44 × 44 = 1936."],
    [4,102,2,"How many multiples of 7 are strictly between 35 and 168?","18",["19","28","23"],"The multipliers run from 6 through 23, inclusive."],
    [4,103,2,"Find the product of 122 and 128 mentally.","15616",["15589","15643","15598"],"Use a difference of squares. 125² − 3² = 15625 − 9."],
    [4,104,2,"How many distinct pairs can be formed from 29 players?","406",["409","436","412"],"Divide 29 × 28 by two to count each pair once."],
    [4,105,2,"What is the sum of all integers from 1 through 34, inclusive?","595",["607","577","625"],"Use n(n + 1)/2 with n = 34."],
    [4,106,2,"If 2 raised to power n equals 4096, what is n?","12",["7","9","11"],"2 to the power of 11 is 2048. Doubling adds one to the exponent."],
    [4,107,2,"Find the positive square root of 2209.","47",["42","50","57"],"47 × 47 = 2209."],
    [4,108,2,"How many multiples of 7 are strictly between 42 and 182?","19",["9","20","14"],"The multipliers run from 7 through 25, inclusive."],
    [5,1,0,"In which year did the first four provinces form the Dominion of Canada?","1867",["1774","1815","1929"],"The union took effect on July 1."],
    [5,2,0,"What city has been Canada’s federal capital since Confederation?","Ottawa",["Toronto","Quebec City","Kingston"],"Queen Victoria chose it as the Province of Canada’s capital in 1857."],
    [5,3,0,"What elected chamber of Canada’s Parliament is traditionally decorated in green?","House of Commons",["Senate","Supreme Court","Privy Council"],"Members of Parliament represent electoral districts."],
    [5,4,0,"What title does the head of a Canadian provincial government normally hold?","Premier",["Chief justice","Lieutenant governor","Mayor"],"The premier leads the provincial cabinet."],
    [5,5,0,"Which province became Canada’s tenth in 1949?","Newfoundland and Labrador",["British Columbia","Alberta","Prince Edward Island"],"Its name at Confederation was Newfoundland."],
    [5,6,0,"Who led Canada’s first federal cabinet after Confederation?","John A. Macdonald",["Wilfrid Laurier","George Brown","John Abbott"],"He was the first prime minister of Canada."],
    [5,7,0,"Which territory was carved out of the Northwest Territories on April 1, 1999?","Nunavut",["Yukon","Labrador","Manitoba"],"Its name means our land in Inuktitut."],
    [5,8,0,"Which national holiday on July 1 used to be called Dominion Day?","Canada Day",["Victoria Day","Labour Day","Remembrance Day"],"The holiday was renamed in 1982."],
    [5,9,0,"Which appointed chamber of Canada’s Parliament is known as the Red Chamber?","Senate",["House of Commons","Provincial legislature","Federal Court"],"Senators review and can propose legislation."],
    [5,10,0,"Which province was the first to join the original four after Confederation, in 1870?","Manitoba",["Saskatchewan","British Columbia","Alberta"],"The Manitoba Act created Canada’s fifth province."],
    [5,11,1,"Which year saw the maple leaf flag first raised on Parliament Hill?","1965",["1867","1905","1929"],"Its first official raising took place on February 15."],
    [5,12,1,"Which year saw the first transcontinental Canadian Pacific Railway’s last spike driven at Craigellachie?","1885",["1867","1905","1965"],"Donald Smith drove the ceremonial last spike."],
    [5,13,1,"In what year did news of the Treaty of Ghent finally bring the War of 1812 to a close in North America?","1815",["1867","1965","1774"],"The Treaty of Ghent was signed in December 1814, but fighting continued into January 1815."],
    [5,14,1,"In which year did Alberta and Saskatchewan both become provinces?","1905",["1885","1867","1965"],"The two provinces were created on September 1."],
    [5,15,1,"In what year did the Constitution Act introduce the Canadian Charter of Rights and Freedoms?","1982",["1965","1885","1774"],"The Charter is Part I of that act."],
    [5,16,1,"Which Métis leader headed the Red River provisional government in 1869–70?","Louis Riel",["Gabriel Dumont","Big Bear","Poundmaker"],"The negotiations led to the Manitoba Act."],
    [5,17,1,"Which 1759 battle near Quebec City saw Wolfe and Montcalm mortally wounded?","Battle of the Plains of Abraham",["Battle of Châteauguay","Battle of Sainte-Foy","Battle of Queenston Heights"],"Both commanders died of their wounds."],
    [5,18,1,"Which province led the way in granting most women the provincial vote in 1916?","Manitoba",["Ontario","Quebec","British Columbia"],"Saskatchewan and Alberta followed the same year. Exclusions remained."],
    [5,19,1,"Which federal office represents the sovereign and normally grants royal assent in Canada?","Governor general",["Chief electoral officer","Speaker of the Senate","Prime minister"],"A deputy may also give assent."],
    [5,20,1,"Which prime minister’s government passed Canada’s first Official Languages Act in 1969?","Pierre Elliott Trudeau",["Lester Pearson","Joe Clark","Brian Mulroney"],"The act recognized English and French in federal institutions."],
    [5,21,2,"Which British statute recognized the legislative autonomy of Canada and other dominions in 1931?","Statute of Westminster",["Act of Union","Quebec Act","Canada Act"],"Canada retained a separate arrangement for amending core constitutional legislation."],
    [5,22,2,"Which report following the 1837–38 rebellions recommended responsible government and union of the Canadas?","Durham Report",["Rowell–Sirois Report","Massey Report","Balfour Declaration"],"Its proposals included the assimilation of French Canadians."],
    [5,23,2,"In what year did the Quebec Act extend the province’s boundaries and recognize French civil law in private matters?","1774",["1982","1929","1885"],"It also guaranteed the exercise of the Catholic religion."],
    [5,24,2,"Which 1864 gathering adopted the 72 Resolutions that shaped Confederation?","Quebec Conference",["London Conference","Charlottetown Conference","Imperial Conference"],"It followed the Charlottetown meeting."],
    [5,25,2,"Which constitutional convention requires a Canadian cabinet to retain the support of the elected chamber?","Confidence convention",["Royal assent","Parliamentary privilege","Judicial review"],"A loss of confidence normally leads to resignation or a request for dissolution."],
    [5,26,2,"Which pair of reformers led the responsible government formed in the Province of Canada in 1848?","LaFontaine and Baldwin",["Macdonald and Cartier","Brown and Galt","Mackenzie and Papineau"],"Their partnership bridged Canada East and Canada West."],
    [5,27,2,"In what year did the Persons Case ruling by the Judicial Committee of the Privy Council open Senate eligibility to women?","1929",["1815","1885","1965"],"The ruling reversed an earlier Supreme Court decision."],
    [5,28,2,"Which governor general refused Mackenzie King’s request to dissolve Parliament in 1926?","Lord Byng",["Lord Durham","Lord Minto","Lord Aberdeen"],"This episode is known as the King–Byng affair."],
    [5,29,2,"Which section of the Canadian Charter permits a declaration overriding certain Charter rights for up to five years at a time?","Section 33",["Section 1","Section 15","Section 24"],"It is often called the notwithstanding clause."],
    [5,30,2,"In Canada, which act established the provinces of Upper and Lower Canada in 1791?","Constitutional Act",["Act of Union","Quebec Act","British North America Act"],"It divided the old Province of Quebec."],
    [6,1,0,"Which keyboard instrument uses small hammers to strike its strings?","Piano",["Cello","Violin","Guitar"],"A harpsichord plucks its strings instead."],
    [6,2,0,"Which smallest standard orchestral string instrument usually plays the highest notes?","Violin",["Saxophone","Flute","Guitar"],"Its strings are tuned G, D, A and E."],
    [6,3,0,"Which brass instrument changes pitch mainly by moving a long slide?","Trombone",["Flute","Harp","Cello"],"Moving the slide changes the length of the air column."],
    [6,4,0,"Which woodwind is held sideways and played by blowing across a hole, without a reed?","Flute",["Violin","Cello","Guitar"],"A piccolo is a smaller, higher relative."],
    [6,5,0,"Which large instrument stands on the floor between a seated string player’s knees?","Cello",["Trombone","Saxophone","Trumpet"],"It sounds an octave below the viola."],
    [6,6,0,"Which brass instrument has three valves in its standard form and was played by Louis Armstrong?","Trumpet",["Piano","Harp","Guitar"],"Armstrong became a celebrated jazz soloist."],
    [6,7,0,"Which instrument has foot pedals, dozens of strings and a triangular frame?","Harp",["Violin","Tambourine","Guitar"],"Pedals can change the pitch of groups of strings."],
    [6,8,0,"Which common concert band woodwind has a curved metal body, a single reed and a flared bell?","Saxophone",["Trombone","Flute","Trumpet"],"Its sound comes from a vibrating reed."],
    [6,9,0,"Which instrument with six strings is commonly played by strumming chords using a pick?","Guitar",["Cello","Piano","Violin"],"Standard tuning starts with low E."],
    [6,10,0,"Which small handheld percussion instrument has pairs of metal jingles around a frame?","Tambourine",["Saxophone","Harp","Trombone"],"It can be shaken or struck."],
    [6,11,1,"What Italian marking tells a performer to get gradually louder?","Crescendo",["A tempo","Largo","Legato"],"The opposite is diminuendo."],
    [6,12,1,"Which term means playing notes in a smooth, connected way?","Legato",["Staccato","Crescendo","A tempo"],"Adjacent notes flow together."],
    [6,13,1,"What term asks a musician to play short, detached notes?","Staccato",["A tempo","Crescendo","Largo"],"It is often marked with dots."],
    [6,14,1,"What term describes a return to the original speed following a tempo change?","A tempo",["Staccato","Crescendo","Largo"],"Tempo means the speed of the music."],
    [6,15,1,"Which Italian tempo marking means slow and stately and literally means broad?","Largo",["Legato","A tempo","Crescendo"],"It is generally slower than andante."],
    [6,16,1,"Which composer turned four violin concertos into The Four Seasons?","Antonio Vivaldi",["Pyotr Ilyich Tchaikovsky","Oscar Peterson","Jean Sibelius"],"Each concerto represents one season."],
    [6,17,1,"Who composed the ballet scores for Swan Lake and The Nutcracker?","Pyotr Ilyich Tchaikovsky",["Oscar Peterson","Benjamin Britten","Hector Berlioz"],"His other ballets include The Sleeping Beauty."],
    [6,18,1,"Whose Ninth Symphony sets Schiller’s Ode to Joy in its choral finale?","Ludwig van Beethoven",["Oscar Peterson","Calixa Lavallée","Benjamin Britten"],"The final movement features vocal soloists and choir."],
    [6,19,1,"Which composer wrote the music for O Canada, first performed in Quebec City in 1880?","Calixa Lavallée",["Jean Sibelius","Antonio Vivaldi","Ludwig van Beethoven"],"Adolphe-Basile Routhier wrote the original French text."],
    [6,20,1,"Who composed The Magic Flute and The Marriage of Figaro?","Wolfgang Amadeus Mozart",["Calixa Lavallée","Igor Stravinsky","Jean Sibelius"],"Both works are operas."],
    [6,21,2,"Which French composer used a recurring idée fixe in Symphonie fantastique?","Hector Berlioz",["Johann Sebastian Bach","Frédéric Chopin","Jean Sibelius"],"The recurring melody represents the beloved."],
    [6,22,2,"Whose Goldberg Variations did Canadian pianist Glenn Gould record in both 1955 and 1981?","Johann Sebastian Bach",["Wolfgang Amadeus Mozart","Antonio Vivaldi","Oscar Peterson"],"An opening aria frames thirty variations."],
    [6,23,2,"Which composer’s ballet The Rite of Spring premiered in Paris in 1913?","Igor Stravinsky",["Antonio Vivaldi","Johann Sebastian Bach","Ludwig van Beethoven"],"The score features striking changes of metre."],
    [6,24,2,"Which jazz pianist from Montreal wrote the Canadiana Suite?","Oscar Peterson",["Calixa Lavallée","Antonio Vivaldi","Benjamin Britten"],"The movements evoke places across Canada."],
    [6,25,2,"Which composer wrote the tone poem Finlandia?","Jean Sibelius",["Johann Sebastian Bach","Wolfgang Amadeus Mozart","Pyotr Ilyich Tchaikovsky"],"Its hymn section became especially well known."],
    [6,26,2,"What interval spans exactly six semitones in equal temperament?","Tritone",["Perfect fourth","Minor sixth","Perfect fifth"],"It can be spelled as an augmented fourth or diminished fifth."],
    [6,27,2,"Which mode has the same notes as C major but takes D as its tonic?","Dorian",["Phrygian","Lydian","Mixolydian"],"Its raised sixth distinguishes it from natural minor."],
    [6,28,2,"Which term refers to a melody sounded against itself at staggered times in strict imitation?","Canon",["Cadenza","Coda","Cadence"],"A round is one form of canon."],
    [6,29,2,"Which Polish composer wrote both the Revolutionary Étude and the Minute Waltz?","Frédéric Chopin",["Antonio Vivaldi","Hector Berlioz","Igor Stravinsky"],"Both pieces are for solo piano."],
    [6,30,2,"Which composer wrote the opera Peter Grimes and the Young Person’s Guide to the Orchestra?","Benjamin Britten",["Igor Stravinsky","Ludwig van Beethoven","Oscar Peterson"],"The Guide uses a theme by Henry Purcell."],
    [7,1,0,"Which Great Lake borders Toronto and Kingston?","Lake Ontario",["Lake Titicaca","Dead Sea","Lake Michigan"],"The St. Lawrence leaves it near Kingston."],
    [7,2,0,"Which Great Lake is largest by surface area and lies north of Wisconsin?","Lake Superior",["Lake Michigan","Lake Erie","Lake Ontario"],"It is the westernmost Great Lake."],
    [7,3,0,"Which Great Lake lies entirely within the United States and touches Chicago?","Lake Michigan",["Lake Ontario","Lake Victoria","Lake Erie"],"It joins Lake Huron at the Straits of Mackinac."],
    [7,4,0,"Which of the Great Lakes has the smallest average depth and borders Cleveland?","Lake Erie",["Great Slave Lake","Lake Victoria","Lake Titicaca"],"It drains into the Niagara River."],
    [7,5,0,"Which Great Lake contains Georgian Bay?","Lake Huron",["Lake Titicaca","Lake Ontario","Lake Tanganyika"],"The Bruce Peninsula partly separates the bay from the main lake."],
    [7,6,0,"Which river runs through London, England, and passes the Houses of Parliament?","Thames",["North Saskatchewan River","Ottawa River","Paraná River"],"It reaches the North Sea."],
    [7,7,0,"What river runs through Paris and past the Eiffel Tower?","Seine",["Thames","Nelson River","Ottawa River"],"It empties into the English Channel."],
    [7,8,0,"Which African river passes through Cairo before reaching the Mediterranean?","Nile",["St. Lawrence River","Angara River","Paraná River"],"Its mouth forms a large delta."],
    [7,9,0,"What river carries water from Lake Erie to Lake Ontario over a famous waterfall?","Niagara River",["North Saskatchewan River","Thames","St. Lawrence River"],"The falls straddle the Canada–US border."],
    [7,10,0,"Which river carries Great Lakes water past Montreal and Quebec City toward the Atlantic?","St. Lawrence River",["Rhine","Ottawa River","North Saskatchewan River"],"Its gulf opens into the Atlantic."],
    [7,11,1,"Which Great Lake receives water directly from the Detroit River?","Lake Erie",["Great Slave Lake","Dead Sea","Lake Baikal"],"The Detroit River drains Lake St. Clair."],
    [7,12,1,"Which lake is shared by Peru and Bolivia high in the Andes?","Lake Titicaca",["Lake Huron","Great Slave Lake","Dead Sea"],"Its islands include the floating Uros islands."],
    [7,13,1,"Which African lake is shared by Kenya, Tanzania and Uganda?","Lake Victoria",["Lake Baikal","Lake Huron","Lake Titicaca"],"The Victoria Nile leaves it at Jinja."],
    [7,14,1,"Which Siberian lake is deeper than any other lake on Earth?","Lake Baikal",["Lake Superior","Lake Tanganyika","Lake Titicaca"],"It lies in a continental rift zone."],
    [7,15,1,"Which lake near the border of Jordan and Israel is famous for exceptionally salty water and low elevation?","Dead Sea",["Great Bear Lake","Lake Superior","Lake Michigan"],"It has no natural surface outlet."],
    [7,16,1,"Which river flows out of Great Slave Lake toward the Arctic Ocean?","Mackenzie River",["Danube","Colorado River","Slave River"],"Its delta is on the Beaufort Sea."],
    [7,17,1,"Which river runs through Vienna, Budapest and Belgrade?","Danube",["Colorado River","Ottawa River","Nile"],"Its delta is on the Black Sea."],
    [7,18,1,"Which river drains most of the central United States and flows past New Orleans?","Mississippi River",["North Saskatchewan River","Rhine","Ottawa River"],"Its tributaries include the Missouri and Ohio."],
    [7,19,1,"Which river cuts through the Grand Canyon in Arizona?","Colorado River",["North Saskatchewan River","Slave River","Seine"],"It flows southwest through a series of canyons."],
    [7,20,1,"Which river flows past Edmonton and joins its southern counterpart east of Prince Albert?","North Saskatchewan River",["St. Lawrence River","Thames","Slave River"],"The two branches form the Saskatchewan River."],
    [7,21,2,"Which river drains Lake Winnipeg into Hudson Bay through its main northern outlet?","Nelson River",["St. Lawrence River","Slave River","Danube"],"The river crosses northern Manitoba."],
    [7,22,2,"Which river forms much of the border between Ontario and Quebec and joins the St. Lawrence near Montreal?","Ottawa River",["St. Lawrence River","Nile","Blue Nile"],"Its Algonquin name is often given as Kichi Sibi."],
    [7,23,2,"Which river drains Lake Athabasca’s outflow together with the Peace River’s waters into Great Slave Lake?","Slave River",["Mackenzie River","Niagara River","St. Lawrence River"],"It ends in a broad delta."],
    [7,24,2,"Which major European river passes through Cologne on its way to the North Sea?","Rhine",["North Saskatchewan River","Slave River","Thames"],"Its lower reaches form a delta in the Netherlands."],
    [7,25,2,"Which river is Lake Baikal’s only natural outflow?","Angara River",["Nile","Mississippi River","Thames"],"It joins the Yenisei in central Siberia."],
    [7,26,2,"Which Canadian lake contains the arms named Keith, McTavish and McVicar?","Great Bear Lake",["Lake Huron","Lake Titicaca","Lake Victoria"],"The lake lies entirely within the Northwest Territories."],
    [7,27,2,"Which Canadian lake’s East Arm includes part of Thaidene Nëné National Park Reserve?","Great Slave Lake",["Dead Sea","Lake Michigan","Lake Tanganyika"],"Its East Arm contains long rocky peninsulas and islands."],
    [7,28,2,"Which African rift lake touches Burundi, Tanzania, Zambia and the Democratic Republic of the Congo?","Lake Tanganyika",["Lake Ontario","Lake Baikal","Dead Sea"],"It is the deepest lake in Africa."],
    [7,29,2,"Which South American river joins the Uruguay River to form the Río de la Plata?","Paraná River",["Nelson River","Rhine","St. Lawrence River"],"Its watershed includes parts of Brazil, Paraguay and Argentina."],
    [7,30,2,"Which river begins at Lake Tana, travels through Ethiopia and joins the White Nile at Khartoum?","Blue Nile",["North Saskatchewan River","Seine","Paraná River"],"Lake Tana is in the Ethiopian Highlands."],
    [8,1,0,"On which planet would a rover explore the red rocks of Gale Crater?","Mars",["Jupiter","Saturn","Mercury"],"Curiosity landed there in 2012."],
    [8,2,0,"Which planet’s colourful cloud bands surround the Great Red Spot?","Jupiter",["Neptune","Saturn","Mercury"],"The spot is a long-lived storm."],
    [8,3,0,"Which planet has the most prominent rings and a moon named Titan?","Saturn",["Mars","Jupiter","Venus"],"Its rings are made largely of water ice."],
    [8,4,0,"Which planet orbits the Sun once in about 88 Earth days?","Mercury",["Venus","Uranus","Mars"],"It has the shortest planetary year."],
    [8,5,0,"Which planet, second from the Sun, has a dense atmosphere and a runaway greenhouse effect?","Venus",["Mercury","Jupiter","Mars"],"Its surface is hotter than Mercury’s."],
    [8,6,0,"Which blue planet is the eighth and outermost of the eight planets?","Neptune",["Mercury","Mars","Saturn"],"It orbits beyond Uranus."],
    [8,7,0,"Which planet appears to roll on its side because its spin axis is tilted about 98 degrees?","Uranus",["Saturn","Mars","Jupiter"],"Its extreme tilt produces long seasons."],
    [8,8,0,"What star provides almost all of the daylight reaching Earth?","The Sun",["Polaris","Sirius","Vega"],"Light takes about eight minutes to reach us."],
    [8,9,0,"Which small rocky bodies are especially common in the belt between Mars and Jupiter?","Asteroids",["Pulsars","Quasars","Brown dwarfs"],"Ceres is the largest object in that belt."],
    [8,10,0,"Which object passes between Earth and the Sun during a solar eclipse?","The Moon",["Mars","Venus","Mercury"],"This alignment can happen only near new moon."],
    [8,11,1,"Which moon of Jupiter is the largest moon anywhere in the Solar System?","Ganymede",["Titan","Io","Enceladus"],"Its diameter exceeds Mercury’s."],
    [8,12,1,"Which moon of Saturn has a thick nitrogen atmosphere and lakes of liquid methane and ethane?","Titan",["Enceladus","Rhea","Iapetus"],"The Huygens probe landed there in 2005."],
    [8,13,1,"Which moon of Jupiter owes its intense volcanic activity largely to tidal heating?","Io",["Titan","Ganymede","Enceladus"],"Its orbit is influenced by Europa and Ganymede."],
    [8,14,1,"Which Jovian moon has a cracked icy exterior over a probable saltwater ocean?","Europa",["Enceladus","Titan","Iapetus"],"The surface is crisscrossed by dark lines."],
    [8,15,1,"Which moon of Neptune circles the planet in the opposite direction to its spin?","Triton",["Ganymede","Io","Miranda"],"This orbit suggests it was captured."],
    [8,16,1,"Which dwarf planet was first observed by Clyde Tombaugh in 1930?","Pluto",["Ceres","Haumea","Eris"],"Charon is its largest moon."],
    [8,17,1,"What name is given to the apparent shift of a nearby star when observed from different points along Earth’s orbit?","Parallax",["Redshift","Precession","Occultation"],"The angle can reveal how far away a star is."],
    [8,18,1,"What term describes the point on an orbit closest to the Sun?","Perihelion",["Aphelion","Apogee","Perigee"],"The point farthest away is aphelion."],
    [8,19,1,"Which apparent path of the Sun among the stars is also the plane of Earth’s orbit projected on the sky?","Ecliptic",["Celestial equator","Meridian","Horizon"],"It passes through the constellations of the zodiac."],
    [8,20,1,"What unit of distance is about 3.26 light-years?","Parsec",["Astronomical unit","Kiloparsec","Light-minute"],"One parsec corresponds to a parallax angle of one arcsecond."],
    [8,21,2,"Which icy moon ejects plumes from fractures called tiger stripes at its south pole?","Enceladus",["Triton","Iapetus","Europa"],"Cassini studied these plumes around Saturn."],
    [8,22,2,"Which moon of Saturn has a strikingly dark leading hemisphere and a pale trailing hemisphere?","Iapetus",["Ganymede","Europa","Io"],"It also has a prominent equatorial ridge."],
    [8,23,2,"Which small moon of Uranus has large cliffs and patchwork areas known as coronae?","Miranda",["Io","Triton","Titan"],"Voyager 2 imaged its unusual surface in 1986."],
    [8,24,2,"What kind of variable star provides a period–luminosity relation discovered by Henrietta Leavitt?","Cepheid",["Pulsar","T Tauri star","Brown dwarf"],"Longer periods generally correspond to higher luminosities."],
    [8,25,2,"Which stellar remnant is supported mainly by electron degeneracy pressure?","White dwarf",["Neutron star","Red giant","Protostar"],"It is the exposed core left by a low-mass star."],
    [8,26,2,"What type of compact object is a pulsar whose pulses come from a rotating magnetic beam?","Neutron star",["White dwarf","Supergiant","Quasar"],"A pulse is seen each time the beam sweeps past Earth."],
    [8,27,2,"Which boundary around a black hole marks the point beyond which light cannot escape to distant observers?","Event horizon",["Photosphere","Accretion disc","Heliopause"],"It is a causal boundary."],
    [8,28,2,"What is the name of the approximate mass limit of a stable, nonrotating white dwarf?","Chandrasekhar limit",["Roche limit","Eddington limit","Hubble radius"],"It is roughly 1.4 times the mass of the Sun."],
    [8,29,2,"What orbital resonance links Io, Europa and Ganymede so they complete roughly four, two and one orbits in the same time?","Laplace resonance",["Doppler effect","Zeeman effect","Olbers’ paradox"],"Their gravitational interactions help maintain the resonance."],
    [8,30,2,"Which point in the Sun–Earth system is the one beyond Earth around which the James Webb Space Telescope orbits?","L2",["L1","L4","L5"],"Webb follows a halo orbit around the second Lagrange point."],
    [9,1,0,"What is 25% of 40?","10",["8","13","20"],"One quarter is 25%. Divide by four."],
    [9,2,0,"Find three fifths of 30.","18",["16","23","17"],"One fifth is 6, so three fifths is 18."],
    [9,3,0,"Write 4/16 in lowest terms.","1/4",["5/12","1/8","1/2"],"Divide both parts by 4."],
    [9,4,0,"Express 0.15 as a percentage.","15%",["25%","10%","30%"],"Multiply the decimal by 100."],
    [9,5,0,"What is 1/8 plus 2/8?","3/8",["1/2","3/4","1/4"],"Add the numerators, keeping the denominator 8, and simplify."],
    [9,6,0,"A book costing 30 dollars is on sale for 10% off. How many dollars do you pay before tax?","27",["26","22","37"],"The discount is 3 dollars. Subtract it from the original price."],
    [9,7,0,"What is 25% of 60?","15",["5","25","13"],"One quarter is 25%. Divide by four."],
    [9,8,0,"Find three fifths of 45.","27",["32","26","30"],"One fifth is 9, so three fifths is 27."],
    [9,9,0,"Write 6/20 in lowest terms.","3/10",["1/5","3/5","3/20"],"Divide both parts by 2."],
    [9,10,0,"Express 0.25 as a percentage.","25%",["50%","20%","40%"],"Multiply the decimal by 100."],
    [9,11,0,"What is 1/10 plus 3/10?","2/5",["17/30","11/15","1/5"],"Add the numerators, keeping the denominator 10, and simplify."],
    [9,12,0,"A book costing 40 dollars is on sale for 10% off. How many dollars do you pay before tax?","36",["34","41","26"],"The discount is 4 dollars. Subtract it from the original price."],
    [9,13,0,"What is 25% of 80?","20",["10","25","30"],"One quarter is 25%. Divide by four."],
    [9,14,0,"Find three fifths of 60.","36",["46","31","39"],"One fifth is 12, so three fifths is 36."],
    [9,15,0,"Write 8/24 in lowest terms.","1/3",["2/3","3","1/6"],"Divide both parts by 8."],
    [9,16,0,"Express 0.35 as a percentage.","35%",["60%","10%","45%"],"Multiply the decimal by 100."],
    [9,17,0,"What is 1/12 plus 4/12?","5/12",["1/3","5/6","7/12"],"Add the numerators, keeping the denominator 12, and simplify."],
    [9,18,0,"A book costing 50 dollars is on sale for 10% off. How many dollars do you pay before tax?","45",["35","46","47"],"The discount is 5 dollars. Subtract it from the original price."],
    [9,19,0,"What is 25% of 100?","25",["22","26","28"],"One quarter is 25%. Divide by four."],
    [9,20,0,"Find three fifths of 75.","45",["44","40","43"],"One fifth is 15, so three fifths is 45."],
    [9,21,0,"Write 10/28 in lowest terms.","5/14",["14/5","3/7","2/7"],"Divide both parts by 2."],
    [9,22,0,"Express 0.45 as a percentage.","45%",["30%","35%","40%"],"Multiply the decimal by 100."],
    [9,23,0,"What is 1/14 plus 5/14?","3/7",["16/21","7/3","2/7"],"Add the numerators, keeping the denominator 14, and simplify."],
    [9,24,0,"A book costing 60 dollars is on sale for 10% off. How many dollars do you pay before tax?","54",["59","55","57"],"The discount is 6 dollars. Subtract it from the original price."],
    [9,25,0,"What is 25% of 120?","30",["20","35","40"],"One quarter is 25%. Divide by four."],
    [9,26,0,"Find three fifths of 90.","54",["59","51","49"],"One fifth is 18, so three fifths is 54."],
    [9,27,0,"Write 12/32 in lowest terms.","3/8",["8/3","3/4","1/4"],"Divide both parts by 4."],
    [9,28,0,"Express 0.55 as a percentage.","55%",["5%","45%","65%"],"Multiply the decimal by 100."],
    [9,29,0,"What is 1/16 plus 6/16?","7/16",["29/48","16/7","1/2"],"Add the numerators, keeping the denominator 16, and simplify."],
    [9,30,0,"A book costing 70 dollars is on sale for 10% off. How many dollars do you pay before tax?","63",["53","73","62"],"The discount is 7 dollars. Subtract it from the original price."],
    [9,31,0,"What is 25% of 140?","35",["37","33","34"],"One quarter is 25%. Divide by four."],
    [9,32,0,"Find three fifths of 105.","63",["62","68","73"],"One fifth is 21, so three fifths is 63."],
    [9,33,0,"Write 14/36 in lowest terms.","7/18",["7/36","18/7","4/9"],"Divide both parts by 2."],
    [9,34,0,"Express 0.65 as a percentage.","65%",["70%","50%","75%"],"Multiply the decimal by 100."],
    [9,35,0,"What is 1/18 plus 7/18?","4/9",["9/4","5/9","2/9"],"Add the numerators, keeping the denominator 18, and simplify."],
    [9,36,0,"A book costing 80 dollars is on sale for 10% off. How many dollars do you pay before tax?","72",["67","70","71"],"The discount is 8 dollars. Subtract it from the original price."],
    [9,37,1,"What is 12.5% of 40?","5",["6","4","8"],"12.5% equals one eighth. Divide by 8."],
    [9,38,1,"Simplify 1/2 + 1/3.","5/6",["7/6","6/5","5/3"],"Use 6 as the common denominator."],
    [9,39,1,"A ticket price rises from 80 to 88 dollars. What is the percentage increase?","10%",["15%","35%","20%"],"Divide the increase of 8 by 80 and multiply by 100."],
    [9,40,1,"A team answers 4 of 20 questions correctly. How many percentage points below 100% is this?","80",["95","130","55"],"Each question is worth 5 percentage points. Count the misses and multiply by five."],
    [9,41,1,"What is 2/3 multiplied by 3/5?","2/5",["3/5","17/30","5/2"],"Cancel the common factor of 3 and reduce the result."],
    [9,42,1,"What original number has 30 as 30% of its value?","100",["150","120","200"],"10% is 10, so 100% is 100."],
    [9,43,1,"What is 12.5% of 48?","6",["5","8","4"],"12.5% equals one eighth. Divide by 8."],
    [9,44,1,"Simplify 1/3 + 1/4.","7/12",["2/3","12/7","3/4"],"Use 12 as the common denominator."],
    [9,45,1,"A ticket price rises from 80 to 92 dollars. What is the percentage increase?","15%",["10%","30%","65%"],"Divide the increase of 12 by 80 and multiply by 100."],
    [9,46,1,"A team answers 5 of 20 questions correctly. How many percentage points below 100% is this?","75",["125","50","80"],"Each question is worth 5 percentage points. Count the misses and multiply by five."],
    [9,47,1,"What is 3/4 multiplied by 4/6?","1/2",["1/4","2/3","2"],"Cancel the common factor of 4 and reduce the result."],
    [9,48,1,"What original number has 45 as 30% of its value?","150",["200","50","100"],"10% is 15, so 100% is 150."],
    [9,49,1,"What is 12.5% of 56?","7",["6","8","4"],"12.5% equals one eighth. Divide by 8."],
    [9,50,1,"Simplify 1/4 + 1/5.","9/20",["37/60","9/40","20/9"],"Use 20 as the common denominator."],
    [9,51,1,"A ticket price rises from 80 to 96 dollars. What is the percentage increase?","20%",["45%","35%","10%"],"Divide the increase of 16 by 80 and multiply by 100."],
    [9,52,1,"A team answers 6 of 20 questions correctly. How many percentage points below 100% is this?","70",["65","45","95"],"Each question is worth 5 percentage points. Count the misses and multiply by five."],
    [9,53,1,"What is 4/5 multiplied by 5/7?","4/7",["5/7","7/4","19/21"],"Cancel the common factor of 5 and reduce the result."],
    [9,54,1,"What original number has 60 as 30% of its value?","200",["230","180","300"],"10% is 20, so 100% is 200."],
    [9,55,1,"What is 12.5% of 64?","8",["18","10","9"],"12.5% equals one eighth. Divide by 8."],
    [9,56,1,"Simplify 1/5 + 1/6.","11/30",["30/11","11/60","7/10"],"Use 30 as the common denominator."],
    [9,57,1,"A ticket price rises from 80 to 100 dollars. What is the percentage increase?","25%",["10%","15%","30%"],"Divide the increase of 20 by 80 and multiply by 100."],
    [9,58,1,"A team answers 7 of 20 questions correctly. How many percentage points below 100% is this?","65",["50","55","115"],"Each question is worth 5 percentage points. Count the misses and multiply by five."],
    [9,59,1,"What is 5/6 multiplied by 6/8?","5/8",["5/4","3/4","19/24"],"Cancel the common factor of 6 and reduce the result."],
    [9,60,1,"What original number has 75 as 30% of its value?","250",["150","300","240"],"10% is 25, so 100% is 250."],
    [9,61,1,"What is 12.5% of 72?","9",["8","12","14"],"12.5% equals one eighth. Divide by 8."],
    [9,62,1,"Simplify 1/6 + 1/7.","13/42",["10/21","13/21","13/84"],"Use 42 as the common denominator."],
    [9,63,1,"A ticket price rises from 80 to 104 dollars. What is the percentage increase?","30%",["5%","15%","20%"],"Divide the increase of 24 by 80 and multiply by 100."],
    [9,64,1,"A team answers 8 of 20 questions correctly. How many percentage points below 100% is this?","60",["10","45","85"],"Each question is worth 5 percentage points. Count the misses and multiply by five."],
    [9,65,1,"What is 6/7 multiplied by 7/9?","2/3",["5/6","4/3","1/3"],"Cancel the common factor of 7 and reduce the result."],
    [9,66,1,"What original number has 90 as 30% of its value?","300",["350","330","290"],"10% is 30, so 100% is 300."],
    [9,67,1,"What is 12.5% of 80?","10",["13","8","12"],"12.5% equals one eighth. Divide by 8."],
    [9,68,1,"Simplify 1/7 + 1/8.","15/56",["2/7","56/15","1/4"],"Use 56 as the common denominator."],
    [9,69,1,"A ticket price rises from 80 to 108 dollars. What is the percentage increase?","35%",["50%","45%","25%"],"Divide the increase of 28 by 80 and multiply by 100."],
    [9,70,1,"A team answers 9 of 20 questions correctly. How many percentage points below 100% is this?","55",["105","45","40"],"Each question is worth 5 percentage points. Count the misses and multiply by five."],
    [9,71,1,"What is 7/8 multiplied by 8/10?","7/10",["10/7","3/5","13/15"],"Cancel the common factor of 8 and reduce the result."],
    [9,72,1,"What original number has 105 as 30% of its value?","350",["450","380","360"],"10% is 35, so 100% is 350."],
    [9,73,2,"An index starts at 200, rises 20% and then falls 20%. What is the final value?","192",["232","152","172"],"Multiply by 1.2 and then by 0.8. The result is 96% of the starting value."],
    [9,74,2,"Compute (1/2 + 1/4) ÷ (1/2 − 1/4).","3",["1/3","10/3","6"],"Multiply top and bottom by 8. The ratio becomes 6 divided by 2."],
    [9,75,2,"After successive discounts of 20% and 25%, a jacket costs 60 dollars. What was its original price in dollars?","100",["105","75","150"],"You pay 80% of 75%, which is 60%. Divide the final price by 0.6."],
    [9,76,2,"What fraction of a tank remains if you use 1/2 of a full tank, then half of what is left?","1/4",["1/2","1/8","5/12"],"Half of 1/2 remains."],
    [9,77,2,"A rate moves from 20% to 24%. What is its relative percentage increase?","20%",["35%","70%","5%"],"Divide the 4 percentage point change by the starting rate of 20%."],
    [9,78,2,"What is the probability of drawing two red tokens without replacement from 2 red and 3 blue tokens?","1/10",["13/30","1/5","4/15"],"Multiply 2/5 by 1/4 because the first red token stays out."],
    [9,79,2,"An index starts at 300, rises 20% and then falls 20%. What is the final value?","288",["284","248","268"],"Multiply by 1.2 and then by 0.8. The result is 96% of the starting value."],
    [9,80,2,"Compute (1/3 + 1/5) ÷ (1/3 − 1/5).","4",["3","8","2"],"Multiply top and bottom by 15. The ratio becomes 8 divided by 2."],
    [9,81,2,"After successive discounts of 20% and 25%, a jacket costs 90 dollars. What was its original price in dollars?","150",["155","140","145"],"You pay 80% of 75%, which is 60%. Divide the final price by 0.6."],
    [9,82,2,"What fraction of a tank remains if you use 1/3 of a full tank, then half of what is left?","1/3",["1/6","2/3","3"],"Half of 2/3 remains."],
    [9,83,2,"A rate moves from 20% to 26%. What is its relative percentage increase?","30%",["80%","40%","25%"],"Divide the 6 percentage point change by the starting rate of 20%."],
    [9,84,2,"What is the probability of drawing two red tokens without replacement from 3 red and 4 blue tokens?","1/7",["13/42","1/14","10/21"],"Multiply 3/7 by 2/6 because the first red token stays out."],
    [9,85,2,"An index starts at 400, rises 20% and then falls 20%. What is the final value?","384",["392","380","388"],"Multiply by 1.2 and then by 0.8. The result is 96% of the starting value."],
    [9,86,2,"Compute (1/4 + 1/6) ÷ (1/4 − 1/6).","5",["16/3","10","4"],"Multiply top and bottom by 24. The ratio becomes 10 divided by 2."],
    [9,87,2,"After successive discounts of 20% and 25%, a jacket costs 120 dollars. What was its original price in dollars?","200",["195","210","225"],"You pay 80% of 75%, which is 60%. Divide the final price by 0.6."],
    [9,88,2,"What fraction of a tank remains if you use 1/4 of a full tank, then half of what is left?","3/8",["17/24","1/4","13/24"],"Half of 3/4 remains."],
    [9,89,2,"A rate moves from 20% to 28%. What is its relative percentage increase?","40%",["45%","65%","30%"],"Divide the 8 percentage point change by the starting rate of 20%."],
    [9,90,2,"What is the probability of drawing two red tokens without replacement from 4 red and 5 blue tokens?","1/6",["1/3","1/2","6"],"Multiply 4/9 by 3/8 because the first red token stays out."],
    [9,91,2,"An index starts at 500, rises 20% and then falls 20%. What is the final value?","480",["472","500","488"],"Multiply by 1.2 and then by 0.8. The result is 96% of the starting value."],
    [9,92,2,"Compute (1/5 + 1/7) ÷ (1/5 − 1/7).","6",["5","37/6","1/6"],"Multiply top and bottom by 35. The ratio becomes 12 divided by 2."],
    [9,93,2,"After successive discounts of 20% and 25%, a jacket costs 150 dollars. What was its original price in dollars?","250",["225","275","240"],"You pay 80% of 75%, which is 60%. Divide the final price by 0.6."],
    [9,94,2,"What fraction of a tank remains if you use 1/5 of a full tank, then half of what is left?","2/5",["5/2","11/15","4/5"],"Half of 4/5 remains."],
    [9,95,2,"A rate moves from 20% to 30%. What is its relative percentage increase?","50%",["45%","40%","75%"],"Divide the 10 percentage point change by the starting rate of 20%."],
    [9,96,2,"What is the probability of drawing two red tokens without replacement from 5 red and 6 blue tokens?","2/11",["11/2","23/66","17/33"],"Multiply 5/11 by 4/10 because the first red token stays out."],
    [9,97,2,"An index starts at 600, rises 20% and then falls 20%. What is the final value?","576",["568","580","564"],"Multiply by 1.2 and then by 0.8. The result is 96% of the starting value."],
    [9,98,2,"Compute (1/6 + 1/8) ÷ (1/6 − 1/8).","7",["1/7","22/3","14"],"Multiply top and bottom by 48. The ratio becomes 14 divided by 2."],
    [9,99,2,"After successive discounts of 20% and 25%, a jacket costs 180 dollars. What was its original price in dollars?","300",["310","350","315"],"You pay 80% of 75%, which is 60%. Divide the final price by 0.6."],
    [9,100,2,"What fraction of a tank remains if you use 1/6 of a full tank, then half of what is left?","5/12",["1/3","12/5","5/6"],"Half of 5/6 remains."],
    [9,101,2,"A rate moves from 20% to 32%. What is its relative percentage increase?","60%",["10%","85%","70%"],"Divide the 12 percentage point change by the starting rate of 20%."],
    [9,102,2,"What is the probability of drawing two red tokens without replacement from 6 red and 7 blue tokens?","5/26",["5/52","5/13","26/5"],"Multiply 6/13 by 5/12 because the first red token stays out."],
    [9,103,2,"An index starts at 700, rises 20% and then falls 20%. What is the final value?","672",["692","632","668"],"Multiply by 1.2 and then by 0.8. The result is 96% of the starting value."],
    [9,104,2,"Compute (1/7 + 1/9) ÷ (1/7 − 1/9).","8",["4","49/6","1/8"],"Multiply top and bottom by 63. The ratio becomes 16 divided by 2."],
    [9,105,2,"After successive discounts of 20% and 25%, a jacket costs 210 dollars. What was its original price in dollars?","350",["345","365","375"],"You pay 80% of 75%, which is 60%. Divide the final price by 0.6."],
    [9,106,2,"What fraction of a tank remains if you use 1/7 of a full tank, then half of what is left?","3/7",["6/7","2/7","16/21"],"Half of 6/7 remains."],
    [9,107,2,"A rate moves from 20% to 34%. What is its relative percentage increase?","70%",["95%","85%","65%"],"Divide the 14 percentage point change by the starting rate of 20%."],
    [9,108,2,"What is the probability of drawing two red tokens without replacement from 7 red and 8 blue tokens?","1/5",["5","1/10","11/30"],"Multiply 7/15 by 6/14 because the first red token stays out."],
    [10,1,0,"Which gas released during photosynthesis is needed for ordinary human respiration?","Oxygen",["Nitrogen","Hydrogen","Helium"],"Plants release it when water molecules are split."],
    [10,2,0,"Which unit measures the strength of an electric current?","Ampere",["Volt","Watt","Ohm"],"Its symbol is A."],
    [10,3,0,"What force keeps the Moon following a curved path around Earth?","Gravity",["Friction","Magnetism","Buoyancy"],"It pulls the Moon toward Earth."],
    [10,4,0,"Which plant part absorbs most of the water a plant takes from soil?","Roots",["Petals","Stamens","Leaves"],"Root hairs increase the available surface."],
    [10,5,0,"Which metal forms the liquid column in many old silver-coloured thermometers?","Mercury",["Gallium","Aluminium","Silver"],"Its chemical symbol is Hg."],
    [10,6,0,"What metal gives most household electrical wiring its reddish colour?","Copper",["Gold","Aluminium","Iron"],"Copper conducts electricity well."],
    [10,7,0,"Which transparent material is commonly made by melting sand with soda ash and limestone?","Glass",["Rubber","Paper","Porcelain"],"Sand provides silica."],
    [10,8,0,"Which renewable source turns a turbine when air moves past blades?","Wind",["Geothermal heat","Tides","Solar cells"],"The turbine drives a generator."],
    [10,9,0,"Which particle in an atom has a negative electric charge?","Electron",["Neutron","Proton","Photon"],"Electrons occupy regions around the nucleus."],
    [10,10,0,"What organ pumps blood around a mammal’s body?","Heart",["Liver","Stomach","Kidney"],"Mammals have four heart chambers."],
    [10,11,1,"Which element is present in both graphite and diamond in their pure forms?","Carbon",["Silicon","Germanium","Mercury"],"Their different crystal structures change their properties."],
    [10,12,1,"Which element, with 14 protons, is widely used to manufacture computer chips?","Silicon",["Carbon","Copper","Iron"],"Its electrical properties make it a useful semiconductor."],
    [10,13,1,"Which lightest metal gives its name to a common type of rechargeable battery?","Lithium",["Silicon","Carbon","Copper"],"Lithium has atomic number three."],
    [10,14,1,"What metal is protected by the oxide layer that forms on ordinary kitchen foil?","Aluminium",["Lithium","Mercury","Copper"],"The protective film greatly slows further corrosion."],
    [10,15,1,"What element forms the main component of the alloy steel?","Iron",["Mercury","Carbon","Silicon"],"Ordinary steel is iron alloyed with carbon."],
    [10,16,1,"What physics quantity equals mass multiplied by velocity?","Momentum",["Power","Work","Acceleration"],"Its direction matches the velocity."],
    [10,17,1,"What wave property is measured in hertz?","Frequency",["Amplitude","Speed","Wavelength"],"One hertz is one cycle per second."],
    [10,18,1,"Which cell structure packages proteins for transport and resembles a stack of flattened sacs?","Golgi apparatus",["Nucleus","Ribosome","Chloroplast"],"It also modifies proteins."],
    [10,19,1,"What computer component commonly shortened to CPU executes program instructions?","Central processing unit",["Solid-state drive","Motherboard","Power supply"],"The processor fetches and executes instructions."],
    [10,20,1,"What is the SI unit of work, equivalent to a newton metre?","Joule",["Pascal","Watt","Tesla"],"A watt is a joule per second."],
    [10,21,2,"What is the SI unit of capacitance, equal to a coulomb per volt?","Farad",["Henry","Weber","Siemens"],"It is named for Michael Faraday."],
    [10,22,2,"What particle mediates the electromagnetic interaction in quantum field theory?","Photon",["Gluon","Neutrino","Proton"],"A photon is a quantum of electromagnetic radiation."],
    [10,23,2,"Which law states that gas pressure and volume are inversely proportional at constant temperature for a fixed amount of ideal gas?","Boyle’s law",["Charles’s law","Ohm’s law","Faraday’s law"],"The product of pressure and volume stays constant."],
    [10,24,2,"Which quantity of a closed system is conserved when no net external torque acts?","Angular momentum",["Angular speed","Moment of inertia","Angular acceleration"],"A skater can spin faster by pulling in their arms."],
    [10,25,2,"What term describes different forms of one element with different neutron counts?","Isotopes",["Isomers","Ions","Allotropes"],"They share the same atomic number."],
    [10,26,2,"Which physical principle links the upward buoyant force to the weight of displaced fluid?","Archimedes’ principle",["Pascal’s law","Hooke’s law","Bernoulli’s principle"],"It applies to objects in liquids and gases."],
    [10,27,2,"What phenomenon splits white light into colours because refractive index depends on wavelength?","Dispersion",["Polarization","Interference","Total internal reflection"],"A prism demonstrates the effect."],
    [10,28,2,"What computer data structure removes items in last-in, first-out order?","Stack",["Queue","Heap","Hash table"],"Its main operations are push and pop."],
    [10,29,2,"What is the name for the minimum frequency at which light ejects electrons from a given metal surface?","Threshold frequency",["Beat frequency","Resonant frequency","Sampling frequency"],"It depends on the work function of the metal."],
    [10,30,2,"Which element did Mendeleev predict under the name eka-silicon?","Germanium",["Mercury","Silicon","Lithium"],"Its name refers to Germany."],
    [11,1,0,"Which Canadian author created the orphan who moves to Green Gables on Prince Edward Island?","L. M. Montgomery",["George Orwell","T. S. Eliot","Margaret Atwood"],"The book first appeared in 1908."],
    [11,2,0,"Who wrote about a spider that helps a pig named Wilbur?","E. B. White",["Chinua Achebe","George Orwell","Lewis Carroll"],"The book is Charlotte’s Web."],
    [11,3,0,"Who imagined the chocolate maker Willy Wonka and the child Charlie Bucket?","Roald Dahl",["Mary Shelley","Michael Ondaatje","Ray Bradbury"],"They appear in Charlie and the Chocolate Factory."],
    [11,4,0,"Which writer sent four children through a wardrobe into Narnia?","C. S. Lewis",["Lemony Snicket","Jane Austen","William Shakespeare"],"The story includes a long winter."],
    [11,5,0,"Which author wrote about a hobbit on an unexpected journey to the Lonely Mountain?","J. R. R. Tolkien",["Gabriel García Márquez","L. M. Montgomery","Roald Dahl"],"Bilbo is the central character of The Hobbit."],
    [11,6,0,"Which author first described Alice following a rabbit down a hole into Wonderland?","Lewis Carroll",["Charles Dickens","Margaret Atwood","William Shakespeare"],"It was the pen name of Charles Dodgson."],
    [11,7,0,"Which writer created The Cat in the Hat and Green Eggs and Ham?","Dr. Seuss",["Michael Ondaatje","Gabriel García Márquez","Virgil"],"His real name was Theodor Geisel."],
    [11,8,0,"Who wrote about a bear in the Hundred Acre Wood with a friend named Piglet?","A. A. Milne",["R. J. Palacio","Gabriel García Márquez","Margaret Laurence"],"Winnie-the-Pooh appeared in 1926."],
    [11,9,0,"Which author wrote the novel Wonder about Auggie Pullman starting school?","R. J. Palacio",["Mary Shelley","Roald Dahl","Ray Bradbury"],"The book uses several narrators."],
    [11,10,0,"Who created the unfortunate Baudelaire orphans under a pen name?","Lemony Snicket",["Ray Bradbury","Dr. Seuss","Margaret Laurence"],"The writer behind that name is Daniel Handler."],
    [11,11,1,"Which novelist created Elizabeth Bennet and Mr. Darcy?","Jane Austen",["Dr. Seuss","George Orwell","Gabriel García Márquez"],"They appear in Pride and Prejudice."],
    [11,12,1,"Who wrote the play in which Banquo hears prophecies alongside a Scottish general?","William Shakespeare",["Lemony Snicket","Roald Dahl","R. J. Palacio"],"The tragedy is Macbeth."],
    [11,13,1,"Who wrote about the farm where the pigs Napoleon and Snowball struggle for power?","George Orwell",["L. M. Montgomery","E. B. White","Dr. Seuss"],"Animal Farm is a political allegory."],
    [11,14,1,"Which author created the scientist Victor Frankenstein?","Mary Shelley",["Harper Lee","R. J. Palacio","Charles Dickens"],"Her novel was published anonymously in 1818."],
    [11,15,1,"Which Canadian novelist imagines Gilead in The Handmaid’s Tale?","Margaret Atwood",["R. J. Palacio","Jane Austen","E. B. White"],"The sequel is The Testaments."],
    [11,16,1,"Which author gave a London miser three ghostly visitors after the appearance of Jacob Marley?","Charles Dickens",["Virgil","Samuel Clemens","Mary Shelley"],"A Christmas Carol appeared in 1843."],
    [11,17,1,"Who wrote the dystopian novel about a fireman named Guy Montag?","Ray Bradbury",["Margaret Atwood","Agatha Christie","E. B. White"],"In Fahrenheit 451 books are forbidden."],
    [11,18,1,"Which writer made Scout Finch the narrator of To Kill a Mockingbird?","Harper Lee",["A. A. Milne","Jorge Luis Borges","Virginia Woolf"],"The story is set in the fictional town of Maycomb."],
    [11,19,1,"Who wrote the mystery Murder on the Orient Express featuring Hercule Poirot?","Agatha Christie",["E. B. White","Harper Lee","Alice Munro"],"The journey is interrupted by snow."],
    [11,20,1,"Which writer used the pen name Mark Twain to publish Adventures of Huckleberry Finn?","Samuel Clemens",["Alice Munro","Virginia Woolf","C. S. Lewis"],"The pen name comes from riverboat language."],
    [11,21,2,"Which author set many stories in the fictional Ontario town of Jubilee and won the 2013 Nobel Prize in Literature?","Alice Munro",["Samuel Clemens","Agatha Christie","A. A. Milne"],"Jubilee is the setting of Lives of Girls and Women."],
    [11,22,2,"Which Canadian novelist created the fictional Manitoba town of Manawaka in The Stone Angel?","Margaret Laurence",["Margaret Atwood","Toni Morrison","Samuel Clemens"],"Hagar Shipley narrates the novel."],
    [11,23,2,"Which Canadian author won the 1992 Booker Prize jointly for The English Patient?","Michael Ondaatje",["R. J. Palacio","Lemony Snicket","Harper Lee"],"The prize was shared with Barry Unsworth."],
    [11,24,2,"Who wrote the novel whose opening follows Clarissa Dalloway preparing for a party?","Virginia Woolf",["E. B. White","William Shakespeare","Ray Bradbury"],"Mrs Dalloway unfolds in a single day."],
    [11,25,2,"Who wrote the novel in which Okonkwo is a prominent figure in Umuofia?","Chinua Achebe",["J. R. R. Tolkien","Gabriel García Márquez","William Shakespeare"],"Things Fall Apart appeared in 1958."],
    [11,26,2,"Which author created the fictional town of Macondo in One Hundred Years of Solitude?","Gabriel García Márquez",["R. J. Palacio","Roald Dahl","A. A. Milne"],"The novel follows the Buendía family."],
    [11,27,2,"Who wrote the Latin epic following a Trojan hero to Italy after the fall of Troy?","Virgil",["Charles Dickens","J. R. R. Tolkien","R. J. Palacio"],"Its title is the Aeneid."],
    [11,28,2,"Which poet wrote the long modernist poem divided into five sections beginning with The Burial of the Dead?","T. S. Eliot",["Roald Dahl","Ray Bradbury","J. R. R. Tolkien"],"The Waste Land appeared in 1922."],
    [11,29,2,"Which novelist wrote Beloved, about Sethe and the legacy of slavery?","Toni Morrison",["Jorge Luis Borges","Virginia Woolf","Charles Dickens"],"The novel received the Pulitzer Prize for fiction."],
    [11,30,2,"Which Argentine author imagined a vast library of hexagonal galleries in The Library of Babel?","Jorge Luis Borges",["Harper Lee","William Shakespeare","Virginia Woolf"],"The story explores infinity and the limits of knowledge."],
    [12,1,0,"In what sport is the Stanley Cup awarded after the playoffs?","Ice hockey",["Badminton","Basketball","Rowing"],"The championship trophy is awarded in the NHL."],
    [12,2,0,"Which sport uses the terms love, deuce and advantage at Wimbledon?","Tennis",["Canoeing","Rowing","Badminton"],"Deuce describes a tie at 40-all."],
    [12,3,0,"Which sport awards six points for a touchdown in the CFL?","Canadian football",["Badminton","Road cycling","Baseball"],"The Grey Cup is its championship trophy."],
    [12,4,0,"Which sport features a pitcher on a mound and a batter at home plate?","Baseball",["Golf","Nordic combined","Soccer"],"The bases form a diamond."],
    [12,5,0,"Which ice sport involves sweeping ahead of a heavy stone toward the house?","Curling",["Cricket","Golf","Road cycling"],"The centre of the house is called the button."],
    [12,6,0,"Which sport uses a pommel horse and uneven bars in different events?","Artistic gymnastics",["Rugby union","Rowing","Curling"],"These are two different apparatus events."],
    [12,7,0,"In which sport can a player score three points with a shot from behind an arc?","Basketball",["Ice hockey","Tennis","Cricket"],"A free throw scores one point."],
    [12,8,0,"Which racquet sport sends a shuttlecock over a high net?","Badminton",["Ice hockey","Canadian football","Rugby union"],"Shuttles are also called birdies."],
    [12,9,0,"Which sport includes a butterfly stroke and an individual medley?","Swimming",["Ice hockey","Canoeing","Artistic gymnastics"],"The medley combines four strokes."],
    [12,10,0,"In which sport can a goalkeeper defend against a penalty kick from eleven metres?","Soccer",["Canadian football","Rowing","Canoeing"],"The spot is centred in front of goal."],
    [12,11,1,"Which Olympic sport has a flat-water sprint event and a slalom event through gates?","Canoeing",["Soccer","Rowing","Badminton"],"The programme includes canoes and kayaks."],
    [12,12,1,"Which sport includes a scrum, a lineout and a five-point try?","Rugby union",["Soccer","Nordic combined","Rowing"],"A conversion can add two points."],
    [12,13,1,"Which sport has a yellow jersey for the overall leader of the Tour de France?","Road cycling",["Nordic combined","Rowing","Swimming"],"The classification is based on cumulative time."],
    [12,14,1,"In which sport is the Davis Cup contested by national teams?","Tennis",["Soccer","Curling","Canadian football"],"The competition began in 1900."],
    [12,15,1,"What sport is played at the Masters in Augusta, where the champion receives a green jacket?","Golf",["Tennis","Polo","Cricket"],"Augusta National hosts the event."],
    [12,16,1,"In what sport is a six-ball unit of play called an over?","Cricket",["Baseball","Tennis","Nordic combined"],"An over consists of six legal deliveries."],
    [12,17,1,"Which team sport features a libero wearing a contrasting jersey and a three-touch limit?","Volleyball",["Tennis","Artistic gymnastics","Canoeing"],"The libero is a defensive specialist."],
    [12,18,1,"Which sport uses a coxswain and an eight in the Olympic regatta?","Rowing",["Curling","Baseball","Swimming"],"A coxswain steers and coordinates the crew."],
    [12,19,1,"What track cycling race takes its name from a Japanese term and starts behind a pacing bike?","Keirin",["Madison","Omnium","Individual pursuit"],"The riders sprint after the pacer leaves."],
    [12,20,1,"Which Olympic sport combines cross-country skiing and ski jumping?","Nordic combined",["Swimming","Soccer","Tennis"],"Points from jumping can determine starting gaps in the ski race."],
    [12,21,2,"Which Canadian swimmer earned four medals at the 2016 Rio Olympics aged 16?","Penny Oleksiak",["Donovan Bailey","Derek Drouin","Sidney Crosby"],"She shared gold in the 100 m freestyle."],
    [12,22,2,"Who won the men’s 100 metres at the 1996 Atlanta Olympics in a world-record 9.84 seconds?","Donovan Bailey",["Sidney Crosby","Derek Drouin","Percy Williams"],"He also won gold in the 4 × 100 m relay."],
    [12,23,2,"Which Canadian speed skater won five medals at the 2006 Turin Winter Olympics?","Cindy Klassen",["Sidney Crosby","Christine Sinclair","Donovan Bailey"],"Her medals included gold in the 1,500 metres."],
    [12,24,2,"Who became the first Canadian to win Olympic gold on Canadian soil with his moguls victory in 2010?","Alexandre Bilodeau",["Donovan Bailey","Cindy Klassen","Percy Williams"],"He repeated his victory in 2014."],
    [12,25,2,"Which Canadian tennis player beat Serena Williams in the 2019 US Open singles final?","Bianca Andreescu",["Derek Drouin","Percy Williams","Sidney Crosby"],"It was her first Grand Slam singles title."],
    [12,26,2,"Which Canadian sprinter won the men’s 200 metres at the Tokyo 2020 Games?","Andre De Grasse",["Sidney Crosby","Alexandre Bilodeau","Cindy Klassen"],"The final took place in 2021."],
    [12,27,2,"Which Canadian won gold in both the 100 and 200 metres at the 1928 Amsterdam Games?","Percy Williams",["Penny Oleksiak","Alexandre Bilodeau","Andre De Grasse"],"He was born in Vancouver."],
    [12,28,2,"Which Canadian won the men’s high jump at the Rio 2016 Olympic Games?","Derek Drouin",["Donovan Bailey","Andre De Grasse","Christine Sinclair"],"He cleared 2.38 metres in the final."],
    [12,29,2,"Which Canadian scored the overtime goal in the men’s ice hockey gold medal game at the Vancouver Olympics?","Sidney Crosby",["Cindy Klassen","Percy Williams","Bianca Andreescu"],"Jarome Iginla collected the assist."],
    [12,30,2,"Which Canadian soccer captain won Olympic gold in Tokyo and bronze in London and Rio?","Christine Sinclair",["Sidney Crosby","Derek Drouin","Percy Williams"],"She grew up in Burnaby, British Columbia."],
    [13,1,0,"Which country contains the cities of Kyoto, Hiroshima and Osaka?","Japan",["Yemen","Chile","Jordan"],"All three are on Honshu."],
    [13,2,0,"Which country is home to both the Eiffel Tower and the city of Marseille?","France",["Yemen","Jordan","Italy"],"Marseille lies on the Mediterranean coast."],
    [13,3,0,"Which country contains the Amazon’s mouth and the city of Rio de Janeiro?","Brazil",["Peru","Portugal","Botswana"],"The Amazon flows into the Atlantic."],
    [13,4,0,"Which country contains both the Taj Mahal and the city of Mumbai?","India",["Kenya","China","Botswana"],"The Taj Mahal is in Agra."],
    [13,5,0,"Which country is shaped like a boot and includes the island of Sicily?","Italy",["Egypt","Jordan","Kenya"],"Messina faces the toe of the boot."],
    [13,6,0,"Which country is home to Sydney Harbour and the Great Barrier Reef?","Australia",["Benin","Jordan","Dominican Republic"],"Both lie off the east coast."],
    [13,7,0,"In what country would you find the pyramids of Giza and the city of Alexandria?","Egypt",["Nepal","Italy","Azerbaijan"],"Alexandria is on the Mediterranean."],
    [13,8,0,"Which country shares its long northern land boundary with the United States and has a capital built on the site of Tenochtitlan?","Mexico",["Jordan","Nepal","Australia"],"The city is Mexico City."],
    [13,9,0,"Which country has Athens as its capital and includes the island of Crete?","Greece",["Jordan","Albania","Mongolia"],"Crete lies south of the mainland."],
    [13,10,0,"Which country contains the cities of Beijing, Shanghai and Xi’an?","China",["Mexico","Nepal","Kyrgyzstan"],"Xi’an was once known as Chang’an."],
    [13,11,1,"Which country has Lisbon on the Tagus River and islands called the Azores?","Portugal",["Italy","Mongolia","Brazil"],"Its only land neighbour is Spain."],
    [13,12,1,"Which landlocked country lies between China and Russia and has Ulaanbaatar as its capital?","Mongolia",["Dominican Republic","Botswana","Netherlands"],"The Gobi spans its southern region and northern China."],
    [13,13,1,"What country is home to both the city of Cusco and Machu Picchu?","Peru",["Kiribati","Lesotho","Chile"],"Both lie in the Andes."],
    [13,14,1,"What country on the Indian Ocean contains the cities of Nairobi and Mombasa?","Kenya",["Peru","France","Chile"],"Nairobi is inland and Mombasa is coastal."],
    [13,15,1,"Which country contains most of the Atacama Desert and has Santiago as its capital?","Chile",["Peru","Greece","Albania"],"It is separated from Argentina by the Andes."],
    [13,16,1,"Which Scandinavian country has Bergen on its west coast and Oslo in the southeast?","Norway",["Egypt","Kiribati","Mexico"],"Bergen is a gateway to the fjords."],
    [13,17,1,"Which country contains Petra and the port of Aqaba?","Jordan",["Lesotho","Portugal","India"],"Aqaba gives it access to the Red Sea."],
    [13,18,1,"Which European country includes much of the delta of the Rhine, Meuse and Scheldt and has Amsterdam as its capital?","Netherlands",["Botswana","Albania","Greece"],"Much of the delta is in the southwest."],
    [13,19,1,"Which country occupies the eastern part of Hispaniola and has Santo Domingo as its capital?","Dominican Republic",["Peru","China","Kiribati"],"Haiti occupies the western portion."],
    [13,20,1,"Which landlocked country has Kathmandu as its capital and shares Mount Everest with China?","Nepal",["Italy","Netherlands","Benin"],"The mountain is known as Sagarmatha in Nepali."],
    [13,21,2,"Which independent kingdom is entirely surrounded by South Africa?","Lesotho",["Netherlands","Chile","Mexico"],"Maseru is its capital."],
    [13,22,2,"Which nation between Colombia and Peru is responsible for the Galápagos Islands?","Ecuador",["Kenya","Benin","China"],"The islands are west of the mainland in the Pacific."],
    [13,23,2,"Which country, with capital Bishkek, contains Lake Issyk-Kul?","Kyrgyzstan",["Norway","Chile","Mongolia"],"The lake lies in the Tian Shan."],
    [13,24,2,"Which nation has an exclave called Nakhchivan separated from its main territory by Armenia?","Azerbaijan",["Norway","Chile","Peru"],"Its capital is Baku."],
    [13,25,2,"What country has a coastline on both the Adriatic and Ionian seas and a capital named Tirana?","Albania",["Uruguay","Nepal","Egypt"],"Its coast faces southern Italy."],
    [13,26,2,"Which country at the mouth of the Río de la Plata has Montevideo as its capital?","Uruguay",["Norway","India","Japan"],"Its land neighbours are Brazil and Argentina."],
    [13,27,2,"Which country formerly called Dahomey has Porto-Novo as its official capital?","Benin",["Mexico","Netherlands","Jordan"],"Cotonou is its largest city."],
    [13,28,2,"Which country has the island of Socotra and a coastline along the Gulf of Aden?","Yemen",["Italy","Lesotho","Jordan"],"Socotra is famous for dragon’s blood trees."],
    [13,29,2,"Which landlocked nation has the Okavango Delta and a capital called Gaborone?","Botswana",["Peru","Norway","Italy"],"The delta spreads into the Kalahari."],
    [13,30,2,"Which country’s three principal island groups are the Gilberts, the Phoenix Islands and the Line Islands?","Kiribati",["Mongolia","Mexico","Australia"],"Its islands span the equator and the 180th meridian."],
    [14,1,0,"Which ancient society built the pyramids at Giza?","Ancient Egyptians",["Romans","Incas","Athenians"],"The largest was built for Khufu."],
    [14,2,0,"Which ancient empire used Latin and built roads linking much of Europe to its capital in Italy?","Roman Empire",["Persian Empire","Inca Empire","Mongol Empire"],"The Via Appia was one of its early roads."],
    [14,3,0,"Which ancient civilization built Machu Picchu in the Andes?","Inca",["Maya","Olmec","Aztec"],"Their capital was Cusco."],
    [14,4,0,"In what year did the American colonies adopt the Declaration of Independence?","1776",["1989","1912","750"],"Congress adopted the declaration on July 4."],
    [14,5,0,"What year did the first crewed Moon landing take place during Apollo 11?","1969",["1453","1789","1868"],"The landing site was in the Sea of Tranquility."],
    [14,6,0,"In which year did the Berlin Wall open to travellers from East to West?","1989",["1912","1868","1517"],"The crossing points opened on November 9."],
    [14,7,0,"What year marks the sinking of Titanic on its first Atlantic crossing?","1912",["1969","1517","750"],"The liner was on its way to New York."],
    [14,8,0,"Which Roman leader was assassinated on the Ides of March in 44 BCE?","Julius Caesar",["Mansa Musa","Cleopatra VII","Nelson Mandela"],"The Ides of March falls on March 15."],
    [14,9,0,"Which woman ruled as Britain’s queen during the long era from 1837 to 1901?","Queen Victoria",["Julius Caesar","Ashoka","Suleiman the Magnificent"],"The era is named Victorian after her."],
    [14,10,0,"Which South African leader was imprisoned on Robben Island before becoming president in 1994?","Nelson Mandela",["Cleopatra VII","Mahatma Gandhi","Elizabeth I"],"He shared the 1993 Nobel Peace Prize with F. W. de Klerk."],
    [14,11,1,"Which year marked the storming of the Bastille during the French Revolution?","1789",["1969","1776","1517"],"The prison fell on July 14."],
    [14,12,1,"In what year did William of Normandy defeat Harold at Hastings?","1066",["1517","1776","1789"],"William was crowned on Christmas Day."],
    [14,13,1,"In which year did King John seal Magna Carta at Runnymede?","1215",["1517","750","1969"],"The document set limits on royal power."],
    [14,14,1,"In what year did the Ottoman sultan Mehmed II capture Constantinople?","1453",["1989","1912","1969"],"The capture ended the Byzantine Empire."],
    [14,15,1,"Which year is associated with Martin Luther’s Ninety-five Theses?","1517",["1868","1215","750"],"The document criticized the sale of indulgences."],
    [14,16,1,"Which emperor was exiled to Saint Helena after the Battle of Waterloo?","Napoleon Bonaparte",["Queen Victoria","Mansa Musa","Suleiman the Magnificent"],"He had earlier been exiled to Elba."],
    [14,17,1,"Which ruler united Mongol tribes and was named Great Khan in 1206?","Genghis Khan",["Mahatma Gandhi","Queen Victoria","Elizabeth I"],"His birth name was Temüjin."],
    [14,18,1,"Which Egyptian ruler allied herself with both Julius Caesar and Mark Antony?","Cleopatra VII",["Julius Caesar","Genghis Khan","Mansa Musa"],"She was a member of the Ptolemaic dynasty."],
    [14,19,1,"Who led the nonviolent march to Dandi in 1930 to protest British controls on salt?","Mahatma Gandhi",["Toussaint Louverture","Ashoka","Julius Caesar"],"The march was a major act of civil disobedience."],
    [14,20,1,"Which ruler was on the English throne when the Spanish Armada sailed in 1588?","Elizabeth I",["Mahatma Gandhi","Cleopatra VII","Julius Caesar"],"She was the last Tudor monarch."],
    [14,21,2,"Which 1494 treaty divided overseas spheres of influence between Portugal and Castile?","Treaty of Tordesillas",["Treaty of Utrecht","Treaty of Paris","Treaty of Zaragoza"],"It shifted the dividing meridian westward."],
    [14,22,2,"What collective name is given to the 1648 settlements that ended the Thirty Years’ War?","Peace of Westphalia",["Peace of Augsburg","Treaty of Vienna","Treaty of Berlin"],"Negotiations took place in Münster and Osnabrück."],
    [14,23,2,"Which diplomatic gathering was chaired by Metternich in 1814–15 to reshape post-Napoleonic Europe?","Congress of Vienna",["Congress of Berlin","Paris Peace Conference","Conference of Algeciras"],"Its goal included restoring a balance of power."],
    [14,24,2,"Which emperor of Mali made a famous pilgrimage to Mecca in 1324, spending gold along the way?","Mansa Musa",["Julius Caesar","Elizabeth I","Ashoka"],"He travelled through Cairo."],
    [14,25,2,"Which Mauryan emperor’s edicts emphasized moral conduct after the conquest of Kalinga?","Ashoka",["Cleopatra VII","Julius Caesar","Mahatma Gandhi"],"The edicts were carved into rocks and pillars."],
    [14,26,2,"Who led the Haitian Revolution before his deportation to France in 1802?","Toussaint Louverture",["Queen Victoria","Mansa Musa","Napoleon Bonaparte"],"Haiti declared independence under Dessalines in 1804."],
    [14,27,2,"In which year did the Meiji Restoration formally return imperial rule to Japan?","1868",["1776","1912","1215"],"The Tokugawa shogunate came to an end."],
    [14,28,2,"Which year marked the start of the Great Exhibition in London’s Crystal Palace?","1851",["1517","750","1989"],"The Great Exhibition opened in Hyde Park."],
    [14,29,2,"Which Ottoman sultan commissioned the celebrated Süleymaniye Mosque from the architect Sinan?","Suleiman the Magnificent",["Queen Victoria","Mansa Musa","Napoleon Bonaparte"],"The mosque overlooks Istanbul’s Golden Horn."],
    [14,30,2,"Which year saw the Abbasid Revolution overthrow the Umayyad Caliphate in the east?","750",["1789","1517","1215"],"An Umayyad branch later ruled in Córdoba."],
    [15,1,0,"What is the French greeting for hello during the day?","Bonjour",["Livre","Printemps","École"],"It combines the ideas of good and day."],
    [15,2,0,"Which French word means thank you?","Merci",["Pomme","Quinze","Bleu"],"Merci beaucoup means thank you very much."],
    [15,3,0,"Which French noun means a school, as in going to class?","École",["Quinze","Pomme","Merci"],"The word is feminine."],
    [15,4,0,"What is the French word for an apple?","Pomme",["Printemps","École","Chien"],"Une pomme verte is a green apple."],
    [15,5,0,"What French word means a book that you read?","Livre",["Merci","Bleu","Chien"],"In this sense the word is masculine."],
    [15,6,0,"Which French word means a dog?","Chien",["École","Quinze","Livre"],"Un chien is a dog."],
    [15,7,0,"Which French word means Wednesday?","Mercredi",["Bonjour","Printemps","Livre"],"It comes between mardi and jeudi."],
    [15,8,0,"Which French word names the season that follows winter?","Printemps",["Livre","Pomme","Merci"],"Au printemps means in spring."],
    [15,9,0,"How do you say the number fifteen in French?","Quinze",["Livre","École","Printemps"],"Cinq is five and cinquante is fifty."],
    [15,10,0,"What French word describes the colour of a clear daytime sky?","Bleu",["Mercredi","Printemps","Pomme"],"The feminine form is bleue."],
    [15,11,1,"What does the French word bibliothèque mean in English?","Library",["Doctor","History","Bookshop"],"A librairie is a bookshop."],
    [15,12,1,"What does the French word actuellement mean in English?","Currently",["Actually","Eventually","Rarely"],"It refers to the present time."],
    [15,13,1,"What does the French word médecin mean in English?","Doctor",["Bookshop","History","Library"],"Le médicament means medication."],
    [15,14,1,"What is the English equivalent of the French school subject histoire?","History",["Library","Bookshop","Doctor"],"Une histoire can also mean a story."],
    [15,15,1,"What does the French expression avoir faim mean?","To be hungry",["To be tired","To be cold","To be thirsty"],"French uses avoir here, literally to have hunger."],
    [15,16,1,"What does the French expression faire la queue mean?","To stand in line",["To take a nap","To tie a knot","To set the table"],"Une queue is a tail or a line of people."],
    [15,17,1,"Which French pronoun replaces a place after aller in the sentence Je vais à Paris?","Y",["En","Le","Lui"],"J’y vais means I am going there."],
    [15,18,1,"Which French verb becomes sommes in the first-person plural present tense?","Être",["Avoir","Aller","Faire"],"Nous sommes means we are."],
    [15,19,1,"Which word is the plural of the French noun cheval?","Chevaux",["Chevals","Chevaus","Chevales"],"Many French nouns ending in al form their plural in aux."],
    [15,20,1,"What does the French word librairie mean in English?","Bookshop",["Doctor","Library","History"],"It is a place where books are sold."],
    [15,21,2,"Which French word completes Il faut que tu ___ ici, using être in the present subjunctive?","Sois",["Es","Seras","Étais"],"Il faut que generally calls for the subjunctive."],
    [15,22,2,"Which French word means nevertheless and is a synonym of cependant?","Néanmoins",["Désormais","Auparavant","Aussitôt"],"It marks a contrast."],
    [15,23,2,"What does the French idiom poser un lapin à quelqu’un mean?","To stand someone up",["To give a gift","To set a trap","To flatter someone"],"It means failing to appear at an agreed meeting."],
    [15,24,2,"What does tomber dans les pommes mean idiomatically?","To faint",["To get angry","To fall in love","To harvest fruit"],"The literal image is falling into apples."],
    [15,25,2,"Which relative pronoun completes Le roman ___ je te parle in standard French?","Dont",["Que","Qui","Où"],"Parler de takes de, giving the relative pronoun dont."],
    [15,26,2,"Which French tense combines the imperfect of avoir or être with a past participle?","Plus-que-parfait",["Futur antérieur","Passé composé","Conditionnel passé"],"It expresses a completed event before another past event."],
    [15,27,2,"How would a Quebec French speaker say ninety-seven in standard French?","Quatre-vingt-dix-sept",["Soixante-dix-sept","Quatre-vingt-sept","Quatre-vingt-dix-neuf"],"The number combines four twenties, ten and seven."],
    [15,28,2,"Which term in French grammar describes the mood used in a command like Venez ici?","Impératif",["Subjonctif","Conditionnel","Infinitif"],"The subject is usually left unstated."],
    [15,29,2,"Which French figure of speech gives human actions to a nonhuman object, as in the wind whispering?","Personnification",["Hyperbole","Litote","Oxymore"],"It attributes human qualities to something nonhuman."],
    [15,30,2,"Which form of résoudre completes J’ai ___ le problème?","Résolu",["Résoudé","Résoudre","Résolus"],"J’ai résolu le problème means I solved the problem."]
  ];
  const cards=rows.map(([r,i,level,prompt,answer,wrong,explanation])=>({
    id:'reach20-'+r+'-'+i,topic:topics[r-1],origin:subjects[r-1],reach:r,division:level,
    rank:level*2+1+(i%2)+(level===2&&i%3===0?1:0),prompt,answer,options:[answer,...wrong],explanation
  }));
  const view={id:'reach',name:'Reach for the Top',cards,topics,aliases:'reach for the top pack rftt schoolreach junior intermediate senior school quiz bowl',regions:[],periods:[],collections:{},group:'Trivia'};
  const byId=new Map(cards.map(c=>[c.id,c]));
  function art(n){
    return '<span aria-hidden="true" class="reach-art" style="--x:'+(n%4*100/3)+'%;--y:'+Math.floor(n/4)*100/3+'%"></span>';
  }
  function quiz(q,choices){
    return '<div class="ev-stage reach-stage">'+art(q.reach)+'<h2>'+esc(q.prompt)+'</h2></div>'+choices;
  }

  const formats=['Multiple choice','Recall aloud','Coach sheet'];
  const sizes=[10,25,50,100,0],storage='reach-practice-1';
  const levelCards=levels.map((_,i)=>cards.filter(q=>q.division===i));
  let level=0,format=0,size=25,run=null,loaded=false,screen='home',reveal=false,confirm=false;
  const countKnown=pool=>pool.filter(q=>record(q).known).length;
  function tile(){
    const known=countKnown(cards);
    return button('section:reach','<span class="picture">'+art(0)+'</span><span class="category-name">Reach for the Top</span>'+
      '<span class="category-info">'+icon('grid',15)+'15 topics <i></i> 684 questions</span>'+
      (known?'<span class="earned">'+icon('check',14)+known+' mastered</span>':'')+studio.progressBar(known,cards.length),'category');
  }
  function enter(){
    if(!loaded){
      const prefs=load(storage+'-prefs',{});
      if(levels[prefs.level])level=prefs.level;
      if(formats[prefs.format])format=prefs.format;
      if(sizes.includes(prefs.size))size=prefs.size;
      const old=load(storage,null);
      if(old&&levels[old.level]&&formats[old.format]&&old.ids?.length&&old.ids.every(id=>byId.has(id))&&old.i<old.ids.length)run=old;
      loaded=true;
    }
    screen='home';confirm=false;reveal=false;
  }
  function savePrefs(){save(storage+'-prefs',{level,format,size});}
  function persist(){save(storage,run);}
  function poolFor(l,t){
    return levelCards[l].filter(q=>t===0||(t===16?q.reach<=9:q.reach===t));
  }
  function title(t){return t===16?'Nine-pack mix':names[t];}
  function draw(l,t,limit){
    const pool=poolFor(l,t),count=Math.min(limit||pool.length,pool.length);
    // Shuffle equal-priority cards. Bring missed and unseen prompts back before known ones.
    const priority=q=>record(q).known?2:record(q).review?0:1;
    const ordered=shuffle(pool).sort((a,b)=>priority(a)-priority(b)||(record(a).seenAt||0)-(record(b).seenAt||0));
    if(t>0&&t<=15)return ordered.slice(0,count);
    const groups=Array.from({length:t===16?9:15},(_,i)=>ordered.filter(q=>q.reach===i+1));
    const result=[];
    // Include every core topic first. A long enough round also includes each extra subject.
    for(const index of [...shuffle([0,1,2,3,4,5,6,7,8]),...shuffle([9,10,11,12,13,14])]){
      if(index<groups.length&&result.length<count)result.push(groups[index].shift());
    }
    while(result.length<count){
      const ticket=[];
      groups.forEach((g,i)=>{if(g.length)for(let n=0;n<(frequency[i+1]||2);n++)ticket.push(i);});
      if(!ticket.length)break;
      result.push(groups[ticket[Math.floor(Math.random()*ticket.length)]].shift());
    }
    return shuffle(result);
  }
  function begin(t,again){
    if(again){
      level=run.level;format=run.format;size=run.size;savePrefs();
    }
    const items=again==='missed'?shuffle(run.ids.filter((_,i)=>!run.answers[i].right).map(id=>byId.get(id))):draw(level,t,size);
    if(!items.length)return;
    run={level,format,size,t,ids:items.map(q=>q.id),orders:items.map(()=>shuffle([0,1,2,3])),
      answers:[],i:0,done:false,review:again==='missed'};
    persist();resume();
  }
  function resume(){
    screen=run.done?'results':run.format===2?'sheet':'game';
    reveal=false;confirm=false;paint(true);
  }
  function choose(t){
    if(!Number.isInteger(t)||t<0||t>16)return;
    if(run&&!run.done&&run.format!==2){
      if(run.t===t&&run.level===level&&run.format===format&&run.size===size){resume();return;}
      if(run.answers.length){confirm=t;paint(true);return;}
    }
    begin(t);
  }
  function current(){
    const q=byId.get(run.ids[run.i]);
    return {...q,options:run.orders[run.i].map(n=>q.options[n])};
  }
  function topicTile(t){
    const batch=poolFor(level,t),n=batch.length,known=countKnown(batch);
    const badge=frequency[t]?'<span class="rp-tag">'+frequency[t]+'/9 packs</span>' :'';
    return button('reach:play-'+t,'<span class="picture">'+art(t)+'</span>'+badge+
      '<span class="category-name">'+esc(names[t])+'</span><span class="category-info">'+icon(t?'cards':'shuffle',15)+
      Math.min(size||n,n)+' of '+n+' questions</span>'+studio.progressBar(known,n),
      'category'+(t?'':' all-topics'));
  }
  function options(items,selected){return items.map(([key,label])=>'<option value="'+key+'"'+(key===selected?' selected':'')+'>'+esc(label)+'</option>').join('');}
  function home(){
    const pool=levelCards[level],known=countKnown(pool);
    const back=button('section:studies',icon('grid',16)+'Browse categories','text link browse-back');
    if(confirm!==false){
      return '<div class="bq-wrap">'+back+'<div class="panel centre"><h1>Replace your current round?</h1><p>'+
       esc(levels[run.level])+' · '+esc(title(run.t))+' · '+run.answers.length+' of '+run.ids.length+' answered. Your subject progress will stay saved.</p>'+
       '<div class="bq-actions">'+button('reach:cancel','Keep round')+button('reach:replace','Start '+esc(title(confirm)),'solid')+'</div></div></div>';
    }
    let carry='';
    if(run){
      const action=run.done?'See results':run.format===2?'Open sheet':'Resume';
      carry='<div class="rp-saved">'+icon('clock',18)+'<span>'+levels[run.level]+' · '+esc(title(run.t))+' · '+
        (run.format===2?run.ids.length+' questions':run.answers.length+' / '+run.ids.length+' answered')+'</span>'+
        button('reach:resume',action,'text link')+'</div>';
    }
    return '<div class="gallery rp-home">'+back+
      '<div class="directory-head"><div><h1>Reach for the Top</h1><p>15 topics · '+pool.length+' questions per level · '+known+' mastered in '+levels[level]+'</p></div>'+
      '<div class="rp-config"><label>Practice mode<select id="rp-mode">'+options(formats.map((f,i)=>[i,f]),format)+'</select></label>'+
      '<label>Round length<select id="rp-size">'+options(sizes.map(n=>[n,n?'Up to '+n:'All questions']),size)+'</select></label></div></div>'+
      '<div class="rp-levels" role="group" aria-label="Practice level">'+levels.map((l,i)=>button('reach:level-'+i,
      '<b>'+l+'</b><span>Grades '+grades[i]+'</span>','rp-level','aria-pressed="'+(i===level)+'"')).join('')+'</div>'+
      carry+'<div class="rp-note"><div><h2>Choose a topic</h2><p>Counts show how often a topic appeared in the nine packs you reviewed.</p></div>'+
      button('reach:play-16',icon('shuffle',18)+'Nine-pack mix','rp-quick')+'</div>'+
      '<div class="study-grid">'+Array.from({length:16},(_,i)=>topicTile(i)).join('')+'</div>'+
      '<p class="rp-foot">The nine-pack mix covers your nine core topics. All topics adds six more subjects. For a short round, the core topics come first. Your scores also count in each subject’s regular study pack.</p>'+
      '<small>Original practice questions by Étude. These practice levels are for study and do not determine competition eligibility.</small></div>';
  }
  const heading=()=>'<div class="bq-head"><h1>'+esc(title(run.t))+'</h1>'+button('reach:home','Save &amp; exit')+'</div>';
  function speech(q){
    let say=q.reach===1?'Spell the word '+q.answer+'. '+q.prompt.replace('How do you spell the word meaning','It means').replace('?','.')+' '+q.answer:q.prompt;
    if(q.reach===4||q.reach===9)say=say.replace(/(\d+)\/(\d+)/g,'$1 over $2').replaceAll('−',' minus ').replaceAll('×',' times ').replaceAll('÷',' divided by ').replaceAll('²',' squared ').replaceAll('+',' plus ').replaceAll('=',' equals ').replaceAll('%',' percent ');
    window.studyVoice.read(say,0.94,0,()=>{},()=>notice('Audio unavailable. You can still use the written clue.'));
  }
  function game(){
    const q=current(),answer=run.answers[run.i],mc=run.format===0;
    const score=run.answers.filter(r=>r.right).length;
    const ask=button('reach:hear',icon('volume',17)+(q.reach===1?'Hear the word':'Read aloud'),'rp-hear');
    const prompt='<div class="rp-line"><span class="eyebrow">'+esc(names[q.reach])+'</span>'+ask+'</div>';
    let controls='';
    if(mc)controls=choices({list:[q],i:0,answers:answer?[answer.value]:[]},!!answer);
    else if(!answer){
      if(q.reach===1)controls='<form class="rp-typing" id="rp-spelling"><input id="rp-word" aria-label="Your spelling" required maxlength="60" spellcheck="false" autocomplete="off" autocorrect="off" autocapitalize="none" placeholder="Type the word">'+
        '<button type="submit" class="solid">Check spelling</button></form>'+button('reach:pass','Show answer and mark missed','text link');
      else if(reveal)controls='<div class="feedback"><b>'+esc(q.answer)+'</b><p>'+esc(q.explanation)+'</p></div><div class="bq-actions">'+button('reach:no','Missed it · 1')+button('reach:yes','Got it · 2','solid')+'</div>';
      else controls='<div class="rp-recall"><p>Say your answer before revealing it.</p>'+button('reach:reveal','Reveal answer · Space','solid')+'</div>';
    }
    return '<div class="bq-wrap rp-round">'+heading()+'<article class="panel exercise bq-game">'+
      '<div class="bq-meta"><span>'+levels[run.level]+' · '+(run.i+1)+' of '+run.ids.length+'</span><span>'+score+' correct</span></div>'+
      progress(run.answers.length,run.ids.length)+prompt+quiz(q,controls)+
      (answer?'<div role="status" class="feedback '+(answer.right?'positive':'negative')+'"><strong>'+
       (answer.right?'✓ Correct · ':'Answer · ')+esc(q.answer)+'</strong>'+(answer.value&&!answer.right?'<p>Your answer was '+esc(answer.value)+'.</p>':'')+
       '<p>'+esc(q.explanation)+'</p></div>'+advanceControl(run.i===run.ids.length-1):mc?'<p class="bq-key">Choose an answer or press 1–4</p>':'')+
      '</article></div>';
  }
  function mark(value,right){
    if(screen!=='game'||run.answers.length>run.i)return;
    window.studyVoice.stop();
    const q=current();
    run.answers.push({value,right});persist();rememberGrade(q,right);
    reveal=false;paint(false);
    StudyPrefs.play(right?'right':'wrong',app.querySelector('.feedback'));
    app.querySelector('.advance-control button')?.focus({preventScroll:true});
    app.querySelector('.advance-control')?.scrollIntoView({block:'nearest'});
  }
  function spell(word){
    const value=word.trim();
    if(!value||screen!=='game'||run.format!==1||current().reach!==1)return;
    mark(value,value.toLowerCase()===current().answer.toLowerCase());
  }
  function results(){
    const right=run.answers.filter(a=>a.right).length,weak=new Map();
    run.ids.forEach((id,i)=>{
      if(run.answers[i].right)return;
      const q=byId.get(id);
      weak.set(q.reach,(weak.get(q.reach)||0)+1);
    });
    const sorted=[...weak].sort((a,b)=>b[1]-a[1]);
    return '<div class="panel bq-results rp-results">'+art(0)+'<p class="eyebrow">'+levels[run.level]+' · '+esc(title(run.t))+'</p>'+
      '<h1>'+Math.round(right*100/run.ids.length)+'% correct</h1><p>'+right+' of '+run.ids.length+' correct</p>'+
      (sorted.length?'<h2>Review next</h2><ul>'+sorted.map(([t,n])=>'<li>'+esc(names[t])+' <b>'+n+' missed</b></li>').join('')+'</ul>':'<p>Perfect round!</p>')+
      '<div class="bq-actions">'+(sorted.length?button('reach:retry','Retry missed questions','solid'):'')+button('reach:new','New round')+button('reach:home','Back to pack','text link')+'</div></div>';
  }
  function sheet(){
    const items=run.ids.map(id=>byId.get(id));
    return '<div class="rp-sheet bq-wrap">'+heading()+
      '<div class="panel"><div class="rp-line"><p class="eyebrow">Reach for the Top · '+levels[run.level]+' · '+items.length+' questions</p>'+
      '<div class="bq-actions">'+button('reach:new','New sheet')+button('reach:print','Print sheet','solid')+'</div></div>'+
      '<ol>'+items.map(q=>'<li><small>'+esc(names[q.reach])+'</small><p>'+esc(q.prompt)+'</p></li>').join('')+'</ol>'+
      '<div class="rp-key"><h2>Coach’s answer key</h2><ol>'+items.map(q=>'<li><strong>'+esc(q.answer)+'</strong> · '+esc(q.explanation)+'</li>').join('')+'</ol></div></div></div>';
  }
  function render(){
    if(!loaded)enter();
    app.innerHTML=screen==='home'?home():screen==='sheet'?sheet():screen==='results'?results():game();
    if(screen==='home'){
      document.getElementById('rp-mode')?.addEventListener('change',e=>{format=+e.target.value;savePrefs();});
      document.getElementById('rp-size')?.addEventListener('change',e=>{size=+e.target.value;savePrefs();paint(false);});
    }
    if(screen==='game'){
      document.getElementById('rp-spelling')?.addEventListener('submit',e=>{e.preventDefault();spell(document.getElementById('rp-word').value);});
    }
  }
  function paint(scroll){render();if(scroll)focusPage();}
  function act(a,v){
    if(a==='reach'&&v==='home'){window.studyVoice.stop();screen='home';confirm=false;paint(true);return;}
    if(screen==='home'){
      if(a!=='reach')return;
      if(v==='resume'&&run){resume();return;}
      if(v.startsWith('level-')&&levels[+v.slice(6)]){level=+v.slice(6);savePrefs();paint(false);return;}
      if(v.startsWith('play-')){choose(+v.slice(5));return;}
      if(v==='cancel'){confirm=false;paint(true);return;}
      if(v==='replace'&&confirm!==false){begin(confirm);return;}
      return;
    }
    if(v==='new'&&(screen==='results'||screen==='sheet')){begin(run.t,'new');return;}
    if(screen==='sheet'){if(v==='print')window.print();return;}
    if(screen==='results'){if(v==='retry')begin(run.t,'missed');return;}
    const q=current();
    if(v==='hear'){speech(q);return;}
    if(run.answers[run.i]){
      if(a!=='advance')return;
      window.studyVoice.stop();reveal=false;
      if(run.i===run.ids.length-1){run.done=true;screen='results';}
      else run.i++;
      persist();paint(true);return;
    }
    if(a==='choice'&&run.format===0&&q.options[+v]!=null){mark(q.options[+v],q.options[+v]===q.answer);return;}
    if(run.format!==1||a!=='reach')return;
    if(v==='pass'&&q.reach===1){mark('',false);return;}
    if(v==='reveal'&&q.reach!==1){reveal=true;paint(false);return;}
    if(reveal&&(v==='yes'||v==='no'))mark('',v==='yes');
  }
  function keys(e){
    if(screen!=='game'||!run||StudyPrefs.isOpen||modal.open||e.ctrlKey||e.metaKey||e.altKey||e.repeat||e.target.closest('input,textarea,select,a,summary'))return;
    if(run.answers[run.i]){
      if(['Enter','ArrowRight',' '].includes(e.key)&&(!e.target.closest('button')||e.target.closest('.advance-control'))){e.preventDefault();act('advance');}
    }else if(!run.format&&/^[1-4]$/.test(e.key)){e.preventDefault();act('choice',String(+e.key-1));}
    else if(run.format===1&&current().reach!==1){
      if(!reveal&&e.key===' '&&!e.target.closest('button')){e.preventDefault();act('reach','reveal');}
      else if(reveal&&['1','2'].includes(e.key)){e.preventDefault();act('reach',e.key==='1'?'no':'yes');}
    }
  }
  return {view,cards,topics,art,quiz,enter,render,act,keys,tile,draw};
})();

