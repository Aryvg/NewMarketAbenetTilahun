export let cart= JSON.parse(localStorage.getItem('cart')) || [];
function saved(){
    localStorage.setItem('cart', JSON.stringify(cart));
}
export function addtocart(productId, quantity){
    let matchingItem;
    cart.forEach((cartItem)=>{
      if (productId===cartItem.productId){
          matchingItem=cartItem;
      }
    });
    if (matchingItem){
      matchingItem.quantity+=quantity;
    }else{
      cart.push({
        productId,
        quantity:quantity
      })
    }
    saved();
}


export function sub(productId, quantity){
    let matchingItem;
    cart.forEach((cartItem)=>{
      if (productId===cartItem.productId){
          matchingItem=cartItem;
      }
    });
    /*if (matchingItem){
      matchingItem.quantity-=quantity;
    }*/
    if (matchingItem){
       if (matchingItem.quantity>0){
         matchingItem.quantity-=quantity;
       }else{
        matchingItem.quantity=0;
       }
    }else{
      cart.push({
        productId,
        quantity:quantity
      })
    }
    saved();
}
export function addquantity(){
    let cartQuantity=0;
    for (let i=0; i<cart.length; i++){
      const cartItem=cart[i];
      cartQuantity+=cartItem.quantity;
    }
    document.querySelector('.js-quantity').innerHTML=cartQuantity;
    saved();
}
