
function saveGoal(){

const goal=document.getElementById("goalInput").value.trim();

if(goal===""){

alert("Please enter a dream.");

return;

}

let dreams=JSON.parse(localStorage.getItem("dreams"))||[];

dreams.push(goal);

localStorage.setItem("dreams",JSON.stringify(dreams));

localStorage.setItem("selectedDream",goal);

window.location.href="dreams.html";

}

function displayDreams(){

const dreams=JSON.parse(localStorage.getItem("dreams"))||[];

const container=document.getElementById("dreamContainer");

if(!container)return;

if(dreams.length===0){

container.innerHTML="<h3>No dreams added yet.</h3>";

return;

}

container.innerHTML="";

dreams.forEach((dream,index)=>{

container.innerHTML += `
<div class="card">

<h2>🌟 ${dream}</h2>

<button onclick="openDream(${index})">Open</button>

<button onclick="deleteDream(${index})">Delete</button>

</div>
`;

});

}

function openDream(index){

const dreams=JSON.parse(localStorage.getItem("dreams"))||[];

localStorage.setItem("selectedDream",dreams[index]);

window.location.href="dashboard.html";

}

function deleteDream(index){

let dreams=JSON.parse(localStorage.getItem("dreams"))||[];

dreams.splice(index,1);

localStorage.setItem("dreams",JSON.stringify(dreams));

displayDreams();

}

window.onload=function(){

if(document.getElementById("dreamContainer")){

displayDreams();

}

if(document.getElementById("goal")){

document.getElementById("goal").innerHTML=

localStorage.getItem("selectedDream");

}

};


if(document.getElementById("planList")){

const goal=(localStorage.getItem("selectedDream")||localStorage.getItem("goal")||"").toLowerCase();

document.getElementById("goalTitle").innerHTML=goal;

let plan=[];

if(goal.includes("house")){

plan=[
"Set your budget",
"Save every month",
"Research locations",
"Check loan eligibility",
"Visit properties",
"Buy your dream house"
];

}

else if(goal.includes("car")){

plan=[
"Choose your car",
"Plan finances",
"Save money",
"Compare loans",
"Take a test drive",
"Purchase your car"
];

}

else if(goal.includes("travel")){

plan=[
"Choose destination",
"Apply for passport",
"Save travel budget",
"Book flights",
"Book hotel",
"Enjoy your trip"
];

}

else if(goal.includes("save")){

plan=[
"Track expenses",
"Create budget",
"Save monthly",
"Avoid overspending",
"Invest wisely",
"Reach your goal"
];

}

else if(goal.includes("fit")){

plan=[
"Exercise daily",
"Eat healthy",
"Drink water",
"Sleep well",
"Track progress",
"Stay consistent"
];

}

else{

plan=[
"Define your dream",
"Research your goal",
"Break it into small tasks",
"Create a timeline",
"Take action",
"Achieve your dream"
];

}

let html="";

plan.forEach(step=>{

html+="<li>✅ "+step+"</li>";

});

document.getElementById("planList").innerHTML=html;

}