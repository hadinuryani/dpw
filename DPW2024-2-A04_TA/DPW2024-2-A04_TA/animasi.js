// penangkapan element html 
const body = document.body;
const h1View = document.querySelector('.main-view h1');
const header = document.querySelector('header');
const piring = document.getElementsByClassName('piring')[0];

// styling agar h1 bergelombang
const huruf = [...h1View.textContent].map(karakter => `<span>${karakter}</span>`).join('');
h1View.innerHTML = huruf;
const spanHuruf = document.querySelectorAll('h1 span');
let i = 0;
setInterval(()=>{
  spanHuruf.forEach(a => a.classList.remove('gelombang'));
  spanHuruf[i].classList.add('gelombang');
  i = (i + 1) % spanHuruf.length;
},200);

// styling penambahan border dan shadow di bagian nav ketika di scroll
let scrollAtasAkhir = 0;
window.addEventListener("scroll",function(){
    let scrollAtas = window.scrollY; 
    if (scrollAtas > scrollAtasAkhir) {
        header.style.borderBottom = '1px solid rgba(255, 255, 255, 0.2)';
        header.style.boxShadow = '0 4px 30px rgba(0, 0, 0, 0.1)';
    }else {
        header.style.borderBottom = 'transparent';
        header.style.boxShadow = 'none';
    }
    scrollAtasAkhir = scrollAtas;
});

// styling agar piring berhenti ketika layar di scroll paling atas
window.addEventListener('scroll',function(){
    if (window.scrollY === 0) {
    piring.style.animationPlayState = 'paused';
  } else {
    piring.style.animationPlayState = 'running';
  }
});