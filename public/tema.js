'use strict';
(() => {
 const storage='radar-pcba-tema';
 const html=document.documentElement;
 const tint=document.querySelector('meta[name="theme-color"]');
 function apply(theme,control){
  html.dataset.theme=theme;
  tint.content=theme==='dark'?'#000000':'#f4f6f9';
  if(control){
   control.title=theme==='dark'?'Ativar tema claro':'Ativar tema escuro';
   control.setAttribute('aria-label',control.title);
  }
 }
 let initial='dark';
 try{if(localStorage.getItem(storage)==='light')initial='light'}catch{}
 apply(initial);
 document.addEventListener('DOMContentLoaded',()=>{
  const control=document.getElementById('themeToggle');
  apply(initial,control);
  control.addEventListener('click',()=>{
   const next=html.dataset.theme==='dark'?'light':'dark';
   apply(next,control);
   try{localStorage.setItem(storage,next)}catch{}
  });
 },{once:true});
})();
