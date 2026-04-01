// global space
 console.log(this); // window object
 //--- in global space its an window 
 //--IN node.js its global


 //This inside a function
 function x(){
    console.log(this); // the value depends on strict/non-strict mode
    // in non-strict mode, it will be the global object (window in browsers)
    // in strict mode, it will be undefined
 }

 //this inside a object method
 const obj={

    a:20;
    x:function(){
        console.log(this)
    }
 }
 obj.x(); // this will refer to obj

//This inside arrow function
const obj={
    a:20,
    X:X(){
        console.log(this); // this will refer to the surrounding context, which is obj
    }
}
obj.X(); // this will refer to obj

// This inside nested arrow function
const obj1={
    a:30,
    x:function(){
        const y=()=>{
            console.log(this);

        }
        y();
    }
}
obj1.x(); // this will refer to obj1 because arrow function does not have its own this 
// and takes it from the surrounding context (the x function)

//This inside DOM-- IT reference to HTML element
