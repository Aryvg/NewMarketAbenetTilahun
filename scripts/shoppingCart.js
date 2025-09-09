import {products} from './products.js';
import {formatCurrency} from './money.js';
import {chooseProducts} from './products.js';
import {cart, addtocart, addquantity,sub} from './cart.js';
const url=new URL(window.location.href);
const productId=url.searchParams.get('productId');
let productDetails;
let selectedItem;
products.forEach((product)=>{
  if (product.id===productId){
    productDetails=product;
  /*productDetails = products.find(product => product.id === productId);
  if (productDetails) {*/
  const hasVariations = productDetails.variations && productDetails.variations.length > 0;
  selectedItem=`
     <div class="product-image">
        <div class="image-container">
           <img id="123" src="${productDetails.image}">
        </div>
      </div>
        <div class="product-cart-detail">
        <div class="product-classed">
        <div class="product-names">
          ${productDetails.name}
        </div>
        <div class="product-prices">
           ${productDetails.price()}
        </div>
        <div class="rating">
          <img src="${productDetails.url()}">
          <div>${productDetails.rating.count}</div>
        </div>
        <div class="quantity">
          <div class="select-quantity">Select quantity</div>
          <select>
            <option value="1">1</option>
            <option value="2">2</option>
            <option value="3">3</option>
            <option value="4">4</option>
            <option value="5">5</option>
            <option value="5">5</option>
            <option value="6">6</option>
            <option value="7">7</option>
            <option value="8">8</option>
            <option value="9">9</option>
            <option value="10">10</option>
          </select>
        </div>
        <div class="add">
          <button class="add-to-cart js-add-to-cart"
          data-product-id="${productDetails.id}"
          >Add to cart</button>
        </div>
        </div>
        <div class="buttoned">
        <button class="reduce-quantity js-reduced"
        data-product-id="${productDetails.id}">Reduce quantity</button>
        <button class="reduce-quantitys js-see-options">See options</button>
        </div>
      </div>
  `;
  }
});
//${hasVariations ? '<button class="reduce-quantitys js-see-options">See options</button>' : ''}
document.querySelector('.js-product-cart-main').innerHTML=selectedItem;
let remainingProducts='';
products.forEach((product)=>{
  if (productId!==product.id){
  remainingProducts+=`
  <div class="remenants">
        <div class="remaining-product">
          <div class="remianing-image">
            <div class="remaining-image-container">
              <img src="${product.image}">
            </div>
          </div>
          <div class="product-namess">
            ${product.name}
          </div>
          <div class="product-prices">
              $${formatCurrency(product.priceCents)}
          </div>
          <a href="shoppinCart.html?productId=${product.id}" class="selectLink">
            <button class="select">Select</button>
          </a>
          <button class="selects js-selects">Add to wish list</button>
        </div>
      </div>
  `;
  }
});
document.querySelector('.js-below-selected').innerHTML=remainingProducts;


let productDetail;
let choosenHtml;
products.forEach((product)=>{
  if (product.id===productId){
  productDetail=product;
  let put;
  let found = false;
  chooseProducts.forEach((pro)=>{
  if (product.id===pro.chooseId){
    found = true;
     put=pro;
 /* choosenHtml=`
    <div class="log-cons">
        <div class="sho">
           <div>
            <div class="des"><span class="dff">Shop on</span> <span class="kff">Kalo</span><span class="fff">Fera</span></div>
           </div>
           <div class="x js-pick-delete">&times;</div>
        </div>
        <div class="chosen">
          <div class="diff">
            <span class="pd">Pick different options for</sapn> <span class="product-names">${productDetail.name}</span>
          </div>
          <div class="image-selection">
            <div class="product-one">
              <div class="pick-container">
                <img class="orImage" src="${productDetail.image}">
              </div>
              <div class="picked-name">${productDetail.name}</div>
              <button class="pick js-pick">Pick</button>
            </div>
            <div class="product-one">
              <div class="pick-container">
                <img class="chooseImage"  src="${put.variations.image1}">
              </div>
              <div class="picked-name">${put.names.name1}</div>
              <button id="picked1" class="pick js-pick">Pick</button>
            </div>
            <div class="product-one">
              <div class="pick-container">
                <img class="chooseImage"  src="${put.variations.image2}">
              </div>
              <div class="picked-name">${put.names.name2}</div>
              <button class="pick js-pick">Pick</button>
            </div>
          </div>
          <button class="done">Done</button>
        </div>
    </div>
  `;*/
  // Inside your chooseProducts.forEach loop, replace the three-image block with this:
choosenHtml = `
<div class="log-cons">
  <div class="sho">
     <div>
      <div class="des"><span class="dff">Shop on</span> <span class="kff">Kalo</span><span class="fff">Fera</span></div>
     </div>
     <div class="x js-pick-delete">&times;</div>
  </div>
  <div class="chosen">
    <div class="diff">
      <span class="pd">Pick different options for</span> <span class="product-names">${productDetail.name}</span>
    </div>
    <div class="image-selection">
      <div class="product-one">
        <div class="pick-container">
          <img class="orImage" src="${productDetail.image}">
        </div>
        <div class="picked-name">${productDetail.name}</div>
        <button class="pick js-pick">Pick</button>
      </div>
      ${put.variations.image1 ? `
      <div class="product-one">
        <div class="pick-container">
          <img class="chooseImage" src="${put.variations.image1}">
        </div>
        <div class="picked-name">${put.names.name1}</div>
        <button class="pick js-pick">Pick</button>
      </div>` : ''}
      ${put.variations.image2 ? `
      <div class="product-one">
        <div class="pick-container">
          <img class="chooseImage" src="${put.variations.image2}">
        </div>
        <div class="picked-name">${put.names.name2}</div>
        <button class="pick js-pick">Pick</button>
      </div>` : ''}
    </div>
    <button class="done">Done</button>
  </div>
</div>
`;

 
}

});
if (!found) {
  document.querySelectorAll(`.js-see-options`).forEach((options)=>{
    options.style.display="none";
  });
}
  
  }

});


document.querySelector('.js-choose').innerHTML=choosenHtml;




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
   
/*const see=document.querySelectorAll(".js-see-options");
see.forEach((btn)=>{
  btn.addEventListener('click', ()=>{
    const choose=document.querySelector('.js-choose');
    if (choose) choose.style.display="block";
  });
})*/
/*document.querySelector(".js-see-options").addEventListener('click', ()=>{
  document.querySelector('.js-choose').style.display="block";
});*/
const seeOptionsBtn = document.querySelector(".js-see-options");
const seeOptionsBtns = document.querySelector(".js-pick-delete");
if (seeOptionsBtn && seeOptionsBtns) {
  seeOptionsBtn.addEventListener('click', ()=>{
    document.querySelector('.js-choose').style.display="block";
  });
  seeOptionsBtns.addEventListener('click', ()=>{
    document.querySelector('.js-choose').style.display="none";
  });
}
   /* document.querySelector('.js-pick-delete').addEventListener('click', ()=>{
    document.querySelector('.js-choose').style.display="none";
});*/

const chooseOption=document.querySelector('.js-choose');
window.onclick=function (event){
  if (event.target===chooseOption){
    chooseOption.style.display="none"
  }
}




  const picking=document.querySelectorAll('.js-pick');
  if (picking.length > 0) {
  picking[0].textContent="Picked"
  picking[0].classList.add('active');
  }
  picking.forEach((pickButton)=>{
    pickButton.addEventListener('click', ()=>{
      
      picking.forEach((btn)=>{
        btn.textContent="Pick"
        btn.classList.remove('active');
      });
      if (pickButton.textContent==='Pick'){
        pickButton.textContent='Picked';
        pickButton.classList.add('active');
      }else{
        pickButton.textContent='Pick';
        pickButton.classList.remove('active');
      }
    });
  });






let selectedImage; // to store the chosen image temporarily
let selectedName;
// when a pick button is clicked
document.querySelectorAll('.js-pick').forEach((button) => {
  button.addEventListener('click', () => {
    // find the image near the clicked pick button
    const chosenImg = button.parentElement.querySelector('img').src;
    const chosenName=button.parentElement.querySelector('.picked-name').textContent;
    selectedImage = chosenImg; // save it
    selectedName=chosenName;
    if (!chosenImg){
      button.parentElement.style.display="none";
    }
  });
});

// when done button is clicked
/*document.querySelector('.done').addEventListener('click', () => {
  if (selectedImage) {
    // replace the main product image with the chosen one
    document.querySelector('.image-container img').src = selectedImage;
  }
  if (selectedName){
    document.querySelector('.product-names').textContent=selectedName;
  }
  // close the popup
  document.querySelector('.js-choose').style.display = "none";
});*/
const doneBtn = document.querySelector('.done');
if (doneBtn) {
  doneBtn.addEventListener('click', () => {
    if (selectedImage) {
      document.querySelector('.image-container img').src = selectedImage;
    }
    if (selectedName) {
      document.querySelector('.product-names').textContent = selectedName;
    }
    document.querySelector('.js-choose').style.display = "none";
  });
}



addquantity();
document.querySelectorAll('.js-add-to-cart').forEach((button)=>{
  button.addEventListener('click', ()=>{
    const productId=button.dataset.productId;
    const container=button.closest('.js-product-cart-main');
    const quantity=Number(container.querySelector('select').value);
    addtocart(productId, quantity)
    addquantity();
  })
});
document.querySelectorAll('.js-reduced').forEach((button)=>{
  button.addEventListener('click', ()=>{
    const productId=button.dataset.productId;
    const container=button.closest('.js-product-cart-main');
    const quantity=Number(container.querySelector('select').value);
    sub(productId, quantity)
    addquantity();
  })
})
/*
let cartHtml;
cart.forEach((cartItem)=>{
   cartHtml=`
    <img src="images/3144456.png">
    <div>Cart</div>
    <span class="js-quantity">${cartItem.quantity}</span>
   `;
});
document.querySelector('.js-side').innerHTML=cartHtml;
*/
