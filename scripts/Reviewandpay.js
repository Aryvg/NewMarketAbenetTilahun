
document.querySelector('.home').addEventListener('click', ()=>{
  document.querySelector('.ho').style.display='block';
});
document.querySelector('.js-xcontacts').addEventListener('click', ()=>{
  document.querySelector('.ho').style.display='none';
});
const modals=document.querySelector('.ho');
window.onclick=function (event){
  if (event.target===modals){
     modals.style.display="none";
  }
}
document.querySelector('.about').addEventListener('click', ()=>{
  document.querySelector('.hos').style.display='block';
});
document.querySelector('.js-about').addEventListener('click', ()=>{
  document.querySelector('.hos').style.display='none';
});
const moda=document.querySelector('.hos');
window.onclick=function (event){
  if (event.target===moda){
     moda.style.display="none";
  }
}

document.querySelector('.contact-tab').addEventListener('click', ()=>{
  document.querySelector('.js-home-popup').style.display='block';
});
document.querySelector('.js-xcontact').addEventListener('click', ()=>{
  document.querySelector('.js-home-popup').style.display='none';
});
const modal=document.querySelector('.js-home-popup');
window.onclick=function (event){
  if (event.target===modal){
     modal.style.display="none";
  }
}
document.querySelector('.js-searching-buttons').addEventListener('click', (event)=>{
  const header1=document.querySelector('.header');
  const header2=document.querySelector('.header1');
  header1.style.visibility='hidden';
  header2.style.visibility='visible';
  event.stopPropagation();
});
window.addEventListener('click', (event)=>{
  const header1=document.querySelector('.header');
  const header2=document.querySelector('.header1');
  if (header2.style.visibility==='visible' && !header2.contains(event.target)){
    header2.style.visibility='hidden';
    header1.style.visibility='visible';
  }
});

document.querySelector('.js-next').addEventListener('click', (event)=>{
  event.preventDefault();
  const inputd=document.querySelector('.js-veri');
  if (!inputd.value.trim()){
    inputd.reportValidity();
    return;
  }
  if (inputd.value==='12345678'){
    document.querySelector('.cover').style.display="none";
    document.querySelector('.covers').style.display="flex";
  }else{
    document.querySelector('.cover').style.display="none";
    document.querySelector('.covered').style.display="flex";
  }
 });
document.querySelector('.js-try').addEventListener('click', ()=>{
  document.querySelector('.cover').style.display="flex";
  document.querySelector('.covered').style.display="none";
})