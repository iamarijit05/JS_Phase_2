//for of
const arr = [1,2,3,4,5]
for (const num of arr) {
    console.log(num);
}

const myObj = {
    'game1': 'NFS',
    'game2': 'spiderman'
}

/*
//it will not work for obj
for(const [key, value] of myObj) {
    console.log(key, ':-',value);
}*/