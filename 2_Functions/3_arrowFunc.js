//this keyword - it refers to the current context


user = {
    username: "Arijit",
    age: 22,

    welcomeMessage: function() {
        console.log(`${this.username}, welcome to the Website`)
        console.log(this)
    }
    
}

//user.welcomeMessage()

//here we are changing the context
user.username = "Sam"
//user.welcomeMessage()

//in node env, this always refers to  empty obj
//console.log(this)

/*but if 'console.log(this)' , ran on browser then
 it gives op as Window obj, bcs on prev days there was no js engine except browser. but now we have standalone js engines, so node gives {} op.   */ 

//----------------------------------------

/* 
//throws undefined
function chai() {
    let username = "arijit"
    console.log(this.username)
}
//chai()  */


const chai = () => {
    let username = "arijit"
    console.log(this)
}
//chai()

//arrow fn
//need return if ->{} used, else no return
/*const addTwo = (num1, num2) => {
    return num1 + num2;
}*/

//implicit return
const addTwo = (num1, num2) => num1 + num2

console.log(addTwo(3,4));

//use {} while returning object
const retObj = (num1, num2) => ({username: "arijit"})
retObj(3,4)