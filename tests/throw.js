function divide(a, b){

    if (b === 0) {
        throw new Error("Division by zero is not allowed");
    }
    return a/b;
   
}

try{
    console.log(divide(10, 2));
}
catch(error){
    console.log("An error occurred: ", error.message);
}