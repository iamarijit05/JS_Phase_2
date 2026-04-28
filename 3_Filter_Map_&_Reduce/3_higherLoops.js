const coding = ["js","ruby","java","python","cpp"]
  
//callback fn
coding.forEach( function (val){
    //console.log(val);  
})

coding.forEach( (val)=> {
    //console.log(val); 
})

function printMe(item) {
    console.log(item);
}
//coding.forEach(printMe)  //we have to pass ref only not 'printMe()'

const myCoding = [
    {
        languageName: "java",
        languageFileName: "java"
    },
    {
        languageName: "javascript",
        languageFileName: "js"
    },
    {
        languageName: "python",
        languageFileName: "py"
    }
]

myCoding.forEach( (item) => {
    console.log(item.languageName);
    
})

//foreach dont return anything