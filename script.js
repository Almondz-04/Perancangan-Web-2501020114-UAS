const data = [
 {nama:"Seminar karier",kat:"Pengembangan diri",info:"Dapatkan wawasan karier dan persiapan memasuki dunia kerja.",waktu:"09.00",lokasi:"Aula FTTK"},
 {nama:"Workshop portofolio",kat:"Akademik",info:"Susun karya dan portofolio melalui kegiatan praktik.",waktu:"13.00",lokasi:"Lab Komputer"},
 {nama:"Aksi bersih pesisir",kat:"Sosial",info:"Ikut menjaga kebersihan lingkungan pesisir.",waktu:"08.00",lokasi:"Titik kumpul kampus"}
];
const $ = id => document.getElementById(id);
let kategori = "Semua";

["Semua", ...data.map(d => d.kat)].forEach(k => {
  const b = document.createElement("button");
  b.type = "button";
  b.textContent = k;
  b.onclick = () => { kategori = k; render(); };
  $("chips").append(b);
});

function render(){
  const q = $("cari").value.trim().toLowerCase();
  const hasil = data.filter(d =>
    (kategori === "Semua" || d.kat === kategori) &&
    Object.values(d).join(" ").toLowerCase().includes(q));
  $("kartu").innerHTML = hasil.map(d => `<article class="card">
    <h3>${d.nama}</h3><small>${d.kat}</small><p>${d.info}</p>
    <button type="button" data-nama="${d.nama}">Saya tertarik</button></article>`).join("");
  $("jadwal").innerHTML = hasil.map(d => `<tr><td data-label="Kegiatan">${d.nama}</td>
    <td data-label="Waktu">${d.waktu}</td><td data-label="Lokasi">${d.lokasi}</td></tr>`).join("");
  $("hasil").hidden = !hasil.length;
  $("kosong").hidden = !!hasil.length;
  $("status").textContent = `${hasil.length} kegiatan ditemukan`;
  [...$("chips").children].forEach(b => b.setAttribute("aria-pressed", b.textContent === kategori));
}

$("cari").oninput = render;
$("reset").onclick = () => { $("cari").value = ""; kategori = "Semua"; render(); };
$("kartu").onclick = e => {
  const nama = e.target.dataset.nama;
  if (!nama) return;
  $("topik").value = "Pendaftaran";
  $("pesan").value = `Saya tertarik mengikuti ${nama}.`;
  $("minat").scrollIntoView();
  $("nama").focus({preventScroll:true});
};

const fields = ["nama","email","topik","pesan"];
function cek(id){
  const v = $(id).value.trim();
  let msg = v ? "" : "Bagian ini wajib diisi.";
  if (id === "email" && v && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) msg = "Tulis email seperti nama@contoh.com.";
  $("e-" + id).textContent = msg;
  $(id).setAttribute("aria-invalid", !!msg);
  return !msg;
}
fields.forEach(id => {
  $(id).setAttribute("aria-describedby", "e-" + id);
  $(id).oninput = () => { $("sukses").textContent = ""; if ($("e-" + id).textContent) cek(id); };
});
$("form").onsubmit = e => {
  e.preventDefault();
  const salah = fields.filter(id => !cek(id));
  if (salah.length) return $(salah[0]).focus();
  const nama = $("nama").value.trim();
  e.target.reset();
  $("sukses").textContent = `Terima kasih, ${nama}. Formulir sudah lengkap (simulasi, data belum dikirim ke server).`;
};
render();
