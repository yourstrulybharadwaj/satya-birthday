// Typing Animation
const text = "Happy Birthday Satya Kanna ❤️";
let i = 0;

function typeWriter(){
if(i < text.length){
document.querySelector(".typing").innerHTML += text.charAt(i);
i++;
setTimeout(typeWriter,70);
}
}
typeWriter();

// Envelope Animation
function openEnvelope(){
const envelope = document.querySelector(".envelope");
envelope.classList.add("open");

setTimeout(()=>{
document.getElementById("videoModal").style.display="flex";
document.getElementById("birthdayVideo").play();
},1000);
}

// Close Video
function closeVideo(){
document.getElementById("videoModal").style.display="none";
const vid=document.getElementById("birthdayVideo");
vid.pause();
vid.currentTime=0;

document.getElementById("loveLetter").style.display="block";
startConfetti();
}

// Confetti
function startConfetti(){
const canvas=document.getElementById("confetti");
const ctx=canvas.getContext("2d");
canvas.width=window.innerWidth;
canvas.height=window.innerHeight;

let particles=[];

for(let j=0;j<150;j++){
particles.push({
x:Math.random()*canvas.width,
y:Math.random()*canvas.height,
r:Math.random()*6+2,
d:Math.random()*3+1
});
}

function draw(){
ctx.clearRect(0,0,canvas.width,canvas.height);
ctx.fillStyle="pink";

particles.forEach(p=>{
ctx.beginPath();
ctx.arc(p.x,p.y,p.r,0,Math.PI*2);
ctx.fill();
p.y+=p.d;
if(p.y>canvas.height)p.y=0;
});

requestAnimationFrame(draw);
}
draw();
}