let Name={
    firtname:"Zenistuu",
    lastname:"Agatsuma",

}
let PrintName= function(style,forms){
    console.log(this.firtname+" "+this.lastname+" "+style+" "+forms);
}

let Myname= PrintName.bind(Name,"Thunderflash","fire-7thform");
Myname();
 
Function.prototype.mybind=function(...args){
    let obj=this,
    params=args.slice(1);
    return function(...args2){
    obj.apply(args[0],[...params,...args2]);
       
    }
}

 let MYname2=PrintName.mybind(Name,"Thunder","fire");
 MYname2();
