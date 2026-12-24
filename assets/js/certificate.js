(function(){var b=document.getElementById('certBtn');if(!b)return;b.onclick=function(){
var c=document.getElementById('certCanvas'),x=c.getContext('2d');
x.fillStyle='#0b1026';x.fillRect(0,0,1000,700);x.strokeStyle='#22d3ee';x.lineWidth=8;x.strokeRect(30,30,940,640);
x.fillStyle='#fff';x.textAlign='center';x.font='bold 54px Arial';x.fillText('Typing Certificate',500,150);
x.font='30px Arial';x.fillText('This certifies that',500,230);
x.font='bold 48px Arial';x.fillStyle='#22d3ee';x.fillText(document.getElementById('certName').value||'Your Name',500,310);
x.fillStyle='#fff';x.font='32px Arial';
x.fillText('typed at '+document.getElementById('certWpm').value+' WPM with '+document.getElementById('certAcc').value+'% accuracy',500,400);
x.font='24px Arial';x.fillText(new Date().toDateString()+' · TypingSpeed Pro',500,500);
var a=document.getElementById('certDownload');a.href=c.toDataURL('image/png');a.hidden=false;};})();
