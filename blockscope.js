{
    let a= 20;
    var b=30;
    const c=40;
    console.log(a);
    console.log(b);
    console.log(c);

}

console.log(a);// error
console.log(b); //30
console.log(c);// error 
// here a,c are block scope it can access with in that scope this is called block scope 
// let and const are block scope 
// where b is global scope it can also access outside the scope
