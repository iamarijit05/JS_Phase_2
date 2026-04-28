//if we dont give: (), its reference

//rest / spread op: ...

/* function calcPrice(...num1) {
    return num1;
} */

function calcPrice(val1, val2, ...num1) {
    return num1;
}

//console.log(calcPrice(200,500,1000,3666))


//handling objects

user = {
    name: "Arijit",
    price: 799
}

function handleObject(userObj) {
    console.log(`Username is ${userObj.name} and price is: ${userObj.price}`);
    
}

//handleObject(user)
//passing obj itself
handleObject({
    name: "Sam",
    price: 7992
})