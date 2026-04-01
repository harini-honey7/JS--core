// let multiply =function(x,y){
//     console.log(x*y);
// }

// let multiplebytwo = multiply.bind(this,2);
// multiplebytwo(6);

// ---- another way----

let multiply =function(x){
    return function(y){
        console.log(x*y)
    }
}

let multiplebytwo=multiply(2);
multiplebytwo(7);