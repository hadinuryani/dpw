// falidasi form
const form = document.getElementById('giziForm');
const containerError = document.getElementById('error');
let peringatanError = document.getElementById('peringatan-error');
const close = document.querySelector('.close');

const saatError = (error,inputYgError) =>{
  peringatanError.innerHTML = error;
  containerError.style.display = "block";
  inputYgError.style.border = "2px solid red";
  inputYgError.addEventListener("click",()=>{
    inputYgError.style.border = "none";
  })
}

form.addEventListener('submit', function(e) {
  e.preventDefault();
  const nama = document.getElementById('nama');
  const usia = document.getElementById('usia');
  const email = document.getElementById('email');
  const genderInput = document.querySelector('input[name="gender"]:checked');
  const jenisKelamin = genderInput ? genderInput.value : '';
  const aktivitas = document.getElementById('aktivitas');
  const sayur = document.getElementById('range-sayur');
  const makanan = document.querySelector('input[name="makanan"]:checked')
  const makananFav = makanan ? makanan.value : '';
  const komentar = document.getElementById('komentar');
  const tanggal = document.getElementById('tanggal');
  
  let error;  
  // pola pengecekan 
  let polaNama = /^[A-Za-z\s']+$/;
  let polaUsia = /^\d{1,2}$/;
  let polaEmail =  /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (nama.value.trim() === '') {
    error = "Masukan Nama Anda";
    saatError(error,nama);
    return false;
  }if (!polaNama.test(nama.value)) {
    error = "Fotmat Penulisan hanya berisikan Huruf";
    saatError(error, nama);
    return false;
  }

  if (usia.value.trim() === '') {
    error = "Masukan Usia Anda";
    saatError(error,usia);
    return false;
  }if (!polaUsia.test(usia.value)) {
    error = "Usia harus berupa angka 1–99";
    saatError(error, usia);
    return false;
  } if ( usia < 0){
    error = "Usia Tidak boleh mines";
    saatError(error,usia);
  }

  if (email.value.trim() === '') {
    error = "Masukan Email Anda";
    saatError(error,email);
    return false;
  }if (!polaEmail.test(email.value)){
    error = "Format Email tidak valid";
    saatError(error,email);
    return false;
  }

  if (jenisKelamin === '') {
    const genderGroup = document.getElementById('gender-group');
    error = "Pilih jenis kelamin Anda";
    saatError(error, genderGroup);
    return false;
  }
  if (aktivitas.value === '') {
    error = "Pilih Aktivitas Anda";
    saatError(error,aktivitas);
    return false;
  }
  if (sayur.value === '') {
    error = "Pilih Frekuensi Konsumsi Sayur ";
    saatError(error,sayur)
    return false;
  }

  if (makananFav === ''){
    const makanan  = document.getElementById('makanan');
    error = "Pilih Makanan Favorit Anda";
    saatError(error,makanan);
    return false;
  }

  if (komentar.value.trim() == ''){
    error = "Masukan Saran"
    saatError(error,komentar);
    return false;
  }
  
  const hariIni = new Date().setHours(0, 0, 0, 0);
  const inputDate = new Date(tanggal.value).setHours(0, 0, 0, 0);
  if (tanggal.value === '') {
    error = "Isi Tanggal Evaluasi";
    saatError(error, tanggal);
    return false;
  }if (inputDate < hariIni) {
    error = "Masukkan tanggal di masa depan atau hari ini.";
    saatError(error, tanggal);
    return false;
  }

  e.target.submit();
});


// tombol close ketika error
close.addEventListener('click',()=>{
  containerError.style.display = 'none';
})




