interface personlive{
    name:string,
    age:number,
    address:string
}
function displayUser(user:personlive,keys: keyof personlive){
    console.log(user[keys]);
}

const keys : keyof personlive = "age";

displayUser({name:"harsh",age:24,address:"rewari"},"age");