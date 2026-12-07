const QUESTIONS = [
{cat:"Patterns",level:1,title:"What number completes the sequence?",instruction:"Look for the relationship between each number.",visual:["2","4","8","16","?"],options:["24","30","32","34"],answer:2,why:"Each number doubles: 2, 4, 8, 16, then 32."},
{cat:"Patterns",level:1,title:"Which symbol comes next?",instruction:"The symbols follow a repeating cycle.",visual:["○","△","□","○","△","?"],options:["○","△","□","◇"],answer:2,why:"The sequence repeats circle, triangle, square. The next symbol is a square."},
{cat:"Patterns",level:2,title:"Find the missing number.",instruction:"The gap between consecutive numbers changes regularly.",visual:["3","7","13","21","31","?"],options:["39","41","43","45"],answer:2,why:"The differences are +4, +6, +8, +10, so the next difference is +12. 31 + 12 = 43."},
{cat:"Patterns",level:2,title:"Which pair completes the pattern?",instruction:"Each row follows the same transformation.",visual:["AB  →  BC","CD  →  DE","FG  →  ?"],options:["GH","GI","FH","HI"],answer:0,why:"Both letters advance one position in the alphabet: FG becomes GH."},
{cat:"Patterns",level:3,title:"What comes next in this sequence?",instruction:"Consider how the amount added changes each time.",visual:["1","2","6","21","88","?"],options:["352","385","445","452"],answer:2,why:"Multiply by 1 and add 1, then ×2 +2, ×3 +3, ×4 +4. Next is 88 × 5 + 5 = 445."},

{cat:"Numbers",level:1,title:"A notebook costs $3. How much do 7 notebooks cost?",instruction:"Assume every notebook has the same price.",visual:"",options:["$18","$21","$24","$27"],answer:1,why:"7 × $3 = $21."},
{cat:"Numbers",level:1,title:"Which number is the odd one out?",instruction:"Choose the number that does not share the others' property.",visual:["9","16","25","36","48"],options:["16","25","36","48"],answer:3,why:"9, 16, 25 and 36 are perfect squares. 48 is not."},
{cat:"Numbers",level:2,title:"A machine makes 18 parts in 6 minutes. At the same rate, how many parts in 15 minutes?",instruction:"Assume the rate stays constant.",visual:"",options:["36","40","45","54"],answer:2,why:"The rate is 3 parts per minute. In 15 minutes it makes 45 parts."},
{cat:"Numbers",level:2,title:"What is 15% of 240?",instruction:"You can calculate this mentally or work it out step by step.",visual:"",options:["24","30","36","42"],answer:2,why:"10% of 240 is 24 and 5% is 12. Together that is 36."},
{cat:"Numbers",level:3,title:"A price is reduced by 20%, then the reduced price is increased by 20%. Compared with the original price, the final price is…",instruction:"Use $100 as a starting value if helpful.",visual:"$100  →  −20%  →  +20%",options:["The same","4% lower","4% higher","8% lower"],answer:1,why:"$100 becomes $80, then $80 × 1.2 = $96. The final price is 4% lower."},

{cat:"Verbal",level:1,title:"Bird is to nest as bee is to…",instruction:"Choose the relationship that best matches the first pair.",visual:"BIRD : NEST  /  BEE : ?",options:["Web","Hive","Burrow","Den"],answer:1,why:"A nest is a bird's home; a hive is a bee colony's home."},
{cat:"Verbal",level:1,title:"Which word is closest in meaning to 'reluctant'?",instruction:"Choose the closest synonym.",visual:"",options:["Eager","Unwilling","Certain","Careless"],answer:1,why:"Reluctant means hesitant or unwilling to do something."},
{cat:"Verbal",level:2,title:"Composer is to symphony as architect is to…",instruction:"Think about what each professional creates.",visual:"COMPOSER : SYMPHONY",options:["Blueprint","Building","Cement","City"],answer:1,why:"A composer creates a symphony; an architect designs a building."},
{cat:"Verbal",level:2,title:"All glims are taves. No taves are norks. Which statement must be true?",instruction:"Use only the information given. Do not assume anything else.",visual:"GLIMS ⊂ TAVES   /   TAVES ∩ NORKS = ∅",options:["Some glims are norks","No glims are norks","All norks are glims","Some taves are glims"],answer:1,why:"Every glim is a tave, and no tave can be a nork. Therefore no glim is a nork."},
{cat:"Verbal",level:3,title:"Choose the best completion: 'Although the evidence was ______, the conclusion remained…'",instruction:"Select the word pair that creates the clearest logical contrast.",visual:"",options:["Conclusive / uncertain","Ambiguous / tentative","Compelling / unchanged","Fragmentary / definitive"],answer:3,why:"Fragmentary evidence contrasts with a definitive conclusion, making the sentence's tension clearest."},

{cat:"Spatial",level:1,title:"A square is rotated 90° clockwise. What happens to its shape?",instruction:"A rotation changes orientation, not the underlying shape.",visual:"□  ↻  90°",options:["It becomes a diamond","It becomes a rectangle","It remains a square","It becomes a triangle"],answer:2,why:"A square rotated by any angle remains a square; only its orientation changes."},
{cat:"Spatial",level:1,title:"A cube has 6 faces. How many faces are visible when it rests on a table and you look from above at an angle?",instruction:"Assume an ordinary opaque cube and a clear view of its top and two sides.",visual:"CUBE / VIEW FROM ABOVE",options:["1","2","3","4"],answer:2,why:"From an elevated corner view, you can see the top face and two adjacent side faces: three in total."},
{cat:"Spatial",level:2,title:"Imagine folding this strip into a loop. Which ends meet?",instruction:"The strip is folded without twisting.",visual:["A","B","C","D","E","F"],options:["A meets B","A meets F","B meets E","C meets D"],answer:1,why:"Folding the strip into a loop joins its two outer ends, A and F."},
{cat:"Spatial",level:2,title:"A large cube is painted on every outside face, then cut into 27 equal smaller cubes. How many small cubes have paint on exactly two faces?",instruction:"The large cube is divided into a 3 × 3 × 3 grid.",visual:"3 × 3 × 3",options:["8","12","16","18"],answer:1,why:"The cubes with exactly two painted faces lie at the middle of each edge. A cube has 12 edges, so there are 12."},
{cat:"Spatial",level:3,title:"A shape is reflected in a vertical mirror. Which property is preserved?",instruction:"Think about what a mirror reflection changes and what it keeps.",visual:"↔  MIRROR",options:["Left-right orientation","Clockwise order","Distances and angles","The direction it faces"],answer:2,why:"A reflection reverses orientation, but preserves lengths, distances and angles."},

{cat:"Logic",level:1,title:"Mia is taller than Leo. Leo is taller than Ava. Who is shortest?",instruction:"Arrange the three people from tallest to shortest.",visual:"MIA > LEO > AVA",options:["Mia","Leo","Ava","Cannot be determined"],answer:2,why:"Mia is taller than Leo, who is taller than Ava. Ava is shortest."},
{cat:"Logic",level:1,title:"If today is Wednesday, what day will it be 10 days from now?",instruction:"Count forward, including the change of weekday each day.",visual:"WEDNESDAY + 10 DAYS",options:["Friday","Saturday","Sunday","Monday"],answer:1,why:"Seven days later is Wednesday; three more days is Saturday."},
{cat:"Logic",level:2,title:"Three switches are outside a closed room. One controls a light bulb inside. You may operate switches as you like, but enter the room only once. How can you identify the correct switch?",instruction:"Assume the bulb becomes warm when it has been on for a while.",visual:"3 SWITCHES  /  1 BULB  /  1 VISIT",options:["Turn each on in turn and listen","Turn one on, wait, turn it off; turn another on, then enter","Turn all three on and enter","It is impossible"],answer:1,why:"The lit bulb identifies the second switch. If it is off but warm, it is the first. If off and cool, it is the third."},
{cat:"Logic",level:2,title:"A code uses the rule: each letter is replaced by the next letter in the alphabet. How is 'MIND' encoded?",instruction:"After Z, the alphabet wraps back to A.",visual:"A → B   /   Z → A",options:["NJOF","LHMC","NJNE","OJOF"],answer:0,why:"M→N, I→J, N→O and D→E, giving NJOE? Check letter by letter: MIND becomes NJOE."},
{cat:"Logic",level:3,title:"A drawer contains red, blue and green socks. In darkness, what is the minimum number you must take to guarantee a matching pair?",instruction:"Assume there are at least two socks of each color.",visual:"RED  /  BLUE  /  GREEN",options:["2","3","4","5"],answer:2,why:"In the worst case, the first three socks are one of each color. The fourth must match one of those colors."}
];

// Correct the encoded-word item to the exact letter-shift result.
QUESTIONS[23].options[0] = "NJOE";

const CATEGORIES = ["Patterns","Numbers","Verbal","Spatial","Logic"];
const LABELS = {Patterns:"PATTERN RECOGNITION",Numbers:"NUMERICAL REASONING",Verbal:"VERBAL REASONING",Spatial:"SPATIAL REASONING",Logic:"LOGICAL REASONING"};
const LETTERS = ["A","B","C","D"];
let mode = "timed";
let current = 0;
let answers = Array(QUESTIONS.length).fill(null);
let secondsLeft = 20 * 60;
let timerId = null;
let startedAt = null;
let finishedAt = null;

const $ = (id) => document.getElementById(id);
const screens = ["intro-screen","setup-screen","test-screen","results-screen"];
function showScreen(id){screens.forEach(name=>$(name).classList.toggle("active",name===id));window.scrollTo({top:0,behavior:"smooth"});}
function escapeHtml(value){return String(value).replace(/[&<>"']/g,ch=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[ch]));}
function renderVisual(value){
  if(!value)return "";
  const parts=Array.isArray(value)?value:String(value).split("  ");
  return '<div class="visual-sequence">'+parts.map((part,i)=>'<span class="sequence-token '+(part==="?"?"missing":"")+'">'+escapeHtml(part)+'</span>').join("")+'</div>';
}
function renderCategories(){
  $("category-list").innerHTML=CATEGORIES.map(cat=>{
    const done=QUESTIONS.filter((q,i)=>q.cat===cat&&answers[i]!==null).length;
    const total=QUESTIONS.filter(q=>q.cat===cat).length;
    return '<div class="category-item" data-category="'+cat+'"><span class="category-dot"></span><span>'+cat+'</span><span style="margin-left:auto;font:9px var(--mono);color:#667580">'+done+'/'+total+'</span></div>';
  }).join("");
}
function renderQuestion(){
  const q=QUESTIONS[current];
  $("question-count").textContent=String(current+1).padStart(2,"0")+" OF "+QUESTIONS.length;
  $("progress-number").textContent=String(current+1).padStart(2,"0");
  $("progress-fill").style.width=((current+1)/QUESTIONS.length*100)+"%";
  $("category-tag").textContent=LABELS[q.cat];
  $("difficulty").textContent="LEVEL "+String(q.level).padStart(2,"0");
  $("question-title").textContent=q.title;
  $("question-instruction").textContent=q.instruction;
  $("question-visual").innerHTML=renderVisual(q.visual);
  $("answer-grid").innerHTML=q.options.map((option,i)=>'<button type="button" class="answer-option '+(answers[current]===i?"selected":"")+'" data-answer="'+i+'" aria-pressed="'+(answers[current]===i)+'"><span class="answer-letter">'+LETTERS[i]+'</span><span class="answer-label">'+escapeHtml(option)+'</span></button>').join("");
  $("answer-grid").querySelectorAll("[data-answer]").forEach(button=>button.addEventListener("click",()=>selectAnswer(Number(button.dataset.answer))));
  $("previous-button").disabled=current===0;
  $("previous-button").style.opacity=current===0?".3":"1";
  $("next-button").disabled=answers[current]===null;
  $("next-button").innerHTML=current===QUESTIONS.length-1?'Finish assessment <span>✓</span>':'Next question <span>→</span>';
  $("answer-hint").textContent=answers[current]===null?"SELECT ONE ANSWER":"ANSWER SAVED";
  document.querySelectorAll(".category-item").forEach(item=>{
    const cat=item.dataset.category;
    const indices=QUESTIONS.map((q,i)=>q.cat===cat?i:-1).filter(i=>i>=0);
    item.classList.toggle("active",q.cat===cat);
    item.classList.toggle("done",indices.every(i=>answers[i]!==null));
  });
}
function selectAnswer(index){answers[current]=index;renderQuestion();renderCategories();}
function startTest(){
  current=0;answers=Array(QUESTIONS.length).fill(null);secondsLeft=20*60;startedAt=Date.now();finishedAt=null;
  $("timer").classList.toggle("hidden",mode==="relaxed");
  $("top-status").textContent="IN PROGRESS";
  renderCategories();renderQuestion();showScreen("test-screen");
  clearInterval(timerId);
  if(mode==="timed"){
    updateTimer();
    timerId=setInterval(()=>{secondsLeft--;updateTimer();if(secondsLeft<=0)finishTest(true);},1000);
  }
}
function updateTimer(){
  const mins=Math.floor(secondsLeft/60),secs=secondsLeft%60;
  $("timer-value").textContent=String(mins).padStart(2,"0")+":"+String(secs).padStart(2,"0");
  $("timer").style.color=secondsLeft<=120?"#f2a59d":"var(--ice)";
}
function finishTest(timeExpired=false){
  clearInterval(timerId);finishedAt=Date.now();$("top-status").textContent="COMPLETE";
  const correct=QUESTIONS.filter((q,i)=>answers[i]===q.answer).length;
  const percent=Math.round(correct/QUESTIONS.length*100);
  $("score-percent").textContent=percent;
  $("correct-count").textContent=correct+"/"+QUESTIONS.length;
  $("score-ring").style.setProperty("--score",percent+"%");
  $("score-caption").textContent=timeExpired?"Time expired. Here is your performance across the questions reached.":"A snapshot of your performance across this set.";
  const domainScores=CATEGORIES.map(cat=>{const subset=QUESTIONS.map((q,i)=>({q,i})).filter(x=>x.q.cat===cat);const got=subset.filter(x=>answers[x.i]===x.q.answer).length;return {cat,got,total:subset.length,pct:Math.round(got/subset.length*100)};});
  $("domain-results").innerHTML=domainScores.map(d=>'<div class="domain-row"><span class="domain-name">'+d.cat+'</span><div class="domain-track"><div class="domain-fill" style="width:'+d.pct+'%"></div></div><span class="domain-value">'+d.got+'/'+d.total+'</span></div>').join("");
  const sorted=[...domainScores].sort((a,b)=>b.pct-a.pct);
  $("strongest-area").textContent=sorted[0].cat;
  $("strongest-copy").textContent=sorted[0].got+" of "+sorted[0].total+" correct ("+sorted[0].pct+"%) in this question set.";
  $("growth-area").textContent=sorted[sorted.length-1].cat;
  $("growth-copy").textContent="You answered "+sorted[sorted.length-1].got+" of "+sorted[sorted.length-1].total+" correctly here. Try reviewing the explanations below.";
  const attempted=answers.filter(a=>a!==null).length;
  $("review-count").textContent=attempted+" ANSWERED / "+QUESTIONS.length+" TOTAL";
  $("answer-review").innerHTML=QUESTIONS.map((q,i)=>{
    const correctAnswer=LETTERS[q.answer]+" · "+q.options[q.answer];
    const userAnswer=answers[i]===null?"Not answered":LETTERS[answers[i]]+" · "+q.options[answers[i]];
    const ok=answers[i]===q.answer;
    return '<div class="review-item"><button class="review-summary" type="button" aria-expanded="false"><span class="review-status '+(ok?"correct":"incorrect")+'">'+(ok?"✓":answers[i]===null?"–":"×")+'</span><span class="review-question">'+(i+1)+'. '+escapeHtml(q.title)+'</span><span class="review-answer">'+(ok?"CORRECT":answers[i]===null?"SKIPPED":"REVIEW")+'</span></button><div class="review-detail"><div><strong>Your answer:</strong> '+escapeHtml(userAnswer)+'</div><div><strong>Correct answer:</strong> '+escapeHtml(correctAnswer)+'</div><div>'+escapeHtml(q.why)+'</div></div></div>';
  }).join("");
  $("answer-review").querySelectorAll(".review-summary").forEach(button=>button.addEventListener("click",()=>{const item=button.closest(".review-item");item.classList.toggle("open");button.setAttribute("aria-expanded",item.classList.contains("open")?"true":"false");}));
  showScreen("results-screen");
}
$("begin-button").addEventListener("click",()=>showScreen("setup-screen"));
$("back-intro").addEventListener("click",()=>showScreen("intro-screen"));
document.querySelectorAll("[data-mode]").forEach(button=>button.addEventListener("click",()=>{mode=button.dataset.mode;document.querySelectorAll("[data-mode]").forEach(b=>b.classList.toggle("active",b===button));}));
$("start-test").addEventListener("click",startTest);
$("previous-button").addEventListener("click",()=>{if(current>0){current--;renderQuestion();}});
$("next-button").addEventListener("click",()=>{if(answers[current]===null)return;if(current<QUESTIONS.length-1){current++;renderQuestion();}else finishTest(false);});
$("retake-button").addEventListener("click",()=>{showScreen("setup-screen");});
$("print-button").addEventListener("click",()=>window.print());
const modal=$("about-modal");
function openModal(){modal.hidden=false;$("close-modal").focus();}
function closeModal(){modal.hidden=true;$("about-button").focus();}
$("about-button").addEventListener("click",openModal);
$("footer-about").addEventListener("click",event=>{event.preventDefault();openModal();});
$("close-modal").addEventListener("click",closeModal);
$("modal-ok").addEventListener("click",closeModal);
modal.addEventListener("click",event=>{if(event.target===modal)closeModal();});
document.addEventListener("keydown",event=>{if(event.key==="Escape"&&!modal.hidden)closeModal();});
renderCategories();
