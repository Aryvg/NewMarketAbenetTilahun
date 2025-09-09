import {products} from './products.js';
import {formatCurrency} from './money.js';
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
let items='';
/*for (let i=0; i<products.length; i++){
  const product=products[i];*/
  const url=new URL(window.location.href);
  const search=url.searchParams.get('search');
  let filteredProducts=products;
  if (search){
    filteredProducts=products.filter((product)=>{
      return product.name.toLowerCase().includes(search.toLowerCase())
    })
  }
  if (filteredProducts.length===0){
    document.querySelector('.js-product-main').innerHTML=`<p
    style="font-size:18px;">Product not found</p>`
  }else{
  filteredProducts.forEach((product)=>{ 
  items+=`
   <div class="product-description">
        <div class="product-image">
          <div class="image-container">
             <img src="${product.image}">
          </div>
        </div>
        <div class="product-add">
          <div class="product-name">
            ${product.name}
          </div>
          <div class="product-price">
             $${formatCurrency(product.priceCents)}
          </div>
          <a class="selectLink" href="shoppinCart.html?productId=${product.id}">
           <button class="select js-select">Select</button>
          </a>
          <button class="selects js-selects">Add to wish list</button>
        </div>
      </div>
  `;
});
document.querySelector('.js-product-main').innerHTML=items;
}

document.querySelector('.js-searching-button').addEventListener('click', ()=>{
  const search=document.querySelector('.searching-input').value;
  window.location.href=`shoppingBag.html?search=${search}`
});
document.querySelector('.js-search').addEventListener('click', ()=>{
  const search=document.querySelector('.js-input').value;
  window.location.href=`shoppingBag.html?search=${search}`
});
document.querySelector('.searching-input').addEventListener('keydown', (event)=>{
  if (event.key==='Enter'){
    document.querySelector('.js-searching-button').click();
  }
})
document.querySelector('.js-input').addEventListener('keydown', (event)=>{
  if (event.key==='Enter'){
    document.querySelector('.js-search').click();
  }
})