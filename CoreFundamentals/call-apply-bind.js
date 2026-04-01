let Name={
    firstname:"Radha",
    lastname:"krishna",
}

let printFullName= function(hometown,food){
    console.log(this.firstname+" "+this.lastname+" "+hometown+" "+food);
}

printFullName.call(Name,"Golok","venna");

let Name2={
    firstname:"shyam",
    lastname:"virndha",
}
printFullName.call(Name2,"vrindavan","payasam"); // call

printFullName.apply(Name2,["vrindavan","payasam"]);// apply

//bind
let printMyname=printFullName.bind(Name,"Golok","venna");
printMyname();