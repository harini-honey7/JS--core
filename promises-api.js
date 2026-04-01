// promise.all
const p1= new Promise((reslove,reject)=>{
    //setTimeout(()=>{reslove("p1 successful"),7000});
    setTimeout(()=>{reject("p1 failed"),3000});
});

const p2= new Promise((reslove,reject)=>{
    setTimeout(()=>{reject("p2 failed"),3000});
    //setTimeout(()=>{reslove("p2 successful"),7000});
})

const p3= new Promise((reslove,reject)=>{
  //  setTimeout(()=>{reslove("p3 successful"),2000});
    setTimeout(()=>{reject("p3 failed"),5000});
});

// Promise.all([p1,p2,p3])
// Promise.allSettled([p1,p2,p3])
// Promise.race([p1,p2,p3])
Promise.any([p1,p2,p3])
.then((res)=>{
    console.log(res);
})
.catch((err)=>{
    console.error(err);
    console.log(err.errors);
});



