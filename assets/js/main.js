(function(){var t=localStorage.getItem('ts-theme');if(t==='light')document.body.classList.add('light');
document.addEventListener('click',function(e){if(e.target.id==='themeBtn'){document.body.classList.toggle('light');localStorage.setItem('ts-theme',document.body.classList.contains('light')?'light':'dark');}
if(e.target.id==='menuBtn')document.getElementById('nav').classList.toggle('open');});
var s=document.getElementById('toolSearch');if(s)s.addEventListener('input',function(){document.querySelectorAll('.tool-card').forEach(function(c){c.style.display=c.textContent.toLowerCase().includes(s.value.toLowerCase())?'':'none';});});
})();
