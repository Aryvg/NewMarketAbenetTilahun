import {products} from './products.js';
import {formatCurrency} from './money.js';
import {chooseProducts} from './products.js';
import {cart, addtocart, addquantity,sub} from './cart.js';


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
  const randomNumber=Math.random();
  const pros=document.querySelectorAll('.pro-desc');
  const dd=document.querySelectorAll('.dd');
  const picking=document.querySelectorAll(`.check-header div`);
  picking[0].classList.add('active');
  picking.forEach((pickButton)=>{
    pickButton.addEventListener('click', ()=>{
      picking.forEach((btn)=>{
        btn.classList.remove('active');
      });
        pickButton.classList.add('active');
        pros.forEach((btnp)=>{
            dd.forEach((ddb)=>{
                if (pickButton.textContent==='Product-description'){
                    btnp.style.display="flex";
                    ddb.style.display='none';
                } else if (pickButton.textContent==='Delivery date'){
                    btnp.style.display='none';
                    ddb.style.display='flex';
                }
            })
        })
    })
  })
const select=document.querySelectorAll('.delivery-dates button');
if (select.length>0){
select[0].textContent="Selected"
select[0].classList.add('active');
}
select.forEach((pickButton)=>{
  pickButton.addEventListener('click', ()=>{
    select.forEach((btn)=>{
      btn.textContent="select"
      btn.classList.remove('active');
    });
    if (pickButton.textContent==='select'){
      pickButton.textContent='selected';
      pickButton.classList.add('active');
    }else{
      pickButton.textContent='select';
      pickButton.classList.remove('active');
    }
  })
})
document.querySelector('.js-fini').addEventListener('click', ()=>{
  window.location.href="Reviewandpay.html";
})