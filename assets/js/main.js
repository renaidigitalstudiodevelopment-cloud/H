const toggle=document.getElementById('menuToggle');
const nav=document.getElementById('mainNav');
if(toggle&&nav){toggle.addEventListener('click',()=>{const open=nav.classList.toggle('open');toggle.setAttribute('aria-expanded',String(open));toggle.textContent=open?'×':'☰';});}
const year=document.getElementById('year');if(year)year.textContent=new Date().getFullYear();
const form=document.getElementById('projectForm');
if(form){form.addEventListener('submit',e=>{e.preventDefault();const d=new FormData(form);const msg=`Halo RENAI Digital Studio, saya ingin konsultasi proyek.%0A%0ANama: ${encodeURIComponent(d.get('name'))}%0ABisnis/Organisasi: ${encodeURIComponent(d.get('organization')||'-')}%0AKontak: ${encodeURIComponent(d.get('reply'))}%0AKebutuhan: ${encodeURIComponent(d.get('service'))}%0ADeskripsi: ${encodeURIComponent(d.get('message'))}`;window.open(`https://wa.me/6281385869321?text=${msg}`,'_blank','noopener');});}
