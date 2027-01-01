// Enkripsi AES-GCM dengan kunci turunan PIN (PBKDF2). PIN tidak disimpan di mana pun.
const ITERASI = 600000;
const keB64 = (b) => btoa(String.fromCharCode(...new Uint8Array(b)));
const dariB64 = (t) => Uint8Array.from(atob(t), (c) => c.charCodeAt(0));

async function turunkanKunci(pin, garam) {
  const dasar = await crypto.subtle.importKey('raw', new TextEncoder().encode(pin), 'PBKDF2', false, ['deriveKey']);
  return crypto.subtle.deriveKey({name:'PBKDF2', salt:garam, iterations:ITERASI, hash:'SHA-256'},
    dasar, {name:'AES-GCM', length:256}, false, ['encrypt', 'decrypt']);
}
async function kunciData(data, pin) {
  const garam = crypto.getRandomValues(new Uint8Array(16));
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const sandi = await crypto.subtle.encrypt({name:'AES-GCM', iv}, await turunkanKunci(pin, garam),
    new TextEncoder().encode(JSON.stringify(data)));
  return [garam, iv, sandi].map(keB64).join('.');
}
async function bukaKunci(teks, pin) {
  const [garam, iv, sandi] = teks.split('.').map(dariB64);
  const asli = await crypto.subtle.decrypt({name:'AES-GCM', iv}, await turunkanKunci(pin, garam), sandi);
  return JSON.parse(new TextDecoder().decode(asli));
}

// Susunan menu admin
const JENJANG = ['Ula', 'Wustha', 'Ulya'];
function menuAdmin(u) {
  return [
    {judul:'View Data Santri', ket:'Rekap data santri baru', url:u.santri},
    {judul:'Sistem Penerimaan Santri', ket:'Pengelolaan penerimaan santri baru', url:u.sistem},
    {judul:'View Wawancara Walisantri', ket:'Rekap hasil wawancara wali santri', url:u.wawancara},
    {judul:'View Daftar Ulang Santri', ket:'Pilih jenjang santri', sub:JENJANG.map((j) => (
      {judul:'View Daftar Ulang ' + j, ket:'Rekap daftar ulang jenjang ' + j, url:u[j.toLowerCase()]}))}
  ];
}
