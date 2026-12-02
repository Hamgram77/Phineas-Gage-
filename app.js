const brainRegions={
frontal:{number:"01",location:"Front of the brain",title:"Frontal lobe",description:"Helps with planning, judgment, decision-making, self-control, movement, and aspects of personality. This is the region most associated with Gage’s injury.",functions:["Planning","Personality","Movement"]},
parietal:{number:"02",location:"Upper rear area",title:"Parietal lobe",description:"Processes touch, temperature, pain, and body position. It also helps combine sensory information and supports spatial awareness.",functions:["Touch","Spatial awareness","Body position"]},
temporal:{number:"03",location:"Along each side",title:"Temporal lobe",description:"Important for hearing, understanding language, forming memories, and recognizing objects and faces.",functions:["Hearing","Language","Memory"]},
occipital:{number:"04",location:"Back of the brain",title:"Occipital lobe",description:"The brain’s main visual-processing area. It helps interpret color, shape, motion, and the meaning of what the eyes detect.",functions:["Vision","Color","Motion"]},
cerebellum:{number:"05",location:"Low at the back",title:"Cerebellum",description:"Fine-tunes movement, balance, coordination, posture, and motor learning so actions become smooth and accurate.",functions:["Balance","Coordination","Motor learning"]},
stem:{number:"06",location:"Base of the brain",title:"Brain stem",description:"Connects the brain to the spinal cord and regulates vital automatic functions such as breathing, heart rate, sleep, and alertness.",functions:["Breathing","Heart rate","Alertness"]}}

const flashcards=[
["Which area of Gage’s brain was most affected?","The frontal lobe, especially the left frontal region."],
["What type of brain injury did Gage have?","An open, penetrating brain injury."],
["When and where did the accident happen?","September 13, 1848, near Cavendish, Vermont."],
["What caused the injury?","An explosion launched a 3-foot-7-inch, 13.25-pound tamping iron through his skull."],
["What physical abilities remained after the injury?","He could speak, remember, walk, eat, and dress himself, although he was weak during recovery."],
["What lasting physical injury did he have?","He lost vision in his left eye."],
["What psychological or behavioral changes were reported?","He was described as more impulsive, impatient, unreliable, and less respectful of social rules."],
["What does the frontal lobe help control?","Planning, judgment, decision-making, self-control, movement, and aspects of personality."],
["What does the parietal lobe do?","It processes touch and body position and supports spatial awareness."],
["What does the temporal lobe do?","It supports hearing, language, memory, and recognition."],
["What does the occipital lobe do?","It processes visual information."],
["What does the cerebellum do?","It fine-tunes balance, posture, coordination, and learned movement."],
["What does the brain stem do?","It regulates vital automatic functions such as breathing and heart rate."],
["What did whole-brain thinkers believe?","The brain works as an interconnected system, so regions influence one another."],
["What did localizers believe?","Specific brain regions make special contributions to specific functions."],
["What did Gage do at Barnum’s American Museum?","He reportedly exhibited himself and the tamping iron in New York."],
["Where did Gage work with horses after the accident?","At the livery stable of the Dartmouth Inn in Hanover, New Hampshire."],
["What job did Gage have in Chile?","He drove a six-horse stagecoach on demanding routes."],
["What work did Gage do in California?","He worked for farmers around Santa Clara."]]

const quizQuestions=[
{q:"Which brain region was most directly affected by Gage’s injury?",options:["Frontal lobe","Occipital lobe","Cerebellum","Brain stem"],answer:0,explanation:"The tamping iron passed through the frontal region, which is important for planning, judgment, and behavior."},
{q:"Gage’s wound is best classified as what kind of injury?",options:["A closed concussion","An open, penetrating brain injury","A spinal cord injury","A stroke"],answer:1,explanation:"The iron entered and exited the skull, making it an open, penetrating injury."},
{q:"Which ability did Gage retain after the accident?",options:["Vision in both eyes","Perfect balance","The ability to speak and remember","An unchanged personality"],answer:2,explanation:"He could speak and remember, and he was also able to walk, eat, and dress himself. He lost vision in his left eye."},
{q:"Which reported change best fits frontal-lobe damage?",options:["Loss of hearing only","Difficulty controlling impulses and planning","Inability to feel touch","Loss of all long-term memory"],answer:1,explanation:"The frontal lobe contributes to impulse control, planning, judgment, and socially appropriate behavior."},
{q:"Which region mainly processes visual information?",options:["Temporal lobe","Parietal lobe","Occipital lobe","Brain stem"],answer:2,explanation:"The occipital lobe at the back of the brain is the main visual-processing region."},
{q:"Which region helps coordinate balance and smooth movement?",options:["Cerebellum","Frontal lobe","Occipital lobe","Parietal lobe"],answer:0,explanation:"The cerebellum fine-tunes balance, posture, timing, and coordinated movement."},
{q:"What did localizers argue?",options:["The skull’s shape reveals character","The brain has no separate regions","Specific areas support specific functions","Only the brain stem affects behavior"],answer:2,explanation:"Localizers connected particular brain areas with particular functions. That is different from phrenology, which was not scientifically valid."},
{q:"What is the best modern summary of localization versus whole-brain thinking?",options:["Only localization is correct","Only whole-brain thinking is correct","Specialized regions work together in networks","Neither view has any evidence"],answer:2,explanation:"Modern neuroscience recognizes specialized contributions and widespread communication between regions."},
{q:"Which list includes all four of Gage’s post-accident jobs?",options:["Museum exhibit, livery stable worker, Chilean stagecoach driver, California farm worker","Teacher, museum curator, train engineer, doctor","Sailor, blacksmith, hotel owner, farmer","Railroad foreman, doctor, stagecoach owner, museum curator"],answer:0,explanation:"Remember the sequence: Museum → Stable → Stagecoach → Farm."},
{q:"Why is Gage’s story historically important?",options:["It proved people use only 10% of the brain","It showed personality is unrelated to the brain","It helped link the frontal lobe to behavior and personality","It proved phrenology was accurate"],answer:2,explanation:"The case became early evidence that injury to the frontal region could change judgment, social behavior, and personality."}]

const matchPairs=[
["Frontal lobe","Planning, judgment, impulse control, and personality"],["Parietal lobe","Touch, body position, and spatial awareness"],["Temporal lobe","Hearing, language, memory, and recognition"],["Occipital lobe","Visual processing"],["Cerebellum","Balance, coordination, and smooth movement"],["Brain stem","Breathing, heart rate, sleep, and alertness"],["Whole-brain view","Brain regions operate as an interconnected network"],["Localization","Particular regions make special contributions"],["Barnum’s museum","Exhibited himself and the tamping iron in New York"],["New Hampshire stable","Cared for horses at the Dartmouth Inn"],["Chile","Drove a six-horse stagecoach"],["Santa Clara, California","Worked for farmers"]]

const $=(selector,parent=document)=>parent.querySelector(selector)
const $$=(selector,parent=document)=>[...parent.querySelectorAll(selector)]
const shuffle=items=>[...items].sort(()=>Math.random()-.5)

const menuButton=$(".menu-button"),nav=$("#primary-nav")
menuButton.addEventListener("click",()=>{const open=menuButton.getAttribute("aria-expanded")==="true";menuButton.setAttribute("aria-expanded",String(!open));nav.classList.toggle("open",!open)})
function setView(view,{scroll=true}={}){$$("[data-view-panel]").forEach(panel=>panel.hidden=panel.dataset.viewPanel!==view);$$(".view-tab").forEach(tab=>{const active=tab.dataset.view===view;tab.classList.toggle("active",active);tab.setAttribute("aria-pressed",String(active))});nav.classList.remove("open");menuButton.setAttribute("aria-expanded","false");history.replaceState(null,"",view==="home"?"#top":`#${view}`);if(scroll)window.scrollTo({top:0,behavior:"smooth"})}
$$(".view-tab").forEach(tab=>tab.addEventListener("click",()=>setView(tab.dataset.view)))
$$("[data-open-view]").forEach(control=>control.addEventListener("click",event=>{event.preventDefault();setView(control.dataset.openView)}))
const initialView=location.hash.replace("#","")
if(["story","brain","jobs","study","sources"].includes(initialView))setView(initialView,{scroll:false})

function showRegion(key){const region=brainRegions[key];$("#region-number").textContent=region.number;$("#region-location").textContent=region.location;$("#region-title").textContent=region.title;$("#region-description").textContent=region.description;$("#region-functions").innerHTML=region.functions.map(item=>`<span>${item}</span>`).join("");$$(".brain-region").forEach(node=>node.classList.toggle("active",node.dataset.region===key))}
$$(".brain-region").forEach(region=>{region.addEventListener("click",()=>showRegion(region.dataset.region));region.addEventListener("keydown",event=>{if(event.key==="Enter"||event.key===" "){event.preventDefault();showRegion(region.dataset.region)}})})

const tabs=$$(".study-tabs [role=tab]")
tabs.forEach(tab=>tab.addEventListener("click",()=>{tabs.forEach(item=>{item.setAttribute("aria-selected",String(item===tab));item.tabIndex=item===tab?0:-1});$$(".study-panel").forEach(panel=>{const active=panel.id===tab.dataset.tab;panel.hidden=!active;panel.classList.toggle("active",active)})}))

let cardDeck=[...flashcards],cardIndex=0
const flashcard=$("#flashcard")
function renderCard(){flashcard.classList.remove("flipped");$("#flashcard-question").textContent=cardDeck[cardIndex][0];$("#flashcard-answer").textContent=cardDeck[cardIndex][1];$("#flashcard-progress").textContent=`Card ${cardIndex+1} of ${cardDeck.length}`}
flashcard.addEventListener("click",()=>flashcard.classList.toggle("flipped"))
$("#next-card").addEventListener("click",()=>{cardIndex=(cardIndex+1)%cardDeck.length;renderCard()})
$("#prev-card").addEventListener("click",()=>{cardIndex=(cardIndex-1+cardDeck.length)%cardDeck.length;renderCard()})
$("#shuffle-cards").addEventListener("click",()=>{cardDeck=shuffle(cardDeck);cardIndex=0;renderCard()})
renderCard()

let quizIndex=0,quizScore=0
function startQuiz(){quizIndex=0;quizScore=0;$("#quiz-intro").hidden=true;$("#quiz-results").hidden=true;$("#quiz-game").hidden=false;renderQuestion()}
function renderQuestion(){const item=quizQuestions[quizIndex];$("#quiz-progress").textContent=`Question ${quizIndex+1} of ${quizQuestions.length}`;$("#quiz-score").textContent=`${quizScore} correct`;$("#quiz-progress-bar").style.width=`${(quizIndex+1)/quizQuestions.length*100}%`;$("#quiz-question").textContent=item.q;$("#quiz-feedback").hidden=true;$("#next-question").hidden=true;$("#quiz-options").innerHTML=item.options.map((option,index)=>`<button class="answer-option" type="button" data-index="${index}">${option}</button>`).join("");$$(".answer-option",$("#quiz-options")).forEach(button=>button.addEventListener("click",answerQuestion))}
function answerQuestion(event){const choice=Number(event.currentTarget.dataset.index),item=quizQuestions[quizIndex];if(choice===item.answer)quizScore++;$$(".answer-option",$("#quiz-options")).forEach((button,index)=>{button.disabled=true;if(index===item.answer)button.classList.add("correct");else if(index===choice)button.classList.add("incorrect")});const feedback=$("#quiz-feedback");feedback.innerHTML=`<strong>${choice===item.answer?"Correct.":"Not quite."}</strong>${item.explanation}`;feedback.hidden=false;$("#quiz-score").textContent=`${quizScore} correct`;$("#next-question").hidden=false;$("#next-question").textContent=quizIndex===quizQuestions.length-1?"See results":"Next question"}
function finishQuiz(){$("#quiz-game").hidden=true;const percent=Math.round(quizScore/quizQuestions.length*100),message=percent>=90?"Excellent — you know this case.":percent>=70?"Good work — one more review will lock it in.":"Keep going — use the flashcards, then try again.";const results=$("#quiz-results");results.innerHTML=`<p class="eyebrow">Quiz complete</p><h3>${message}</h3><div class="result-score">${percent}%</div><p>${quizScore} of ${quizQuestions.length} correct</p><button class="button button-primary" type="button" id="retry-quiz">Try again</button>`;results.hidden=false;$("#retry-quiz").addEventListener("click",startQuiz)}
$("#start-quiz").addEventListener("click",startQuiz)
$("#next-question").addEventListener("click",()=>{quizIndex++;quizIndex<quizQuestions.length?renderQuestion():finishQuiz()})

let selectedTerm=null,selectedDefinition=null,matched=new Set()
function renderMatching(){selectedTerm=null;selectedDefinition=null;matched=new Set();const terms=shuffle(matchPairs.map((pair,id)=>({text:pair[0],id}))),definitions=shuffle(matchPairs.map((pair,id)=>({text:pair[1],id})));$("#match-terms").innerHTML=terms.map(item=>`<button class="match-item" type="button" data-id="${item.id}" data-kind="term">${item.text}</button>`).join("");$("#match-definitions").innerHTML=definitions.map(item=>`<button class="match-item" type="button" data-id="${item.id}" data-kind="definition">${item.text}</button>`).join("");$$(".match-item").forEach(item=>item.addEventListener("click",selectMatch));$("#match-complete").hidden=true;updateMatchStatus()}
function selectMatch(event){const button=event.currentTarget;if(button.classList.contains("matched"))return;const kind=button.dataset.kind,existing=kind==="term"?selectedTerm:selectedDefinition;if(existing)existing.classList.remove("selected");button.classList.add("selected");if(kind==="term")selectedTerm=button;else selectedDefinition=button;if(selectedTerm&&selectedDefinition)checkMatch()}
function checkMatch(){if(selectedTerm.dataset.id===selectedDefinition.dataset.id){const id=selectedTerm.dataset.id;matched.add(id);[selectedTerm,selectedDefinition].forEach(item=>{item.classList.remove("selected");item.classList.add("matched");item.disabled=true});selectedTerm=null;selectedDefinition=null;updateMatchStatus();if(matched.size===matchPairs.length)$("#match-complete").hidden=false}else{const wrong=[selectedTerm,selectedDefinition];wrong.forEach(item=>item.classList.add("wrong"));setTimeout(()=>{wrong.forEach(item=>item.classList.remove("wrong","selected"));selectedTerm=null;selectedDefinition=null},500)}}
function updateMatchStatus(){$("#match-status").textContent=`${matched.size} of ${matchPairs.length} pairs matched`}
$("#reset-matching").addEventListener("click",renderMatching)
$("#play-again").addEventListener("click",renderMatching)
renderMatching()
