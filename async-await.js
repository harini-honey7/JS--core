// async
 const p= new Promise((reslove,reject)=>{
    reslove("resolved Value")
 })

 async function getData(){
    return "Hey there!";
 }
const dataPromise= getData();
dataPromise.then((res)=> console.log((res))); 

// Async with await
const p1= new Promise((reslove,reject)=>{
    reslove("resolved Value")
})
async function HandlePromise(){
    const val= await p1;
    console.log(val);
}
HandlePromise();


// async and await works behind the scenes

const p2= new Promise((reslove,reject)=>{
    setTimeout(()=>{
        reslove("resloved value!");
    },50000);
});
const p3= new Promise((reslove,reject)=>{
    setTimeout(()=>{
        reslove("resloved value!");
    },100000);
});

async function handlePromise1(){
    console.log("Yoo Mrng ...")
    const val1=await p2;
    console.log("hey people!");
    console.log(val1);

    const val2=await p3;
    console.log("Are You Guys There?");
    console.log(val2);
}
handlePromise1();


// Real World Example
const API_URL="https://api.github.com/users/harini-honey7";

async function HandlePromise2(){
    const data=await fetch(API_URL);
    const jsonValue=await data.json();

    console.log(jsonValue);
}
HandlePromise2();

// Error Handling 
const API_URL1="https://api.github.com/users/harini-honey7";

async function HandlePromise2(){
    try{

        const data=await fetch(API_URL1);
        const jsonValue=await data.json();
          console.log(jsonValue); 
    } catch (err){
        console.log(err);
    }
}
HandlePromise2();