

// console.log("start")

// console.log("task1")
// console.log("task2")
// console.log("task3")

// console.log("end")



//Asyncronous

console.log("Start");

function task1() {
    console.log("Task 1 Started");

    setTimeout(() => {
        for (let i = 0; i < 5; i++) {
            console.log("Task 1 - Step", i);
        }
        console.log("Task 1 Completed");
    }, 2000);
}

function task2() {
    console.log("Task 2 Started");
    console.log("Task 2 Completed");
}

task1();
task2();

console.log("End");



