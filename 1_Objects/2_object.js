/* const obj1 = {1: "a",2:"b"}
const obj2 = {3:"c",4:"d"}

//const obj3 = Object.assign({},obj1,obj2)
const obj3 = {...obj1,...obj2}
console.log(obj3)

//db

const users = [
    {
        id: 1,
        email: "abc@gmail.com"
    },
    {
        id: 2,
        email: "abc@gmail.com"
    },
    {
        id: 3,
        email: "abc@gmail.com"
    }
]

console.log(users[1].email) */

//phase 2

const tinderUser = {

}

tinderUser.id = 1
tinderUser.name = "Arijit"
tinderUser.isLoggedIn = false

//console.log(tinderUser)


//much imp, return type is array, used in db ops, used for loop through
console.log(Object.keys(tinderUser))
console.log(Object.values(tinderUser))
console.log(Object.entries(tinderUser))
console.log(tinderUser.hasOwnProperty('isLoggedIn'))
