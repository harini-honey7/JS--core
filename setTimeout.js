console.log("Start")

setTimeout(function cb(){
    console.log("OHH MYY GOODNESS")
},0);

console.log("End");

let StartDate= new Date().getTime();
let endDate= StartDate;
while(endDate<StartDate+10000){
endDate=new Date().getTime();
}

console.log("Sayonara");