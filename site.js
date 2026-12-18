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

const specimen = document.querySelector('.specimen');
if (specimen) {
  const views=specimen.querySelector('.views');
  const buttons=Array.from(views.querySelectorAll('button'));
  const art=specimen.querySelector('.specimen-art');
  const caption=specimen.querySelector('figcaption');
  const labels=en ? {source:'Original',response:'Colour response',mask:'Class mask'}
    : {source:'Исходный снимок',response:'Цветовой отклик',mask:'Маска классов'};
  function preview(button) {
    const mode=button.dataset.view;
    specimen.dataset.active=mode;
    buttons.forEach(b=>b.setAttribute('aria-pressed',String(b===button)));
    const label=labels[mode]+(en?' · Synthetic deer on rock':' · Синтетический рисунок оленя на камне');
    art.setAttribute('aria-label',label);
    caption.textContent=label;
  }
  buttons.forEach((b,i)=>{
    b.addEventListener('click',()=>preview(b));
    b.addEventListener('keydown',e=>{
      if(!['ArrowLeft','ArrowRight','Home','End'].includes(e.key))return;
      e.preventDefault();
      const next=e.key==='Home'?0:e.key==='End'?buttons.length-1:(i+(e.key==='ArrowRight'?1:-1)+buttons.length)%buttons.length;
      buttons[next].focus({preventScroll:true});
      preview(buttons[next]);
    });
  });
  views.hidden=false;
}
