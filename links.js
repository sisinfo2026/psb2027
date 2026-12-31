// DAFTAR LINK PSB 2027 - cukup ubah file ini.
// Tempel alamat di antara tanda kutip pada url:""
// Contoh: url:"https://script.google.com/macros/s/xxxx/exec"
// Jika url kosong, menu tampil "Segera dibuka".
const TAUTAN = {
  wali: [
    {judul:"Wawancara Wali Santri", ket:"Isi formulir wawancara Ayah/Ibu", url:""},
    {judul:"Data Santri Baru", ket:"Lengkapi data calon santri", url:""},
    {judul:"Daftar Ulang", ket:"Pilih jenjang santri", sub:[
      {judul:"Daftar Ulang Ula", ket:"Formulir daftar ulang jenjang Ula", url:""},
      {judul:"Daftar Ulang Wustha", ket:"Formulir daftar ulang jenjang Wustha", url:""},
      {judul:"Daftar Ulang Ulya", ket:"Formulir daftar ulang jenjang Ulya", url:""}
    ]}
  ],
  admin: [
    {judul:"Data Santri Baru", ket:"Rekap data santri baru", url:""},
    {judul:"Data Wawancara", ket:"Rekap hasil wawancara wali santri", url:""},
    {judul:"Data Daftar Ulang", ket:"Pilih jenjang santri", sub:[
      {judul:"Data Daftar Ulang Ula", ket:"Rekap daftar ulang jenjang Ula", url:""},
      {judul:"Data Daftar Ulang Wustha", ket:"Rekap daftar ulang jenjang Wustha", url:""},
      {judul:"Data Daftar Ulang Ulya", ket:"Rekap daftar ulang jenjang Ulya", url:""}
    ]}
  ]
};
