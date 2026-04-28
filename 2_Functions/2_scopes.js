/* 
var has not block scope but
let has block scope

var is bug prone
*/

//calling the func before its defintion, allowed in js
console.log(addOne(5));

function addOne(num) {
    return num + 1
}


//but here we cant call before defn as we are holding in a variable, so throws error

//console.log(addTwo(5)) ->not allowed

const addTwo = function(num) {
    return num + 2;
}
console.log(addTwo(5))