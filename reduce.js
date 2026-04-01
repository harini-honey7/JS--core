// const arr=[6,7,8,9,8,4,5]
// //sum
// const output=arr.reduce(function(acc,curr){
//     acc=acc+curr;
//     return acc;

// },0)
// console.log(output)

// // max

// const p1 =arr.reduce(function(acc,curr){
//     if(curr>acc){
//     acc=curr; 
//     }
// return acc;

// },0)
// console.log(p1)



const users=[
    {FirstName:"Giyu",LastName:"Tomyako",age:25},
    {FirstName:"zenistu",LastName:"Agatsuma",age:24},
    {FirstName:"Tanjiro",LastName:"Kamado",age:24}
];


const output=users.reduce(function(acc,curr){
    if(acc[curr.age]){
        acc[curr.age]=++acc[curr.age];
    }
    else{
        acc[curr.age]=1
    }
    return acc;
},{});
console.log(output);