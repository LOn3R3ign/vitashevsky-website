'use strict';
const en = document.documentElement.lang === 'en';
const slider = document.querySelector('#slide');
if (slider) {
  function repaint() {
    const n = Number(slider.value);
    const label = en ? `Source ${n}%, response map ${100-n}%` : `Исходник ${n}%, карта отклика ${100-n}%`;
    slider.setAttribute('aria-valuetext', label);
    slider.closest('.plate').style.setProperty('--split', n+'%');
  }
  slider.addEventListener('input', repaint);
  repaint();
  document.querySelectorAll('[data-share]').forEach(b=>b.onclick=()=>{
    slider.value = b.dataset.share;
    repaint();
    slider.focus({preventScroll:true});
  });
}
document.querySelector('[data-switch]').addEventListener('click',function(){
  this.hash = location.hash;
});
const nav = document.querySelector('nav');
const toggle = document.querySelector('.open-nav');
function setOpen(value) {
   nav.classList.toggle('expanded',value);
   toggle.setAttribute('aria-expanded',String(value));
}
toggle.addEventListener('click',()=>setOpen(!nav.classList.contains('expanded')));
nav.addEventListener('click',()=>setOpen(false));
document.addEventListener('keydown',e=>{ if (e.key==='Escape' && nav.classList.contains('expanded')){setOpen(false);toggle.focus()} });
document.addEventListener('click',e=>{if(!e.target.closest('header'))setOpen(false)});
document.querySelectorAll('.copy').forEach(button=>{
  button.addEventListener('click',async ()=>{
    const status = button.closest('.contact').querySelector('[role=status]');
    try {
      await navigator.clipboard.writeText(button.previousElementSibling.textContent);
      status.textContent=en?'Address copied':'Адрес скопирован';
    } catch {
      const selection=getSelection();
      selection.selectAllChildren(button.previousElementSibling);
      status.textContent=en?'Press ⌘C or Ctrl+C to copy':'Нажмите ⌘C или Ctrl+C для копирования';
    }
  });
});
