/* ================= CANVAS SNAKE BACKGROUND ================= */
const c=document.getElementById("game"),x=c.getContext("2d");
function resize(){c.width=innerWidth;c.height=innerHeight;}
resize();addEventListener("resize",resize);

function bezier(t,p0,p1,p2,p3){
  const u=1-t;
  return{
    x:u*u*u*p0.x+3*u*u*t*p1.x+3*u*t*t*p2.x+t*t*t*p3.x,
    y:u*u*u*p0.y+3*u*u*t*p1.y+3*u*t*t*p2.y+t*t*t*p3.y
  };
}

const P0={x:80,y:120},P1={x:innerWidth-200,y:120},
      P2={x:200,y:innerHeight-120},P3={x:innerWidth-80,y:innerHeight-120};

let t=0,SEG=32;
const snake=[];
for(let i=0;i<SEG;i++)snake.push({x:0,y:0});

(function loop(){
  x.fillStyle="#020617";x.fillRect(0,0,c.width,c.height);
  x.strokeStyle="#0f172a";x.lineWidth=6;
  x.beginPath();
  for(let i=0;i<=1;i+=.02){
    const p=bezier(i,P0,P1,P2,P3);
    i?x.lineTo(p.x,p.y):x.moveTo(p.x,p.y);
  }
  x.stroke();

  t+=.001;if(t>1)t=0;
  const h=bezier(t,P0,P1,P2,P3);
  snake.unshift(h);snake.length=SEG;

  for(let i=snake.length-1;i>=0;i--){
    x.fillStyle=i?"#15803d":"#22c55e";
    x.beginPath();
    x.arc(snake[i].x,snake[i].y,10-i*.2,0,Math.PI*2);
    x.fill();
  }
  requestAnimationFrame(loop);
})();

/* ================= AUDIO ELEMENTS ================= */
const clickSound = document.getElementById("clickSound");
const correctSound = document.getElementById("correctSound");
const wrongSound = document.getElementById("wrongSound");
const bgMusic = document.getElementById("bgMusic");

/* Play click sound */
function playClick(){clickSound.currentTime=0; clickSound.play();}

/* ================= SCREENS ================= */
const login=document.getElementById("login");
const concept=document.getElementById("concept");
const question=document.getElementById("question");
const levelTitle=document.getElementById("levelTitle");
const conceptText=document.getElementById("conceptText");
const qText=document.getElementById("qText");
const options=document.getElementById("options");
const bar=document.getElementById("bar");

/* ================= PYTHON LEVEL DATA ================= */

const levels = [
/* ================= LEVEL 1 ================= */
{
  title: "Variables & Dynamic Typing",
  concept: `
In Python, variables store references to objects. Python is dynamically typed.
• Variable names must follow identifier rules (cannot start with numbers, no keywords)
• Type is determined at runtime
• Same variable can reference different types
Example:
x = 10
x = "Python"
`,
  questions: [
    {q:"Which statement about Python variables is TRUE?", options:["Variables store fixed values","Variables reference objects","Variables must have type"], answer:"Variables reference objects"},
    {q:"x = 5; x = 'Hi' does what?", options:["Error","x changes reference","x stores both"], answer:"x changes reference"},
    {q:"Which is a valid variable name?", options:["2value","_total","for"], answer:"_total"}
  ]
},

/* ================= LEVEL 2 ================= */
{
  title:"Operators & Expressions",
  concept: `
Operators perform calculations on operands. Python follows operator precedence (PEMDAS):
1. Parentheses
2. Exponents
3. Multiplication/Division
4. Addition/Subtraction
Floor division '//' returns integer division.
`,
  questions: [
    {q:"2*3+4//2 = ?", options:["7","8","10"], answer:"8"},
    {q:"Which has higher precedence?", options:["+","*","//"], answer:"*"},
    {q:"5//2 = ?", options:["2","2.5","3"], answer:"2"}
  ]
},

/* ================= LEVEL 3 ================= */
{
  title:"Strings & Indexing",
  concept: `
Strings are immutable sequences of characters.
Indexing:
• Positive starts from 0
• Negative starts from -1
Slicing: s[start:end:step]
Example:
s = "PYTHON"
s[0] = 'P'
s[-1] = 'N'
`,
  questions: [
    {q:"'PYTHON'[1] = ?", options:["P","Y","T"], answer:"Y"},
    {q:"Negative index -1 refers to?", options:["First char","Last char","Middle"], answer:"Last char"},
    {q:"Can strings be modified?", options:["Yes","No"], answer:"No"}
  ]
},

/* ================= LEVEL 4 ================= */
{
  title:"Input & Type Conversion",
  concept: `
input() always returns string.
Use int(), float(), str() for conversion.
Example:
age = int(input("Enter age"))
`,
  questions: [
    {q:"input() returns type?", options:["int","string","float"], answer:"string"},
    {q:"Correct way to read integer?", options:["int(input())","input(int())"], answer:"int(input())"},
    {q:"Convert number to string?", options:["int()","str()","float()"], answer:"str()"}
  ]
},

/* ================= LEVEL 5 ================= */
{
  title:"Conditional Statements",
  concept: `
if checks a condition.
else executes when if-condition is false.
elif allows multiple checks.
Indentation is mandatory.
`,
  questions: [
    {q:"Correct syntax?", options:["if x>5","if x>5:"], answer:"if x>5:"},
    {q:"What controls code blocks?", options:["Braces {}","Indentation"], answer:"Indentation"},
    {q:"else runs when?", options:["if true","if false"], answer:"if false"}
  ]
},

/* ================= LEVEL 6 ================= */
{
  title:"Loops: for & while",
  concept: `
for loops iterate over sequences (lists, ranges, strings).
while loops repeat until condition is false.
Use break to exit, continue to skip iteration.
`,
  questions: [
    {q:"range(3) produces?", options:["0 1 2","1 2 3","0 1 2 3"], answer:"0 1 2"},
    {q:"while x<5 runs?", options:["loop till false","loop once"], answer:"loop till false"},
    {q:"continue statement does?", options:["Skip iteration","Exit loop","Restart program"], answer:"Skip iteration"}
  ]
},

/* ================= LEVEL 7 ================= */
{
  title:"Functions & Parameters",
  concept: `
Functions allow code reuse.
Use def keyword.
Parameters pass data into functions.
Return sends value back.
`,
  questions: [
    {q:"Define function correctly?", options:["def f():","function f()"], answer:"def f():"},
    {q:"Return value from add(2,3)?", options:["5","23"], answer:"5"},
    {q:"Parameters allow?", options:["Passing data","Creating loops","Exiting program"], answer:"Passing data"}
  ]
},

/* ================= LEVEL 8 ================= */
{
  title:"Lists",
  concept: `
Lists store multiple ordered items.
Mutable, supports indexing, slicing, append, remove.
Example: lst = [1,2,3]
`,
  questions: [
    {q:"Which is a list?", options:["[1,2]","(1,2)","{'a':1}"], answer:"[1,2]"},
    {q:"Lists are mutable?", options:["Yes","No"], answer:"Yes"},
    {q:"Access first element?", options:["lst[0]","lst(0)"], answer:"lst[0]"}
  ]
},

/* ================= LEVEL 9 ================= */
{
  title:"Tuples",
  concept: `
Tuples store ordered items.
Immutable (cannot modify after creation)
Useful for fixed data.
Example: t = (1,2,3)
`,
  questions: [
    {q:"Tuples are immutable?", options:["Yes","No"], answer:"Yes"},
    {q:"t[0] access first element?", options:["Yes","No"], answer:"Yes"},
    {q:"Can you append to tuple?", options:["Yes","No"], answer:"No"}
  ]
},

/* ================= LEVEL 10 ================= */
{
  title:"Dictionaries",
  concept: `
Dictionaries store key-value pairs.
Keys are unique, values can be anything.
Access: dict[key]
`,
  questions: [
    {q:"Access value by key?", options:["dict[key]","dict.key"], answer:"dict[key]"},
    {q:"Duplicate keys allowed?", options:["Yes","No"], answer:"No"},
    {q:"Which is a dictionary?", options:["{'a':1}","[1,2]"], answer:"{'a':1}"}
  ]
},

/* ================= LEVEL 11 ================= */
{
  title:"Sets",
  concept: `
Sets store unique, unordered items.
Supports union, intersection, difference.
Example: s = {1,2,3}
`,
  questions: [
    {q:"Which is a set?", options:["{1,2}","[1,2]"], answer:"{1,2}"},
    {q:"Can set store duplicates?", options:["Yes","No"], answer:"No"},
    {q:"s.add(5) does?", options:["Add 5","Remove 5"], answer:"Add 5"}
  ]
},

/* ================= LEVEL 12 ================= */
{
  title:"Object-Oriented Programming",
  concept: `
OOP allows creating classes and objects.
Classes define attributes and methods.
Objects are instances of classes.
`,
  questions: [
    {q:"Create a class correctly?", options:["class A:","A class"], answer:"class A:"},
    {q:"Create object of class A?", options:["a=A()","A=a"], answer:"a=A()"},
    {q:"Access attribute 'name' of a?", options:["a.name","A.name"], answer:"a.name"}
  ]
},

/* ================= LEVEL 13 ================= */
{
  title:"Inheritance",
  concept: `
Inheritance allows child class to use parent properties/methods.
Private members are not inherited directly.
`,
  questions: [
    {q:"Child inherits private method?", options:["Yes","No"], answer:"No"},
    {q:"Child can access public method?", options:["Yes","No"], answer:"Yes"},
    {q:"Super keyword is used for?", options:["Access parent","Access child"], answer:"Access parent"}
  ]
},

/* ================= LEVEL 14 ================= */
{
  title:"Exception Handling",
  concept: `
try-except handles runtime errors.
Finally executes always.
Example:
try:
  10/0
except ZeroDivisionError:
  print("Error")
`,
  questions: [
    {q:"Which handles errors?", options:["try-except","if-else"], answer:"try-except"},
    {q:"Finally executes?", options:["Always","Sometimes"], answer:"Always"},
    {q:"ZeroDivisionError occurs when?", options:["Divide by zero","Divide by negative"], answer:"Divide by zero"}
  ]
},

/* ================= LEVEL 15 ================= */
{
  title:"Modules & Import",
  concept: `
Modules allow reusable code.
Use import to include module.
Example: import math; math.sqrt(16)
`,
  questions: [
    {q:"Import math gives access to?", options:["sqrt","print"], answer:"sqrt"},
    {q:"Use functions from module?", options:["module.func()","func()"], answer:"module.func()"},
    {q:"Modules reduce?", options:["Code reuse","Memory"], answer:"Code reuse"}
  ]
},

/* ================= LEVEL 16 ================= */
{
  title:"File Handling",
  concept: `
Files can be read, written, appended.
Use open('file','r/w/a') modes.
Always close file or use with-statement.
`,
  questions: [
    {q:"Write to file?", options:["w","r"], answer:"w"},
    {q:"Append to file?", options:["a","r"], answer:"a"},
    {q:"Read mode?", options:["r","w"], answer:"r"}
  ]
},

/* ================= LEVEL 17 ================= */
{
  title:"Lambda & Anonymous Functions",
  concept: `
Lambda functions are small anonymous functions.
Syntax: lambda arguments: expression
Useful for map, filter, sort
`,
  questions: [
    {q:"Syntax correct?", options:["lambda x:x+1","def lambda x"], answer:"lambda x:x+1"},
    {q:"Lambda returns?", options:["Value","Function"], answer:"Value"},
    {q:"Use in map/filter?", options:["Yes","No"], answer:"Yes"}
  ]
},

/* ================= LEVEL 18 ================= */
{
  title:"Map, Filter, Reduce",
  concept: `
map(func,iterable) applies func to all items.
filter(func,iterable) selects items where func(item) is True.
reduce(func,iterable) reduces iterable to single value.
`,
  questions: [
    {q:"map applies function?", options:["Yes","No"], answer:"Yes"},
    {q:"filter selects items?", options:["Yes","No"], answer:"Yes"},
    {q:"reduce returns single value?", options:["Yes","No"], answer:"Yes"}
  ]
},

/* ================= LEVEL 19 ================= */
{
  title:"Recursion",
  concept: `
Recursion is function calling itself.
Base case required to prevent infinite loop.
Useful for factorial, Fibonacci.
`,
  questions: [
    {q:"Recursion must have?", options:["Base case","Loop"], answer:"Base case"},
    {q:"factorial of 5 using recursion?", options:["120","25"], answer:"120"},
    {q:"Infinite recursion causes?", options:["Stack overflow","Compile error"], answer:"Stack overflow"}
  ]
},

/* ================= LEVEL 20 ================= */
{
  title:"Debugging & Problem Solving",
  concept: `
Debugging finds logical or syntax errors.
Use print(), IDE debugger, exceptions.
Good programming requires reading errors carefully.
`,
  questions: [
    {q:"x = 5; if x = 5: print('Yes') has error?", options:["Yes","No"], answer:"Yes"},
    {q:"Which helps debugging?", options:["print()","pass"], answer:"print()"},
    {q:"Python syntax errors are?", options:["Detected at runtime","Detected at compile"], answer:"Detected at runtime"}
  ]
}
];


/* ================= GAME VARIABLES ================= */
let level=0,qIndex=0;

/* ================= START GAME ================= */
function startGame(){
  if(!document.getElementById("player").value) return alert("Enter name");
  login.classList.remove("active");
  bgMusic.volume = 0.35; bgMusic.play();
  showConcept();
}

/* ================= SHOW CONCEPT ================= */
function showConcept(){
  concept.classList.add("active");
  levelTitle.innerText = `Level ${level+1}: ${levels[level].title}`;
  conceptText.innerText = levels[level].concept;
  bar.style.width = (level/levels.length*100)+"%";
}

/* ================= SHOW QUESTION ================= */
function showQuestion(){
  concept.classList.remove("active");
  question.classList.add("active");
  const q = levels[level].questions[qIndex];
  qText.innerText = q.q;
  options.innerHTML = "";
  q.options.forEach(opt=>{
    const b=document.createElement("button");
    b.className="option";
    b.innerText=opt;
    b.onclick=()=>check(opt,b);
    options.appendChild(b);
  });
}

/* ================= CHECK ANSWER ================= */
function check(ans,btn){
  const q = levels[level].questions[qIndex];
  if(ans===q.answer){
    btn.classList.add("correct");
    correctSound.currentTime=0; correctSound.play();
    setTimeout(()=>{
      qIndex++;
      if(qIndex<3) showQuestion();
      else{
        qIndex=0;
        level++;
        question.classList.remove("active");
        if(level<levels.length) showConcept();
        else alert("🎉 ALL PYTHON LEVELS COMPLETED!");
      }
    },600);
  }else{
    btn.classList.add("wrong");
    wrongSound.currentTime=0; wrongSound.play();
  }
}

/* ================= CLICK SOUND FOR ALL BUTTONS ================= */
document.querySelectorAll("button").forEach(btn=>{
  btn.addEventListener("click",()=>{clickSound.currentTime=0; clickSound.play();});
});
