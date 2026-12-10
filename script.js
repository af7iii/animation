(() => {
"use strict";
const scenes = [
{date:"25 DECEMBER 2025 · 5:35 PM",title:"The first time I saw her",caption:"I was standing with a cup of tea. She walked out of Unicafe in a red dress. We didn't speak, but the moment stayed.",theme:"cafe",a:24,b:69,move:"still",props:["☕","🏪"],float:"☁️",speech:"Some beginnings happen without a word.",sec:28},
{date:"JANUARY 2026",title:"A follow request",caption:"A small notification appeared. I followed her, and soon she followed me back.",theme:"night",a:31,b:65,move:"still",props:["📱","✨"],float:"💗",speech:"One tiny notification. A new chapter.",sec:24},
{date:"12 FEBRUARY 2026",title:"Our first conversation",caption:"One message turned into a conversation that carried us late into the night.",theme:"night",a:29,b:64,move:"still",props:["📱","🌙"],float:"💬",speech:"And suddenly, midnight didn't feel late.",sec:30},
{date:"SSC EXAM SEASON · 2026",title:"A little encouragement",caption:"Before the exams, her good-luck messages made the difficult days feel lighter.",theme:"day",a:28,b:65,move:"still",props:["📚","✏️"],float:"🤍",speech:"You've got this. Best of luck!",sec:26},
{date:"AFTER SSC · 2026",title:"A train ride, and her",caption:"The train moved forward while I kept checking my phone, hoping to talk to her.",theme:"train",a:28,b:68,move:"still",props:["🚆","🎒"],float:"📱",speech:"Every little update reminded me of her.",sec:26},
{date:"25 JUNE 2026 · 3:30–4:15 AM",title:"The confession",caption:"A football match was on. Neymar stepped onto the field. And then I finally said what I had been holding inside.",theme:"night",a:29,b:64,move:"still",props:["⚽","📱"],float:"💗",speech:"“I really like you.”  ·  “Achha.”",sec:34},
{date:"15 JULY 2026",title:"An awkward little meeting",caption:"At the intersection, we saw each other. Nervousness took over and she said…",theme:"day",a:39,b:58,move:"walk",props:["🚦","🌿"],float:"💨",speech:"“Dur! Dur! Dur!”",sec:25},
{date:"1 AUGUST 2026",title:"Roses and chocolates",caption:"At the restaurant, I brought her roses and chocolates. A small gesture, carrying a lot of feeling.",theme:"cafe",a:36,b:57,move:"still",props:["🌹","🍫"],float:"💐",speech:"A little something, just for you.",sec:28},
{date:"30 AUGUST 2026",title:"An unexpected Unicafe day",caption:"We met unexpectedly. I noticed every little detail, but saved my compliments for a message later.",theme:"cafe",a:35,b:57,move:"still",props:["☕","🌸"],float:"💬",speech:"I wanted to remember every second.",sec:26},
{date:"22–25 SEPTEMBER 2026",title:"Sylhet, and a message",caption:"During the Sylhet trip, photos and distance made me think. Then, on the way back, her words changed everything.",theme:"day",a:24,b:69,move:"walk",props:["⛰️","📷"],float:"💗",speech:"“I LIKE YOUH!”",sec:32},
{date:"10 OCTOBER 2026",title:"Two little ILYs",caption:"A day when two simple words were finally said and returned.",theme:"night",a:38,b:56,move:"still",props:["🌙","💬"],float:"🤍",speech:"“I love you.”  ·  “I love you too.”",sec:24},
{date:"11 OCTOBER 2026",title:"A locket to keep",caption:"She gave me a locket. Something small that suddenly meant a lot.",theme:"day",a:37,b:57,move:"still",props:["🎁","✨"],float:"📿",speech:"A keepsake. A little piece of her.",sec:25},
{date:"18–20 OCTOBER 2026",title:"Learning about boundaries",caption:"I made mistakes by being overly friendly with other girls. We had a difficult moment, then talked. Trust needs actions, not only words.",theme:"night",a:30,b:66,move:"still",props:["📱","🌧️"],float:"🤍",speech:"I need to show you, not just say it.",sec:34},
{date:"9–13 NOVEMBER 2026",title:"Her birthday",caption:"Planning gifts, choosing a bouquet, and sharing our first selfie. Every detail felt special.",theme:"cafe",a:34,b:59,move:"still",props:["🎂","💐"],float:"📸",speech:"Happy birthday, Arshiya. 🤍",sec:30},
{date:"18 NOVEMBER 2026",title:"A promise to do better",caption:"Another misunderstanding reminded me that love also means listening, respecting boundaries, and taking responsibility.",theme:"night",a:30,b:65,move:"still",props:["🌙","💌"],float:"🤍",speech:"I will be more thoughtful with your trust.",sec:30},
{date:"28 NOVEMBER 2026 · 3:46–5:45 PM",title:"The sunflower date",caption:"A rickshaw ride, her saree, holding hands, our first proper couple photos, and a gajra. At goodbye, the world seemed to fade away.",theme:"park",a:37,b:56,move:"walk",props:["🌻","🌼"],float:"🤍",speech:"I wish that evening could last a little longer.",sec:42,finale:true},
{date:"10 DECEMBER 2026 — PRESENT",title:"Our little everyday things",caption:"Good mornings, good nights, small updates, and the comfort of having each other in ordinary moments.",theme:"night",a:38,b:56,move:"still",props:["🌙","📱"],float:"💗",speech:"The little things became our favourite things.",sec:36}
];
const $=id=>document.getElementById(id);
const stage=$("stage"), a=$("afinur"), b=$("arshiya");
let index=0, playing=false, elapsed=0, timer=null;
const total=480, durations=scenes.map(s=>s.sec), sum=durations.reduce((x,y)=>x+y,0);
const scale=total/sum;
const times=durations.map(x=>x*scale);
function format(t){let m=Math.floor(t/60),s=Math.floor(t%60);return String(m).padStart(2,"0")+":"+String(s).padStart(2,"0")}
function showScene(i){
 index=Math.max(0,Math.min(scenes.length-1,i));const s=scenes[index];
 stage.className="stage "+s.theme+(s.finale?" blackwhite":"");
 $("date").textContent=s.date;$("sceneTitle").textContent=s.title;$("caption").textContent=s.caption;
 $("sceneNumber").textContent=String(index+1).padStart(2,"0");
 a.style.left=s.a+"%";b.style.left=s.b+"%";
 a.classList.remove("walking","sit","turn","wave");b.classList.remove("walking","sit","turn","wave");
 if(s.move==="walk"){a.classList.add("walking");b.classList.add("walking")}
 if(s.finale){a.classList.add("walking");b.classList.add("walking")}
 $("sceneProps").innerHTML=s.props.map((p,j)=>`<span class="prop ${["one","two","three"][j%3]}">${p}</span>`).join("");
 $("propFloat").textContent=s.float;$("propFloat").classList.add("show");
 $("speech").textContent=s.speech;$("speech").classList.add("show");
 setTimeout(()=>$("propFloat").classList.remove("show"),1900);
 const start=times.slice(0,index).reduce((x,y)=>x+y,0);
 elapsed=start;updateClock();
}
function updateClock(){
 const p=Math.min(100,elapsed/total*100);$("progressFill").style.width=p+"%";
 $("clock").textContent=format(elapsed)+" / 08:00";
}
function tick(){
 elapsed+=.2;
 let acc=0,next=0;
 for(let i=0;i<times.length;i++){acc+=times[i];if(elapsed<acc){next=i;break}next=i+1}
 if(next>=scenes.length){elapsed=total;updateClock();pause();$("play").innerHTML="↻ <span>Replay Story</span>";return}
 if(next!==index)showScene(next);
 updateClock();
}
function play(){if(playing){pause();return}if(elapsed>=total){elapsed=0;showScene(0)}
 playing=true;$("play").innerHTML="Ⅱ <span>Pause</span>";
 timer=setInterval(tick,200)}
function pause(){playing=false;clearInterval(timer);timer=null;$("play").innerHTML="▶ <span>Play Story</span>"}
$("play").addEventListener("click",play);
$("prev").addEventListener("click",()=>{pause();showScene(index-1)});
$("next").addEventListener("click",()=>{pause();showScene(index+1)});
$("restart").addEventListener("click",()=>{pause();showScene(0)});
showScene(0);
})();
