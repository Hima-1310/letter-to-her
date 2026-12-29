"use strict";

// Change this to the recipient's name, for example: "My love".
const recipient = "Hie Papa";
// Each illustration is an isolated doodle based on the supplied artwork.
// The 2 x 2 sticker atlases have four drawings each; CSS displays one at a time.
const chapters = [
  { title:"Hie Papa", cover:true },
  { title:"Please forgive me", top:"Please forgive me. ♡", bottom:"A small word from a really big heart.", photo:3023, alt:"Original paper pop-up, a blushing character and SORRY flags", message:"I know no book can undo what happened. But I wanted to put into words how sincerely sorry I am. This comes from the part of my heart that cares about you and wants to do better.", note:"I hope you can feel the honesty in every word." },
  { title:"I want to see you smile", top:"I don't want to say just sorry…", bottom:"I want to be a reason you smile again. ♡", photo:3024, alt:"Original crying character peeking out of a brown box", message:"I don't want to hide behind a simple apology. I want to listen, understand, and show that I care through my actions. Your happiness matters to me, even when you need to find it in your own time.", note:"You deserve happiness and peace." },
  { title:"You mean so much to me", top:"I may have made you feel less important…", bottom:"But you are one of the most important people in my life.", photo:3025, alt:"Original sad character on a brick wall beside a red heart balloon", message:"If I ever made you feel unimportant, I am deeply sorry. I never want you to question your worth because of the way I behave. I value you, your feelings and all the little things that make you who you are.", note:"I really don't want to lose what we have." },
  { title:"I understand your hurt", top:"You're angry, sad or upset… and I understand.", bottom:"I wish I could take away the pain. Really sorry.", photo:3026, alt:"Original drawing of one character apologizing to an upset character", message:"You have every right to feel the way you feel. I know that what I did hurt you. I wish I could take that pain away, but I cannot pretend it never happened. What I can do is listen to you without making excuses.", note:"Your feelings are completely valid." },
  { title:"My favourite chapter", top:"I keep replaying our moments…", bottom:"Every time, I realise how much you mean to me.", photo:3027, alt:"Original two characters under a pink blanket with a favourite chapter note", message:"All the laughter, conversations and little moments we shared still mean so much to me. Thinking about them makes me grateful, and reminds me that the people we care about deserve our kindness and attention.", note:"I cherish those memories." },
  { title:"If there is another chance", top:"If you're ready, I hope I can have one more chance…", bottom:"You are so special to me. ♡", photo:3028, alt:"Original crying character holding a pink heart", message:"You are not just someone I care about. You are someone I hoped to share my future with. I hope there is a chance for me to prove my care through the way I treat you, but I will respect your decision.", note:"I hope for another chapter, not a demanded answer." },
  { title:"I'm sorry for your tears", top:"I know I hurt you, and it must have felt really bad.", bottom:"I'm so sorry for all the tears you had.", photo:3029, alt:"Original crying character holding a Please Forgive Me sign", message:"I wish I had been more thoughtful before I spoke or acted. You didn't deserve to feel hurt or alone. I cannot change the past, but I can take responsibility for it and learn from it.", note:"I am truly, deeply sorry." },
  { title:"I made a mistake", top:"I made a mistake. Not because I didn't care…", bottom:"I cared, but I got it wrong.", photo:3030, alt:"Original sad character holding a flower beside an I Care sign", message:"My feelings are not an excuse for my mistake. No matter how much I care, I am responsible for the way I act. I want to be honest with myself, apologise without excuses and make better choices.", note:"I care about you, and I want to show it properly." },
  { title:"Less words, more actions", extra:"I want to do better.", icon:"✿", caption:"One day, one thoughtful action at a time.", message:"I will work on listening before reacting, communicating honestly, and treating your feelings with respect. I know that trust grows through patience, consistency and actions.", note:"I don't want to promise perfection. I want to make real progress." },
  { title:"Take the time you need", extra:"Your peace matters.", icon:"♡", caption:"No pressure. Just care.", message:"You don't owe me forgiveness, an immediate response, or another chance. If you need space, I will respect it. If you ever want to talk, I will listen. Please take whatever time feels right for you.", note:"You deserve to feel safe and understood." },
  { title:"One last thing", extra:"I'm so, so sorry.", icon:"♥", caption:"From my heart, always.", message:"Thank you for reading my little book. I know that saying sorry is not enough by itself. Whatever comes next, I hope you feel cared for, respected, and at peace. I am sorry for the hurt I caused.", note:"With all my heart. ♡" }
];

const book = document.getElementById("book");
const next = document.getElementById("next");
const prev = document.getElementById("prev");
const counter = document.getElementById("counter");
const fill = document.getElementById("fill");
const contents = document.getElementById("contents");
const chapterList = document.getElementById("chapterList");
const smallScreen = matchMedia("(max-width:700px)");
const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
let page = 0, turning = false, pending = null;

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

// Small, gently animated doodles extracted into two sticker sheets.
function createPhoto(chapter) {
  const index = chapter.photo - 3023;
  const tile = index % 4;
  const sheet = index < 4 ? 1 : 2;
  const frame = el("figure", "sticker-frame");
  const sticker = el("div", "sticker");
  sticker.setAttribute("role", "img");
  sticker.setAttribute("aria-label", chapter.alt);
  sticker.style.backgroundImage = "url(/letters-to-her/doodles-" + sheet + ".png)";
  sticker.style.backgroundPosition = (tile % 2 * 100) + "% " + (Math.floor(tile / 2) * 100) + "%";
  sticker.style.animationDelay = (index * -.3) + "s";
  // Put the tiny handwritten labels back onto the blank illustrated props.
  const labels = {
    0: [["S",17,60,-24],["O",33,66,-12],["R",51,69,0],["R",67,66,14],["Y",84,59,30]],
    4: [["You are my\nfavourite chapter",63,70,-12]],
    6: [["Please\nforgive me",49,57,0]],
    7: [["I\ncare",70,67,0]]
  };
  (labels[index] || []).forEach(([text,x,y,angle])=>{
    const label=el("span","prop-label "+(index===0?"flag-letter":"card-letter"),text);
    label.style.left=x+"%"; label.style.top=y+"%";
    label.style.transform="translate(-50%,-50%) rotate("+angle+"deg)";
    label.setAttribute("aria-hidden","true");
    sticker.append(label);
  });
  // A brief CSS blink on the big expressive eyes, preserving the original art.
  const blinkEyes = {
    0:[[57.2,39,4,5],[63.2,36.3,4,5]],
    1:[[32.1,39.7,8.5,10],[46.9,39.6,8.5,10]],
    2:[[32.5,36.3,8,10],[46.1,35.4,8,10]],
    3:[[24.2,46,4.8,6],[31,43.1,4.8,6]],
    4:[[59.1,37,8,10],[68.7,34,8,10]],
    5:[[33,39.5,12,13],[51,38,12,13]],
    6:[[38.8,25.9,11.5,13],[55.5,25.5,11,13]],
    7:[[30.8,28.6,10,12],[44.6,27,10,12]]
  };
  (blinkEyes[index] || []).forEach(([x,y,w,h])=>{
    const lid=el("span","blink-eye");
    lid.style.left=x+"%";lid.style.top=y+"%";
    lid.style.width=w+"%";lid.style.height=h+"%";
    lid.style.animationDelay=(-index*.53)+"s";
    lid.setAttribute("aria-hidden","true");
    sticker.append(lid);
  });
  frame.append(sticker);
  for (let i=0; i<3; i++) {
    const sparkle = el("span", "tiny-love love-" + i, i === 1 ? "✧" : "♡");
    sparkle.setAttribute("aria-hidden","true");
    frame.append(sparkle);
  }
  return frame;
}

function createCover() {
  const cover = el("article", "cover");
  const inner = el("div", "cover-inner");
  inner.append(el("span", "dedication", recipient), el("h1", "", "I'm so, so sorry."), createPhoto(chapters[1]), el("p", "", "A little book with a big apology."), el("span", "big-heart", "♥"));
  cover.append(inner);
  return cover;
}

function createSpread(i) {
  const c = chapters[i];
  const spread = el("article", "spread");
  const left = el("section", "page left");
  const right = el("section", "page right");
  left.append(el("span", "kicker", "A letter from my heart"), el("h2", "", c.title), el("span", "divider", "♡"), el("p", "letter", c.message), el("p", "signoff", c.note), el("span", "pageno", String(i*2-1)));
  if (c.photo) {
    right.append(el("p", "hand-top", c.top), createPhoto(c), el("p", "hand-bottom", c.bottom), el("p","photo-credit",""));
  } else {
    right.classList.add("extra-letter");
    right.append(el("span", "extra-heart", c.icon), el("p","extra-note",c.extra),el("p","signoff",c.caption));
  }
  right.append(el("span","pageno",String(i*2)));
  spread.append(left, right, el("div","ribbon"));
  return spread;
}

function render() {
  book.classList.toggle("closed", page === 0);
  book.replaceChildren(page === 0 ? createCover() : createSpread(page));
  prev.disabled = page === 0;
  next.textContent = page === 0 ? "Open book" : page === chapters.length - 1 ? "Read again" : "Next page";
  counter.textContent = page === 0 ? "Cover" : "Chapter " + page + " of " + (chapters.length - 1);
  const progress = page / (chapters.length - 1) * 100;
  fill.style.width = progress + "%";
  fill.parentElement.setAttribute("aria-valuenow", Math.round(progress));
  [...chapterList.children].forEach((button,i) => {
    button.classList.toggle("active",i===page);
    if (i===page) button.setAttribute("aria-current","page");
    else button.removeAttribute("aria-current");
  });
}

function go(target) {
  if (target < 0 || target >= chapters.length || target === page) return;
  if (turning) { pending = target; return; }
  const isForward = target > page;
  const animate = page > 0 && target > 0 && !smallScreen.matches && !reducedMotion.matches;
  const oldFace = animate ? book.querySelector(isForward ? ".right" : ".left").cloneNode(true) : null;
  page = target;
  render();
  if (animate) {
    turning = true;
    const newFace = book.querySelector(isForward ? ".left" : ".right").cloneNode(true);
    const sheet = el("div","flip" + (isForward ? "" : " back"));
    sheet.setAttribute("aria-hidden","true");
    oldFace.classList.add("face");
    newFace.classList.add("face","reverse");
    sheet.append(oldFace,newFace);
    book.append(sheet);
    setTimeout(() => {
      sheet.remove(); turning=false;
      if (pending !== null) { const p=pending; pending=null; go(p); }
    }, 730);
  } else if (!reducedMotion.matches) {
    book.firstElementChild.classList.add("appear");
  }
}

next.addEventListener("click", () => go(page === chapters.length-1 ? 0 : page+1));
prev.addEventListener("click", () => go(page-1));
document.getElementById("restart").addEventListener("click",()=>go(0));
document.getElementById("openContents").addEventListener("click",()=>contents.showModal());
document.getElementById("closeContents").addEventListener("click",()=>contents.close());
chapters.forEach((chapter,i)=>{
  const button=el("button","chapter-choice");
  button.append(el("span","",chapter.title),el("small","",i===0?"Cover":"Chapter "+i));
  button.addEventListener("click",()=>{contents.close();go(i)});
  chapterList.append(button);
});
document.addEventListener("keydown",e=>{
  if(contents.open)return;
  if(e.key==="ArrowRight"){e.preventDefault();go(Math.min(chapters.length-1,page+1))}
  if(e.key==="ArrowLeft"){e.preventDefault();go(Math.max(0,page-1))}
  if(e.key==="Home"){e.preventDefault();go(0)}
});
let start=null;
book.addEventListener("touchstart",e=>{start={x:e.changedTouches[0].clientX,y:e.changedTouches[0].clientY}},{passive:true});
book.addEventListener("touchend",e=>{
  if(!start)return;
  const dx=e.changedTouches[0].clientX-start.x,dy=e.changedTouches[0].clientY-start.y;
  start=null;
  if(Math.abs(dx)>45 && Math.abs(dx)>Math.abs(dy)*1.4)go(dx<0?Math.min(chapters.length-1,page+1):Math.max(0,page-1));
},{passive:true});
render();
