
/* Temporal dead zone: within a scope where variavles are declared with let and const exist
but cannot be accessed util they are intialized with a Value. *****/
 

 console.log(a); // reference error : before intialization
 let a=10;
 var b=20;
 const c=30;


// let a=10;
// let a =20;
// console.log(a);// synatx error: already declared
// var b=20;
// const c=30;


// let a=10;
// var b=20;
// const c;
// c=30;
// console.log(c); // syntax error: missing initializer in const declaration/


// let a=20;
// var b=30;
// const c =40;
// c=60;
// console.log(c);  // type error: Assignment to constant variable.//
 