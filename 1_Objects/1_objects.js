

const JSuser = {
    name: "Arijit",
    Age: 22,
    email: "arijit@google.com",
    location: "Purulia"
}

//Object.freeze(JSuser)
JSuser.email = "arijit@microsoft.com"

/* console.log(JSuser.email)
console.log(JSuser["location"]) */

//function

JSuser.greetings = function(){
    console.log("Hello User!")
}
JSuser.greetings2 = function() {
    console.log(`Hello JS User ${this.name}`)
}

console.log(JSuser.greetings())
console.log(JSuser.greetings2())