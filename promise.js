const cart=["books","sketches","pens","highlighters"];

createOrder(cart, function(orderId){
  proceedToPayment(orderId,function(paymentInfo){
    showOrderSummary(paymentInfo,function(){
    updatewallet()
});
});
});

createOrder(cart)
.then((orderId)=> proceedToPayment(orderId))
.then((paymentInfo)=>showOrderSummary(paymentInfo))
.then((paymentInfo)=>updatewallet(paymentInfo)); 

 






