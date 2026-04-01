const saveUser=(user)=>{
    localStorage.setItem('user',JSON.stringify(user));
}

const getUser=()=>{
    return JSON.parse(localStorage.getItem('user'));
}



const removeUser=()=>{
    localStorage.removeItem('user');
}

const clearStorage=()=>{
    localStorage.clear();
}

saveUser({name:'honey',age:23});
console.log(getUser());
// removeUser();
// clearStorage();
