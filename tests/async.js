// async function greet(){

//     return "hello";
// }

// greet().then(result => console.log(result));


//await

async function main(){
    console.log("start");


    let result = await Promise.resolve("hello");

    console.log(result);
    console.log("end");
}
    main();




