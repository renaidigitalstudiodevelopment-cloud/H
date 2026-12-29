/* Fitur statis: semua berjalan di browser, tanpa backend */
(function(){
const WA='6289503283091', EMAIL='renaidigitalstudiodevelopmentit@gmail.com';
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const waUrl=t=>`https://wa.me/${WA}?text=${encodeURIComponent(t)}`;
const simpan={ambil(k){try{return JSON.parse(localStorage.getItem(k))||{}}catch(e){return {}}},taruh(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};

// Menu HP tertutup setelah tautan dipilih
$$('#mainNav a').forEach(a=>a.addEventListener('click',()=>{$('#mainNav').classList.remove('open');$('#menuToggle').textContent='☰';$('#menuToggle').setAttribute('aria-expanded','false')}));

// Bar progres gulir dan tombol WhatsApp melayang
const bar=document.createElement('div');bar.className='progres';document.body.append(bar);
addEventListener('scroll',()=>{const h=document.documentElement.scrollHeight-innerHeight;bar.style.transform=`scaleX(${h>0?scrollY/h:0})`},{passive:true});
const fab=document.createElement('a');fab.className='button wa-apung';fab.textContent='WhatsApp';fab.href=waUrl('Halo RENAI Digital Studio, saya ingin konsultasi proyek.');fab.target='_blank';fab.rel='noopener';document.body.append(fab);

// Animasi muncul saat digulir
if('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches){
  const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('tampak');io.unobserve(e.target)}}));
  $$('.section-head,.service-card,.detail-card,.price-card,.project-card,.node,.cta-band').forEach(el=>{el.classList.add('muncul');io.observe(el)});
}

// Salin alamat, nomor, email
async function salin(teks,tombol){const asal=tombol.textContent;try{await navigator.clipboard.writeText(teks);tombol.textContent='Tersalin'}catch(e){tombol.textContent='Gagal menyalin'}setTimeout(()=>tombol.textContent=asal,1800)}
$$('[data-salin]').forEach(b=>b.addEventListener('click',()=>salin(b.dataset.salin,b)));
$$('.contact-line').forEach(line=>{const a=line.querySelector('a[href^="https://wa.me"],a[href^="mailto:"]');if(!a)return;const b=document.createElement('button');b.type='button';b.className='salin';b.textContent='Salin';b.addEventListener('click',()=>salin(a.href.startsWith('mailto:')?EMAIL:'+62 895-0328-3091',b));line.append(b)});

// Pencarian layanan
const cari=$('#cariLayanan');
if(cari){const kartu=$$('.service-detail-grid .detail-card');cari.addEventListener('input',()=>{const q=cari.value.trim().toLowerCase();let n=0;kartu.forEach(k=>{const ada=k.textContent.toLowerCase().includes(q);k.hidden=!ada;k.classList.add('tampak');if(ada)n++});$('#hasilCari').textContent=!q?'':n?`${n} layanan cocok.`:'Tidak ada yang cocok. Coba kata lain atau hubungi kami.'})}

// Kalkulator: daftar paket dibaca dari kartu harga, jadi cukup ubah harga di satu tempat
const daftar=$('#daftarPaket');
if(daftar){const rp=n=>'Rp'+n.toLocaleString('id-ID');
  $$('.price-card').forEach(c=>{const nama=c.querySelector('h3').textContent.trim(),harga=+c.querySelector('.price-value').textContent.replace(/\D/g,'');const l=document.createElement('label');const i=document.createElement('input');i.type='checkbox';i.value=harga;i.dataset.nama=nama;const s=document.createElement('span');s.textContent=nama;const b=document.createElement('b');b.textContent=rp(harga);l.append(i,s,b);daftar.append(l)});
  daftar.addEventListener('change',()=>{const p=$$('#daftarPaket input:checked'),total=p.reduce((a,i)=>a+ +i.value,0),nama=p.map(i=>i.dataset.nama),k=$('#kirimEstimasi');$('#total').textContent=rp(total);$('#dipilih').textContent=nama.length?nama.join(', '):'Belum ada paket dipilih.';k.setAttribute('aria-disabled',String(!nama.length));if(nama.length)k.href=waUrl(`Halo RENAI Digital Studio, saya ingin konsultasi.\nPaket: ${nama.join(', ')}\nEstimasi mulai dari: ${rp(total)}`);else k.removeAttribute('href')});
}

// Formulir kontak
const form=$('#projectForm');
if(form){const KEY='rds-draf',draf=simpan.ambil(KEY);
  Object.entries(draf).forEach(([k,v])=>{if(form.elements[k])form.elements[k].value=v});
  const dipilih=new URLSearchParams(location.search).get('service');
  if(dipilih){const kunci=[['Landing','website'],['Website','website'],['UI','ui/ux'],['Aplikasi','aplikasi'],['Kasir','kasir'],['Sekolah','sekolah'],['Pembayaran','pembayaran'],['Informasi','sistem informasi']];
    const cocok=kunci.find(([a])=>dipilih.includes(a));const sel=form.elements.service;
    if(cocok){const o=[...sel.options].find(o=>o.text.toLowerCase().includes(cocok[1]));if(o)sel.value=o.value}
    if(!form.elements.message.value)form.elements.message.value=`Saya tertarik dengan paket ${dipilih}. `}
  form.addEventListener('input',()=>simpan.taruh(KEY,Object.fromEntries(new FormData(form))));
  form.addEventListener('submit',e=>{e.preventDefault();const d=new FormData(form);
    const teks=`Halo RENAI Digital Studio, saya ingin konsultasi proyek.\n\nNama: ${d.get('name')}\nBisnis/Organisasi: ${d.get('organization')||'-'}\nKontak: ${d.get('reply')}\nKebutuhan: ${d.get('service')}\nDeskripsi: ${d.get('message')}`;
    if(e.submitter&&e.submitter.value==='email'){location.href=`mailto:${EMAIL}?subject=${encodeURIComponent('Konsultasi proyek - '+d.get('name'))}&body=${encodeURIComponent(teks)}`;$('#statusForm').textContent='Membuka aplikasi email. Tekan kirim di sana.'}
    else{window.open(waUrl(teks),'_blank','noopener');$('#statusForm').textContent='Membuka WhatsApp. Tekan kirim di sana.'}});
}
})();

/* Penampil mockup: ketuk gambar, geser, ketuk lagi untuk memperbesar tulisan */
(function(){
if(!document.querySelector('.kolase a')||!window.HTMLDialogElement)return;
const d=document.createElement('dialog');d.className='penampil';d.setAttribute('aria-label','Penampil mockup');
d.innerHTML='<div class="pn-atas"><span class="pn-nomor" aria-live="polite"></span><button type="button" class="pn-tutup" aria-label="Tutup">×</button></div><div class="pn-jalur"></div><button type="button" class="pn-arah pn-kiri" aria-label="Sebelumnya">‹</button><button type="button" class="pn-arah pn-kanan" aria-label="Berikutnya">›</button><div class="pn-bawah"><b></b><span></span><small>Geser untuk pindah, ketuk gambar untuk memperbesar</small></div>';
document.body.append(d);
const $=s=>d.querySelector(s),jalur=$('.pn-jalur');let daftar=[],i=0;
const halus=matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth';
const kecilkan=()=>{jalur.querySelectorAll('.pn-slide.besar').forEach(s=>{s.classList.remove('besar');s.scrollTo(0,0)});jalur.classList.remove('kunci')};
function info(){const f=daftar[i];$('.pn-nomor').textContent=`${i+1} / ${daftar.length}`;$('.pn-bawah b').textContent=f.querySelector('b').textContent;$('.pn-bawah span').textContent=f.querySelector('span').textContent;$('.pn-kiri').disabled=i===0;$('.pn-kanan').disabled=i===daftar.length-1}
function ke(n,cara){kecilkan();i=Math.max(0,Math.min(daftar.length-1,n));jalur.scrollTo({left:i*jalur.clientWidth,behavior:cara||halus});info()}
function buka(grup,n){daftar=grup;jalur.replaceChildren(...grup.map(f=>{const s=document.createElement('div');s.className='pn-slide';const g=document.createElement('img');const asal=f.querySelector('img');g.src=asal.getAttribute('src');g.alt=asal.alt;g.loading='lazy';s.append(g);return s}));
  d.showModal();document.documentElement.classList.add('pn-terkunci');history.pushState({penampil:1},'');ke(n,'instant')}
const tutup=()=>history.state&&history.state.penampil?history.back():d.close();
addEventListener('popstate',()=>{if(d.open)d.close()});
d.addEventListener('close',()=>{document.documentElement.classList.remove('pn-terkunci');if(history.state&&history.state.penampil)history.back()});
document.querySelectorAll('.kolase').forEach(k=>{const grup=[...k.querySelectorAll('figure')];grup.forEach((f,n)=>f.querySelector('a').addEventListener('click',e=>{e.preventDefault();buka(grup,n)}))});
jalur.addEventListener('scroll',()=>{if(!jalur.clientWidth||jalur.classList.contains('kunci'))return;const n=Math.round(jalur.scrollLeft/jalur.clientWidth);if(n!==i&&daftar[n]){i=n;info()}},{passive:true});
jalur.addEventListener('click',e=>{const s=e.target.closest('.pn-slide');if(!s)return;
  if(e.target.tagName!=='IMG'){tutup();return}
  if(s.classList.contains('besar')){kecilkan();return}
  const r=e.target.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;
  s.classList.add('besar');jalur.classList.add('kunci');
  s.scrollTo(e.target.offsetWidth*x-s.clientWidth/2,e.target.offsetHeight*y-s.clientHeight/2)});
$('.pn-tutup').addEventListener('click',tutup);
$('.pn-kiri').addEventListener('click',()=>ke(i-1));$('.pn-kanan').addEventListener('click',()=>ke(i+1));
d.addEventListener('keydown',e=>{if(e.key==='ArrowLeft')ke(i-1);if(e.key==='ArrowRight')ke(i+1)});
addEventListener('resize',()=>{if(d.open)ke(i,'instant')});
})();
