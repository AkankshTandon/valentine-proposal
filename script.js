{\rtf1\ansi\ansicpg1252\cocoartf2639
\cocoatextscaling0\cocoaplatform0{\fonttbl\f0\fswiss\fcharset0 Helvetica;\f1\fnil\fcharset0 AppleColorEmoji;}
{\colortbl;\red255\green255\blue255;}
{\*\expandedcolortbl;;}
\paperw11900\paperh16840\margl1440\margr1440\vieww11520\viewh8400\viewkind0
\pard\tx566\tx1133\tx1700\tx2267\tx2834\tx3401\tx3968\tx4535\tx5102\tx5669\tx6236\tx6803\pardirnatural\partightenfactor0

\f0\fs24 \cf0 const text = document.getElementById("text");\
const yes = document.getElementById("yes");\
const no = document.getElementById("no");\
const heartsContainer = document.querySelector(".hearts");\
\
let stage = 0;\
\
yes.addEventListener("click", () => \{\
  if (stage === 0) \{\
    text.innerText = "Will you be my Valentine? 
\f1 \uc0\u55357 \u56472 
\f0 ";\
    stage = 1;\
  \} else \{\
    showLove();\
  \}\
\});\
\
no.addEventListener("mouseenter", moveNo);\
no.addEventListener("click", moveNo);\
\
function moveNo() \{\
  const x = Math.random() * 200 - 100;\
  const y = Math.random() * 200 - 100;\
  no.style.transform = `translate($\{x\}px, $\{y\}px)`;\
\}\
\
function showLove() \{\
  document.getElementById("card").innerHTML = `\
    <h1>Yaaay!! 
\f1 \uc0\u55357 \u56470 \u55358 \u56688 
\f0 </h1>\
    <p>You just made my day 
\f1 \uc0\u10084 \u65039 
\f0 </p>\
  `;\
  startHearts();\
\}\
\
function startHearts() \{\
  setInterval(() => \{\
    const heart = document.createElement("div");\
    heart.className = "heart";\
    heart.innerText = "
\f1 \uc0\u10084 \u65039 
\f0 ";\
    heart.style.left = Math.random() * 100 + "vw";\
    heart.style.bottom = "0";\
    heartsContainer.appendChild(heart);\
\
    setTimeout(() => heart.remove(), 4000);\
  \}, 300);\
\}\
}