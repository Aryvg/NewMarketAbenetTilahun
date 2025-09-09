/*document.querySelector('.js-logins').addEventListener('click', ()=>{
    const input=document.querySelector('.js-input');
    if (!input.value.trim()){
        input.reportValidity();
        return;
    }
    const input2=document.querySelector('.js-input2');
    if (!input2.value.trim()){
        input.reportValidity();
        return;
    }
    document.querySelector('.js-login-con').style.display='block';
});*/

document.querySelector('.js-logins').addEventListener('click', (event)=>{
    event.preventDefault(); // stop default submit
    const input = document.querySelector('.js-input');
    const input2 = document.querySelector('.js-input2');

    if (!input.checkValidity()) {
        input.reportValidity();
        return;
    }
    if (!input2.value.trim()){
        input2.reportValidity();
        return;
    }
    document.querySelector('.js-login-con').style.display='block';
});


  



document.querySelector('.x').addEventListener('click', ()=>{
    document.querySelector('.js-login-con').style.display='none';
});
document.querySelector('.js-xs').addEventListener('click', ()=>{
    document.querySelector('.js-login-co').style.display='none';
});
document.querySelector('.js-cancel').addEventListener('click', ()=>{
    document.querySelector('.js-login-co').style.display='none';
});
/*document.querySelectorAll('.enter input').forEach(input=>{
    if (input.value){
        input.dispatchEvent(new Event('input'));
    }
})*/

document.querySelector('.js-s').addEventListener('click', ()=>{
   document.querySelector('.js-login-co').style.display="block";
});
/*document.querySelector('.js-signup').addEventListener('click', (event)=>{
    event.preventDefault(); // stop default submit
    const inputs = document.querySelectorAll('.sign input');
    inputs.forEach((input)=>{
        if (!input.checkValidity() || !input.value.trim()){
            input.reportValidity();
            return;
        }
    })
    document.querySelector('.js-result-sign').style.display="block";
    document.querySelector('.js-login-co').style.display="none";
    
 })*/
        document.querySelector('.js-signup').addEventListener('click', (event)=>{
            event.preventDefault(); // stop default submit
            const inputs = document.querySelectorAll('.sign input');
            for (let i=0; i<inputs.length; i++){
              const input=inputs[i];
              if (!input.checkValidity() || !input.value.trim()){
                input.reportValidity();
                return;
            }
            }
            document.querySelector('.js-result-sign').style.display="block";
            document.querySelector('.js-login-co').style.display="none";
        });
        //this works only with for loop and while loop, it doesn;t work with forEach since forEach skips return.
        
        document.querySelector('.js-xd').addEventListener('click', ()=>{
            document.querySelector('.js-result-sign').style.display='none';
        });
        document.querySelector('.js-cancelled').addEventListener('click', ()=>{
            document.querySelector('.js-result-sign').style.display='none';
        });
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
       