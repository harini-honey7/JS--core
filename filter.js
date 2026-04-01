// const arr=[7,8,9,9,66,66,88];

// function odd(x){
//      return x%2;
// }

// const output=arr.filter(odd)
// console.log(output)

const users=[
    {FirstName:"Giyu",LastName:"Tomyako",age:25},
    {FirstName:"zenistu",LastName:"Agatsuma",age:24},
    {FirstName:"Tanjiro",LastName:"Kamado",age:24}
];

const output=users.filter((x)=>x.age<29).map((x)=>x.FirstName);
console.log(output)
