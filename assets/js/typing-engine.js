(function(){var panel=document.querySelector('[data-engine]');if(!panel)return;
var TEXTS={easy:["the quick brown fox jumps over the lazy dog and runs through the green field near the river","practice makes perfect when you type a little every day and focus on accuracy first"],
medium:["Typing quickly is useful, but typing accurately matters more in almost every office and school task.","A good typist keeps both hands relaxed, eyes on the screen, and a steady rhythm from start to finish."],
hard:["Extraordinary professionals demonstrate remarkable consistency; punctuation, capitalization, and precision distinguish expert keyboarding.","The committee's quarterly review highlighted disproportionate discrepancies in the organization's administrative documentation."],
numbers:["12345 67890 24680 13579 11223 44556 77889 99001 31415 27182 16180 14142 17320 22360"],
punct:["Hello, world! How are you today? I'm fine; thanks. \"Great,\" she said. It's a well-known fact: practice helps."],
left:["we were sweet stewards after few deft waves created a safe base for brave caterers"],
right:["you will join our union in july; your opinion is known, kindly look upon your kin"]};
var kind=panel.dataset.kind,dur=+panel.dataset.duration,level=panel.dataset.level;
var sel=document.getElementById('levelSel');if(sel&&TEXTS[level])sel.value=level;
var text='',start=null,elapsed=0,timer=null,paused=false,finished=false,correctKeys=0,totalKeys=0,prevLen=0;
var box=document.getElementById('textBox'),input=document.getElementById('typeInput');
function pick(){var pool=TEXTS[level]||TEXTS.easy;var t=pool[Math.floor(Math.random()*pool.length)];
if(kind==='daily'){var d=new Date();t=TEXTS.medium[(d.getFullYear()*372+d.getMonth()*31+d.getDate())%TEXTS.medium.length];}
while(t.length<400)t+=' '+pool[Math.floor(Math.random()*pool.length)];return t;}
function render(){box.innerHTML='';var v=input.value;for(var i=0;i<text.length;i++){var s=document.createElement('span');s.textContent=text[i];
if(i<v.length)s.className=v[i]===text[i]?'ok':'bad';else if(i===v.length)s.className='cur';box.appendChild(s);}}
function stats(){var v=input.value,correct=0;for(var i=0;i<v.length&&i<text.length;i++)if(v[i]===text[i])correct++;
var mins=Math.max(elapsed,1)/60,wpm=Math.round((correct/5)/mins),cpm=Math.round(correct/mins);
var acc=totalKeys?Math.round(correctKeys/totalKeys*100):100;
document.getElementById('wpm').textContent=wpm;document.getElementById('cpm').textContent=cpm;
document.getElementById('acc').textContent=acc+'%';document.getElementById('mist').textContent=v.length-correct;
return{wpm:wpm,cpm:cpm,acc:acc,correct:correct};}
function finish(){if(finished)return;finished=true;clearInterval(timer);var r=stats();var res=document.getElementById('result');
res.hidden=false;res.innerHTML='<h3>Result: '+r.wpm+' WPM</h3><p>Accuracy '+r.acc+'% · CPM '+r.cpm+' · Correct characters '+r.correct+'</p>';
var h=JSON.parse(localStorage.getItem('ts-history')||'[]');var name=(document.getElementById('playerName')||{}).value||'You';
h.push({date:new Date().toISOString(),wpm:r.wpm,acc:r.acc,kind:kind,name:name});localStorage.setItem('ts-history',JSON.stringify(h.slice(-100)));
if(kind==='multi'){var ms=document.getElementById('multiScores');ms.innerHTML+='<p>'+name+': '+r.wpm+' WPM ('+r.acc+'%) — pass the device to the next player and press Restart.</p>';}}
function reset(newText){clearInterval(timer);start=null;elapsed=0;paused=false;finished=false;correctKeys=0;totalKeys=0;prevLen=0;
input.value='';if(newText!==false)text=pick();document.getElementById('time').textContent=dur||'∞';
document.getElementById('result').hidden=true;render();stats();}
function tick(){if(paused)return;elapsed=(Date.now()-start)/1000;
if(dur){var left=Math.max(0,Math.ceil(dur-elapsed));document.getElementById('time').textContent=left;if(left<=0){elapsed=dur;finish();}}
else document.getElementById('time').textContent=Math.floor(elapsed);stats();}
input.addEventListener('paste',function(e){e.preventDefault();});
input.addEventListener('input',function(){if(finished)return;
if(!start){start=Date.now();timer=setInterval(tick,250);}
if(input.value.length>prevLen){var ch=input.value[input.value.length-1];totalKeys++;if(ch===text[input.value.length-1])correctKeys++;}
prevLen=input.value.length;render();stats();
if(input.value.length>=text.length)finish();});
document.getElementById('startBtn').onclick=function(){input.focus();if(!start){start=Date.now();timer=setInterval(tick,250);}};
document.getElementById('pauseBtn').onclick=function(){if(!start)return;paused=!paused;
if(paused)clearInterval(timer);else{start=Date.now()-elapsed*1000;timer=setInterval(tick,250);}this.textContent=paused?'Resume':'Pause';};
document.getElementById('restartBtn').onclick=function(){reset(false);input.focus();};
document.getElementById('newTextBtn').onclick=function(){reset(true);input.focus();};
if(sel)sel.onchange=function(){level=sel.value;reset(true);};
var uc=document.getElementById('useCustom');if(uc)uc.onclick=function(){var t=document.getElementById('customText').value.trim();
if(t.length<10){alert('Please enter at least 10 characters.');return;}text=t;reset(false);input.focus();};
reset(true);})();
