const form = document.getElementById('giziForm');

// funtion tampilan ketika form sukses di submit
const sukses = (nama) => {
  const modal = document.getElementById('modalSukses');
  const pesan = document.getElementById('pesan-sukses');
  pesan.innerText = `Selamat ${nama}, data kamu berhasil dikirim 🙂`;
  modal.style.display = 'flex';
};
function tutupModal() {
  document.getElementById('modalSukses').style.display = 'none';
}
// function tampilan ketika form mengalami error kesalahan pengisian data
const saatError = (pesan, elemen) => {
  const errorElemen = elemen.parentElement.querySelector('.error-msg');
  if (errorElemen) errorElemen.innerText = pesan;
  elemen.style.border = "2px solid red";

  elemen.addEventListener("input", () => {
    errorElemen.innerText = "";
    elemen.style.border = "none";
  });
};


// event perubahan ketika di submit
form.addEventListener('submit', function(e){
  e.preventDefault();
  
  // Reset semua error
  document.querySelectorAll('.error-msg').forEach(el => el.innerText = '');
  document.querySelectorAll('input, select, textarea').forEach(el => el.style.border = "none");
  
  const nama = document.getElementById('nama');
  const usia = document.getElementById('usia');
  const email = document.getElementById('email');
  const genderInput = document.querySelector('input[name="gender"]:checked');
  const aktivitas = document.getElementById('aktivitas');
  const sayur = document.getElementById('range-sayur');
  const komentar = document.getElementById('komentar');
  const tanggal = document.getElementById('tanggal');

  const genderGroup = document.getElementById('gender-group');
  const makananGroup = document.getElementById('makanan');
  const makananInput = document.querySelector('input[name="makanan"]:checked');
  
  const polaNama = /^[A-Za-z\s']+$/;
  const polaEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  
  let isValid = true;
  if(nama.value.trim() === '') {
    saatError("Masukan Nama Anda",nama);
    isValid = false;
  }else if (!polaNama.test(nama.value)) {
    saatError("Format nama hanya huruf dan spasi",nama);
    isValid = false;
  }else if (nama.value.length > 60) {
    saatError("Nama tidak boleh lebih dari 60 karakter", nama);
    isValid = false;
  }

  const usiaAngka = parseInt(usia.value);
  if(isNaN(usiaAngka)) {
    saatError("Usia harus berupa angka", usia);
    isValid = false;
  }else if (usiaAngka < 1 || usiaAngka > 99) {
    saatError("Usia harus antara 1–99", usia);
    isValid = false;
  }

  if(email.value.trim() === '') {
    saatError("Masukan Email Anda", email);
    isValid = false;
  }else if (!polaEmail.test(email.value)) {
    saatError("Format Email tidak valid", email);
    isValid = false;
  }

  if(!genderInput) {
    const errorGender = genderGroup.querySelector('.error-msg');
    errorGender.innerText = "Pilih jenis kelamin Anda";
    isValid = false;
  }

  if(aktivitas.value === '') {
    saatError("Pilih Aktivitas Anda", aktivitas);
    isValid = false;
  }

  if(sayur.value === '') {
    saatError("Pilih Frekuensi Konsumsi Sayur", sayur);
    isValid = false;
  }

  if(!makananInput) {
    const errorMakanan = makananGroup.querySelector('.error-msg');
    errorMakanan.innerText = "Pilih minimal satu makanan favorit";
    isValid = false;
  }

  if(komentar.value.trim() === '') {
    saatError("Masukan komentar atau pertanyaan Anda", komentar);
    isValid = false;
  }else if (komentar.value.trim().length < 20) {
    saatError("Komentar minimal 20 karakter", komentar);
    isValid = false;
  }

  const hariIni = new Date().setHours(0, 0, 0, 0);
  const inputDate = new Date(tanggal.value).setHours(0, 0, 0, 0);
  if(tanggal.value === '') {
    saatError("Isi Tanggal Evaluasi", tanggal);
    isValid = false;
  }else if (inputDate < hariIni) {
    saatError("Masukkan tanggal hari ini atau masa depan", tanggal);
    isValid = false;
  }

  if(isValid) {
    sukses(nama.value); // menampikan pesan modal sukses selama 4 detik
    setTimeout(()=>{
      form.submit();
    },4000);
  }
});
