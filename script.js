document.getElementById('year').textContent = new Date().getFullYear();
const toggle=document.querySelector('.menu-toggle'), nav=document.querySelector('nav');
toggle.addEventListener('click',()=>{const open=nav.classList.toggle('open');toggle.textContent=open?'Close':'Menu';});
