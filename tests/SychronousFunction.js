console.log("start ");

console.log("task1");
console.log("task2");
console.log("end");
console.log("start");


function task1(){
    console.log("task1 started");


    //loop

    for(let i=0; i<5; i++){
        console.log("task1 - step", i);
    }

    console.log("task1 completed")
}

function task2(){
    console.log("task2 started");
    console.log("task2 completed")
}

task1();
task2();

console.log("end")



