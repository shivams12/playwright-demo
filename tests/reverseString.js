let str = "hello";

//["h", "e", "l", "l", "o"]
// let reversed = str.split("").reverse().join("");
// console.log(reversed);


let reverse = "";

for (let i=str.length-1; i>=0; i--){
    reverse += str[i];
}

console.log(reverse);