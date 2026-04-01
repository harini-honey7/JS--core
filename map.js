// const arr=[2,7,8,47,9];
//   function  double(x){
//     return x*2;

//   }
//   const output=arr.map(double)
//     console.log(output)
  

// function triple(x) {
//     return x*3;

// }   
// const p1=arr.map(triple)
// console.log(p1);

// function binary(x){
//     return x.toString(2);
// }
// const p2=arr.map(binary)
// console.log(p2);



const users=[
    {FirstName:"Giyu",LastName:"Tomyako",age:25},
    {FirstName:"zenistu",LastName:"Agatsuma",age:24},
    {FirstName:"Tanjiro",LastName:"Kamado",age:24}
];

const output =users.map((x)=>x.FirstName+""+x.LastName);
console.log(output)