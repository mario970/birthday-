

// Birthday entrance: interactive gift, balloons, confetti and a graceful reveal.
(function(){
 const layer=document.getElementById('birthday-intro'); if(!layer)return;
 const gift=document.getElementById('gift-button'), open=document.getElementById('open-surprise');
 function confettiBurst(count){const colors=['#f05b9a','#ffd166','#ffffff','#c77dff','#ff9fbd','#f7b267'];for(let i=0;i<count;i++){const el=document.createElement('i');el.className='confetti-piece';el.style.left=Math.random()*100+'vw';el.style.background=colors[i%colors.length];el.style.borderRadius=Math.random()>.5?'50%':'2px';el.style.setProperty('--fall',(2.3+Math.random()*2.2)+'s');el.style.setProperty('--drift',(Math.random()*260-130)+'px');el.style.animationDelay=(Math.random()*.55)+'s';document.body.appendChild(el);setTimeout(()=>el.remove(),5200)}}
 function balloons(){const colors=['#f48ab6','#ffd0df','#d9a7f3','#fff0a8','#ed719f','#ffffff'];for(let i=0;i<13;i++){const b=document.createElement('span');b.className='balloon';b.style.left=(i*8+Math.random()*4)+'%';b.style.setProperty('--balloon',colors[i%colors.length]);b.style.setProperty('--dur',(9+Math.random()*7)+'s');b.style.setProperty('--delay',(Math.random()*2)+'s');document.body.appendChild(b);setTimeout(()=>b.remove(),18000)}}
 let started=false;function reveal(){if(started)return;started=true;gift.classList.add('opened');open.textContent='Surprise! 💗';confettiBurst(150);balloons();setTimeout(()=>{confettiBurst(65)},900);document.body.classList.remove('intro-open');layer.classList.add('dismissed');setTimeout(()=>layer.remove(),520)}
 gift.addEventListener('click',reveal);open.addEventListener('click',reveal);
 // Ambient floating party details appear immediately on entry.
 for(let i=0;i<5;i++){const b=document.createElement('span');b.className='balloon';b.style.left=(8+i*21)+'%';b.style.setProperty('--balloon',['#f48ab6','#ffd0df','#d9a7f3','#fff0a8','#ed719f'][i]);b.style.setProperty('--dur',(13+i*1.5)+'s');b.style.setProperty('--delay',(i*1.7)+'s');layer.appendChild(b)}
})();

// Countdown to the next December 8 (local time)
function tick(){const now=new Date();let target=new Date(now.getFullYear(),11,8,0,0,0);if(now>new Date(now.getFullYear(),11,8,23,59,59))target=new Date(now.getFullYear()+1,11,8,0,0,0);let ms=Math.max(0,target-now);const vals={days:Math.floor(ms/86400000),hours:Math.floor(ms%86400000/3600000),minutes:Math.floor(ms%3600000/60000),seconds:Math.floor(ms%60000/1000)};for(const [id,val] of Object.entries(vals))document.getElementById(id).textContent=String(val).padStart(2,'0');const title=document.querySelector('.count-wrap h2');if(now.getMonth()===11&&now.getDate()===8)title.textContent='Today is all about you. Happy Birthday! ♡'}
tick();setInterval(tick,1000);
