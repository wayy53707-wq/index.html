const $ = id => document.getElementById(id);

// Langkah 11: data produk [kelompok, ikon, nama, deskripsi, manfaat, harga]
const produk = [
  ['cuci','🧼','Gentle Glow Cleanser','Pembersih wajah lembut untuk semua jenis kulit.','Mengangkat kotoran dan minyak tanpa membuat kulit terasa kering.','Rp59.000'],
  ['cuci','💧','Micellar Water Sicha','Pembersih makeup tanpa perlu dibilas.','Melarutkan makeup dan sunscreen, cocok untuk kulit sensitif.','Rp65.000'],
  ['serum','🍊','Vitamin C Brightening Serum','Serum pencerah untuk wajah tampak segar.','Membantu mencerahkan kulit kusam dan menyamarkan noda hitam.','Rp89.000'],
  ['serum','🌿','Niacinamide 10% Serum','Serum untuk kulit berminyak dan berjerawat.','Membantu mengontrol minyak dan memperkecil tampilan pori.','Rp79.000'],
  ['lindung','🧴','Moisturizer Dewy Cloud','Pelembap ringan dengan hasil akhir dewy.','Menjaga kelembapan kulit hingga 24 jam tanpa rasa lengket.','Rp69.000'],
  ['lindung','☀️','Sunscreen SPF 50 Sicha','Tabir surya ringan untuk pemakaian harian.','Melindungi kulit dari sinar UVA dan UVB, tanpa white cast.','Rp75.000']
];

// Kartu produk dan filter
function tampil(f) {
  $('kartu').innerHTML = produk.map((p, i) => ({ p, i })).filter(({ p }) => f === 'semua' || p[0] === f).map(({ p, i }) => `
    <div class="col-sm-6 col-lg-4"><button class="card produk h-100 w-100 text-start p-4" data-i="${i}" data-bs-toggle="modal" data-bs-target="#info">
      <span class="fs-1" aria-hidden="true">${p[1]}</span><span class="h4 d-block mt-3">${p[2]}</span><span>${p[3]}</span><span class="harga d-block mt-2">${p[5]}</span>
    </button></div>`).join('');
}
$('filter').onclick = e => {
  const tombol = e.target.closest('[data-f]');
  if (!tombol) return;
  for (const b of $('filter').children) b.classList.toggle('active', b === tombol);
  tampil(tombol.dataset.f);
};
$('kartu').onclick = e => {
  const kartu = e.target.closest('[data-i]');
  if (!kartu) return;
  const p = produk[kartu.dataset.i];
  $('namaProduk').textContent = p[2];
  $('manfaat').textContent = 'Manfaat: ' + p[4];
  $('harga').textContent = p[5];
  $('pilih').value = p[2];
};
$('pilih').innerHTML = '<option value="">Pilih produk</option>' + produk.map(p => `<option>${p[2]}</option>`).join('');
tampil('semua');

// Langkah 12: kilau di ilustrasi
let kilau = '';
[[110,70,9],[290,50,7],[420,95,6],[560,60,10],[720,95,7],[860,55,9],[1040,75,8],[1130,120,6],[150,140,6],[690,40,6]].forEach(([x, y, s]) => {
  kilau += `<path d="M${x} ${y-s}Q${x} ${y} ${x+s} ${y}Q${x} ${y} ${x} ${y+s}Q${x} ${y} ${x-s} ${y}Q${x} ${y} ${x} ${y-s}Z"/>`;
});
$('kilau').innerHTML = kilau;

// Hitung mundur promo
$('sisa').textContent = Math.max(0, Math.ceil((new Date('2026-12-31T23:59:59') - Date.now()) / 86400000));

// Angka berjalan saat terlihat di layar
const amati = new IntersectionObserver(daftar => daftar.forEach(d => {
  if (!d.isIntersecting) return;
  amati.unobserve(d.target);
  const el = d.target, mulai = performance.now();
  const jalan = t => {
    const k = Math.max(0, Math.min((t - mulai) / 1400, 1));
    el.textContent = Math.round(el.dataset.n * k).toLocaleString('id-ID') + (el.dataset.s || '');
    if (k < 1) requestAnimationFrame(jalan);
  };
  requestAnimationFrame(jalan);
}));
document.querySelectorAll('[data-n]').forEach(el => amati.observe(el));

// Langkah 13: formulir pemesanan
$('formPesan').onsubmit = e => {
  e.preventDefault();
  const form = e.target;
  if (!form.checkValidity()) { form.classList.add('was-validated'); return; }
  bootstrap.Modal.getInstance($('pesan')).hide();
  form.reset();
  form.classList.remove('was-validated');
  bootstrap.Toast.getOrCreateInstance($('toast')).show();
};

// Mode pagi / malam
function aturTema(mode) {
  document.documentElement.dataset.bsTheme = mode;
  $('tombolTema').textContent = mode === 'dark' ? '☀️ Pagi' : '🌙 Malam';
}
$('tombolTema').onclick = () => aturTema(document.documentElement.dataset.bsTheme === 'dark' ? 'light' : 'dark');
aturTema('light');
