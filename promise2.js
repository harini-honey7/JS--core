const cart=["shoes","pants","kurta"];

CreateOrder(cart)
 .then(function(orderId){
    console.log(orderId);
    return orderId;
    })
.then(function(orderId){
    return proceedToPayment(orderId);
})
.then(function(paymentInfo){
    console.log(paymentInfo);
})
.catch(function(err){
    console.log(err.message);
})

function CreateOrder(cart){
    const pr= new Promise(function(reslove,reject){
        // createOrder
        //vaildCart
        //orderId
        if(!validateCart(cart)){
            const err=new Error("Cart is Not Vaild");
            reject(err);
        }
        const orderId="4536";
        if(orderId){
            setTimeout(function(){
                reslove(orderId);
            },500);
            
        }
    })  
    return pr;
}
function proceedToPayment(orderId){
    return new Promise(function(reslove,reject){
        reslove("sucessful")
    })


}

function validateCart(cart){
    return true;
}