// try
// catch
// finally
// throw


// try{
//     //code 
// }

// catch{error}{
//     //code to handle error
// }

// finally{
//   //  always run
// }


try{
    let result = 10 / 0;
    console.log(result);
}

catch(error){
    console.log("An error occurred: ", error.message);

}
finally{
    console.log("Execution completed.")
}