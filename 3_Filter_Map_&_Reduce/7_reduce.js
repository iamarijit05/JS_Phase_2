const myNums = [1,2,3]

/* myNums.reduce(function (acc, currval) {
    console.log(`acc: ${acc} and currval: ${currval}`)
    return acc+currval
},0) //we are taking 0 to initialize the value of Acc as 0

*/

const myTotal = myNums.reduce( (acc, curr) => acc+curr, 0)
//console.log(myTotal)

const shoppingCart = [
    {
        itemName: "js",
        price: 399
    },
    {
        itemName: "python",
        price: 699
    }
]

const totalBill = shoppingCart.reduce( (acc, item) => (item.price+acc),0)
console.log(totalBill)