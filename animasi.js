// styling
const body = document.body;
const header = document.querySelector('header');
const piring = document.getElementsByClassName('piring')[0];
let scrollAtasAkhir = 0;

window.addEventListener("scroll",function(){
    let scrollAtas = window.scrollY;
    
    if (scrollAtas > scrollAtasAkhir) {
        header.style.borderBottom = '1px solid rgba(255, 255, 255, 0.2)';
        header.style.boxShadow = '0 4px 30px rgba(0, 0, 0, 0.1)'
    }else {
        header.style.borderBottom = 'transparent';
        header.style.boxShadow = 'none'
    }
    scrollAtasAkhir = scrollAtas;
})

window.addEventListener('scroll',function(){
    if (window.scrollY === 0) {
    piring.style.animationPlayState = 'paused';
  } else {
    piring.style.animationPlayState = 'running';
  }
})
