//immediately invoked function expression

/* due to global scope and vars, it pollutes and causes problem, to remove this we use iife  */

//named iife
(
    function chai() {
        console.log(`DB CONNECTED`)
    }
)(); //must semicolon before any other iife

(
    (name) => {
        console.log(`DB CONNECTED ${name}`);     
    }
)('Arijit')