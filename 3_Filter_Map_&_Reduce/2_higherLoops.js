//for in
const myObj = {
    js: 'javascript',
    cpp: 'c++',
    rb: 'Ruby',
    swift: "swift by apple"
}

for(const key in myObj) {
    console.log(`${key} shortcut is for ${myObj[key]}`)
}

const arr = [1,2,3,4,5]

for(const key in arr) {
    console.log(key); //prints index only
    //console.log(arr[key]);
}