(function(){var b=document.getElementById('calcBtn');if(b)b.onclick=function(){
var c=+document.getElementById('calcChars').value,m=+document.getElementById('calcMins').value,t=+document.getElementById('calcTotal').value;
if(m<=0){document.getElementById('calcOut').textContent='Minutes must be above zero.';return;}
var wpm=(c/5)/m,acc=t?Math.round(c/t*100):100;
document.getElementById('calcOut').innerHTML='<h3>'+wpm.toFixed(1)+' WPM</h3><p>Accuracy '+acc+'% · Formula: ('+c+' ÷ 5) ÷ '+m+' minutes.</p>';};
var hl=document.getElementById('historyList');if(hl){var h=JSON.parse(localStorage.getItem('ts-history')||'[]');
hl.innerHTML=h.length?('<p>Best: '+Math.max.apply(null,h.map(function(x){return x.wpm;}))+' WPM · Tests: '+h.length+'</p>'+h.slice().reverse().map(function(x){return '<p>'+x.date.slice(0,10)+' — '+x.wpm+' WPM, '+x.acc+'% ('+x.kind+')</p>';}).join('')):'<p>No results yet. Take a typing test first.</p>';
document.getElementById('clearHistory').onclick=function(){localStorage.removeItem('ts-history');location.reload();};}})();
