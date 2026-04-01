const cart=["shoes","pants","kurta"];

api.createOrder(cart,function(){

    api.ProceedToPayment( function(){
       
        api.showOrderSummary(  

            function(){
             api.updateWallet()
            }

        )
    })
})

 

// Call Back Hell--
// we have one callback Function inside another callback Function and so on... its like nested Callbacks.
// this is known as callback Hell.


// Inversion Of control--

// when we create a callback function, we give control to the another function to call this call back function.
// we give the contol of our piece of code to some other function,just bindly trusting the functiin..
// this is known as inversion of control