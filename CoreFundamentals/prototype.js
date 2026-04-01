let obj={
    name:"Honey",
    city:"palakad",
    getIntro:function(){
        console.log(this.name+"from"+this.city);
    }
}

let obj1={
    name:"Shyam",
}


// NEVER DO THIS ITS JUST AN EXAMPLE
obj1.__proto__=obj