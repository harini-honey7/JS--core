const cart=["shoes","pants","kurta"];

CreateOrder(cart)
 .then(function(orderId){
    console.log(orderId);
    return orderId;
    })
.catch(function(err){
    console.log(err.message);
})    
.then(function(orderId){   
    return proceedToPayment(orderId);
})
.then(function(paymentInfo){
    console.log(paymentInfo);
})
.then(function(orderId){
    return OrderSummary(orderId);
})
.then(function(orderSummary){
    console.log("message from order summary");
    
})
.then(function(walletInfo){
    return updateWallet(walletInfo);
})
.then(function(walletInfo){
    console.log('wallet updated')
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

function OrderSummary(orderId){
    return new Promise(function(reslove,reject){
        reslove("order was successful")

    })
}

function updateWallet(walletInfo){
    return new Promise(function(reslove,reject){
        reslove("wallet updated")
    })
}


function validateCart(cart){
    return true;
}
