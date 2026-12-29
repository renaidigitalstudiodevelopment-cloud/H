(()=>{const $=id=>document.getElementById(id),rp=n=>'Rp'+Math.round(n).toLocaleString('id-ID');
const paket=[...document.querySelectorAll('.price-card')].map(c=>[c.querySelector('h3').textContent.trim(),+c.querySelector('.price-value').textContent.replace(/\D/g,'')]);
function hitung(){
 const b=+$('anggaran').value,cocok=paket.filter(p=>p[1]<=b);
 $('anggaranNilai').textContent=rp(b);
 $('cocok').textContent=cocok.length?cocok.map(p=>p[0]+' (mulai '+rp(p[1])+')').join(', '):'Belum ada paket di anggaran ini.';
 const t=+$('total').value||0,d=+$('dp').value;
 $('dpNilai').textContent=d+'%';$('bayar').textContent='Uang muka '+rp(t*d/100)+', pelunasan '+rp(t-t*d/100);
 $('tahunan').textContent=rp(t+((+$('domain').value||0)+(+$('hosting').value||0)*12)*+$('tahun').value);
}
document.querySelectorAll('.simulasi input,.simulasi select').forEach(e=>e.addEventListener('input',hitung));hitung();})();
