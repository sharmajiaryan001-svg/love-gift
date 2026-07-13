// =========================
// GIFT OPENING
// =========================

function openGift() {

    const gift = document.getElementById("gift");

    gift.classList.add("open");

    createSparkles();

    setTimeout(() => {

        document.getElementById("giftPage").style.display = "none";

        document.getElementById("mainPage").style.display = "block";

    }, 1800);

}

// =========================
// OPEN PAGES
// =========================

function showPage(pageId){

    document.getElementById("mainPage").style.display="none";

    document.querySelectorAll(".page").forEach(page=>{

        page.style.display="none";

    });

    document.getElementById(pageId).style.display="block";

    window.scrollTo(0,0);

}

// =========================
// BACK BUTTON
// =========================

function goHome(){

    document.querySelectorAll(".page").forEach(page=>{

        page.style.display="none";

    });

    document.getElementById("mainPage").style.display="block";

}

// =========================
// LOVE QUOTES
// =========================

const quotes=[

"Every love story is beautiful, but ours is my favourite. ❤️",

"You are my today and all of my tomorrows. 💕",

"I still fall for you every single day. 🌹",

"My favourite place is beside you. ❤️",

"You complete my world. 🌎",

"I love you more than words can say. 💖",

"You are my forever and always. 💞",

"Every heartbeat reminds me of you. ❤️"

];

function changeQuote(){

const random=Math.floor(Math.random()*quotes.length);

document.getElementById("quote").innerHTML=quotes[random];

}

// =========================
// FLOATING HEARTS
// =========================

function createHeart(){

const heart=document.createElement("div");

heart.className="heart";

heart.innerHTML="❤️";

heart.style.left=Math.random()*100+"vw";

heart.style.fontSize=(18+Math.random()*20)+"px";

heart.style.animationDuration=(5+Math.random()*6)+"s";

document.getElementById("hearts").appendChild(heart);

setTimeout(()=>{

heart.remove();

},10000);

}

setInterval(createHeart,400);

// =========================
// SPARKLES
// =========================

function createSparkles(){

const container=document.getElementById("sparkles");

for(let i=0;i<120;i++){

const s=document.createElement("div");

s.className="sparkle";

s.style.left=Math.random()*100+"vw";

s.style.top=Math.random()*100+"vh";

s.style.background=`hsl(${Math.random()*360},100%,70%)`;

container.appendChild(s);

setTimeout(()=>{

s.remove();

},2000);

}

}

// =========================
// MUSIC
// =========================

const music=new Audio("music/romantic.mp3");

music.loop=true;

let playing=false;

document.getElementById("musicBtn").onclick=function(){

if(!playing){

music.play();

playing=true;

this.innerHTML="🔊";

}

else{

music.pause();

playing=false;

this.innerHTML="🎵";

}

};

// =========================
// TYPEWRITER EFFECT
// =========================

window.addEventListener("load",()=>{

const letter=document.getElementById("letterText");

if(letter){

const text=letter.innerHTML;

letter.innerHTML="";

let i=0;

function typing(){

if(i<text.length){

letter.innerHTML+=text.charAt(i);

i++;

setTimeout(typing,30);

}

}

setTimeout(typing,2500);

}

});

// =========================
// MEMORY IMAGE ZOOM
// =========================

document.querySelectorAll(".gallery img").forEach(img=>{

img.addEventListener("click",()=>{

if(img.classList.contains("zoom")){

img.classList.remove("zoom");

img.style.transform="scale(1)";

}

else{

document.querySelectorAll(".gallery img").forEach(i=>{

i.classList.remove("zoom");

i.style.transform="scale(1)";

});

img.classList.add("zoom");

img.style.transform="scale(1.3)";

}

});

});

// =========================
// FLOWERS
// =========================

function createFlower(){

const flower=document.createElement("div");

flower.innerHTML="🌸";

flower.style.position="fixed";

flower.style.left=Math.random()*100+"vw";

flower.style.top="-50px";

flower.style.fontSize=(18+Math.random()*15)+"px";

flower.style.animation="fall 8s linear";

flower.style.pointerEvents="none";

document.body.appendChild(flower);

setTimeout(()=>{

flower.remove();

},8000);

}

setInterval(createFlower,700);

// =========================
// FLOWER ANIMATION
// =========================

const style=document.createElement("style");

style.innerHTML=`

@keyframes fall{

0%{

transform:translateY(-50px) rotate(0deg);

}

100%{

transform:translateY(110vh) rotate(360deg);

}

}

`;

document.head.appendChild(style);
// =========================
// TOGETHER DAYS
// =========================
document.getElementById("daysCount").innerHTML =
"2 Years 9 Months ❤️";

// =========================
// SURPRISE
// =========================

function showSurprise(){

document.getElementById("surpriseScreen").style.display="flex";

confetti();

}

function closeSurprise(){

document.getElementById("surpriseScreen").style.display="none";

}

// =========================
// CONFETTI
// =========================

function confetti(){

for(let i=0;i<150;i++){

const c=document.createElement("div");

c.innerHTML="🎉";

c.style.position="fixed";

c.style.left=Math.random()*100+"vw";

c.style.top="-20px";

c.style.fontSize=(20+Math.random()*20)+"px";

c.style.animation="fall 5s linear";

document.body.appendChild(c);

setTimeout(()=>{

c.remove();

},5000);

}

}