const sampleRoommates = [
  {name:"Aarav",age:20,course:"Computer Science",sleep:"early",study:"morning",clean:"very",social:"quiet",guests:"rare",noise:"quiet",bio:"A calm planner who likes an organised, peaceful space.",initials:"A"},
  {name:"Meera",age:19,course:"Design",sleep:"regular",study:"afternoon",clean:"moderate",social:"balanced",guests:"sometimes",noise:"moderate",bio:"Creative, friendly and happy with a balanced routine.",initials:"M"},
  {name:"Kabir",age:21,course:"Business Studies",sleep:"late",study:"night",clean:"relaxed",social:"social",guests:"often",noise:"lively",bio:"A night owl who enjoys a lively and social home.",initials:"K"},
  {name:"Ananya",age:20,course:"Psychology",sleep:"regular",study:"morning",clean:"very",social:"balanced",guests:"sometimes",noise:"quiet",bio:"Thoughtful and tidy, with a steady study routine.",initials:"A"},
  {name:"Ishaan",age:19,course:"Engineering",sleep:"late",study:"night",clean:"moderate",social:"quiet",guests:"rare",noise:"moderate",bio:"Independent and focused, usually productive after dark.",initials:"I"}
];
const fields = ["sleep","study","clean","social","guests","noise"];
const labels = {
 sleep:{early:"Early bird",regular:"Regular (10:30 PM–12:30 AM)",late:"Night owl"},
 study:{morning:"Morning",afternoon:"Afternoon",night:"Night"},
 clean:{very:"Very tidy",moderate:"Mostly tidy",relaxed:"Relaxed"},
 social:{quiet:"Quiet time",balanced:"A bit of both",social:"Very social"},
 guests:{rare:"Rarely",sometimes:"Sometimes",often:"Often"},
 noise:{quiet:"Quiet",moderate:"Moderate",lively:"Lively"}
};
const form=document.getElementById("match-form");
const results=document.getElementById("results");
const progressFill=document.getElementById("progress-fill");
const progressLabel=document.getElementById("progress-label");
let currentUser=null;
let rankedMatches=[];

function updateProgress(){
  const answered=fields.filter(field=>form.querySelector(`input[name="${field}"]:checked`)).length;
  const hasName=document.getElementById("nickname").value.trim().length>0;
  const percent=Math.round(((answered+(hasName?1:0))/(fields.length+1))*100);
  progressFill.style.width=percent+"%";
  progressLabel.textContent=percent+"% complete";
}
form.addEventListener("change",updateProgress);
document.getElementById("nickname").addEventListener("input",updateProgress);

function getAnswers(){
  const data={nickname:document.getElementById("nickname").value.trim()};
  fields.forEach(field=>{data[field]=form.querySelector(`input[name="${field}"]:checked`).value;});
  return data;
}
function compatibility(user,person){
  let points=0;
  fields.forEach(field=>{if(user[field]===person[field]) points+=1;});
  return Math.round((points/fields.length)*100);
}
function renderMatches(){
  const list=document.getElementById("match-list");
  list.innerHTML="";
  rankedMatches.forEach((item,index)=>{
    const button=document.createElement("button");
    button.type="button";
    button.className="match-item"+(index===0?" selected":"");
    button.style.width="100%";button.style.textAlign="left";button.style.border="0";button.style.background=index===0?"#f4f7f2":"transparent";button.style.font="inherit";
    button.innerHTML=`<span class="avatar">${item.person.initials}</span><span class="match-info"><b>${item.person.name}, ${item.person.age}</b><small>${item.person.course}</small></span><span class="score">${item.score}%<small>MATCH</small></span>`;
    button.addEventListener("click",()=>{document.querySelectorAll(".match-item").forEach(el=>el.classList.remove("selected"));button.classList.add("selected");renderComparison(item);});
    list.appendChild(button);
  });
  renderComparison(rankedMatches[0]);
}
function renderComparison(item){
  const person=item.person;
  const content=document.getElementById("comparison-content");
  const rows=fields.map(field=>`<div class="compare-row"><div><span>YOUR ${field.toUpperCase()}</span><b>${labels[field][currentUser[field]]}</b></div><div><span>${person.name.toUpperCase()}'S ${field.toUpperCase()}</span><b class="match-value">${labels[field][person[field]]}</b></div></div>`).join("");
  content.innerHTML=`<div class="match-summary"><div class="big-score">${item.score}%<small>COMPATIBILITY</small></div><div><b>${person.name}, ${person.age}</b><p>${person.course}</p></div></div>${rows}<div class="comparison-note">${person.bio} ${item.score>=67?"You share several preferences.":"You have some different routines—talking through expectations could help."}</div>`;
}
form.addEventListener("submit",event=>{
  event.preventDefault();
  if(!form.reportValidity()) return;
  currentUser=getAnswers();
  rankedMatches=sampleRoommates.map(person=>({person,score:compatibility(currentUser,person)})).sort((a,b)=>b.score-a.score);
  document.getElementById("welcome-title").textContent=`${currentUser.nickname}, meet your matches.`;
  renderMatches();
  results.classList.remove("hidden");
  results.scrollIntoView({behavior:"smooth",block:"start"});
});
document.getElementById("retake").addEventListener("click",()=>{
  form.reset();updateProgress();results.classList.add("hidden");document.getElementById("questionnaire").scrollIntoView({behavior:"smooth"});
});
