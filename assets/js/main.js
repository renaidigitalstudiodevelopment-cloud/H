const toggle=document.getElementById('menuToggle');
const nav=document.getElementById('mainNav');
if(toggle&&nav){toggle.addEventListener('click',()=>{const open=nav.classList.toggle('open');toggle.setAttribute('aria-expanded',String(open));toggle.textContent=open?'×':'☰';});}
const year=document.getElementById('year');if(year)year.textContent=new Date().getFullYear();
