function calculateGrade(marks){
    if (marks>=90){
        return "A Grade";

    }

    else if (marks>=75){
        return "B Grade";
    }

    else if (marks >=50){
        return "C Grade";
    }
    else{
        return "Fail";
    }
}

//function

function studentResult(name, marks){
    const grade = calculateGrade(marks);

    console.log("student name: " + name);
    console.log("marks: " + marks);
    console.log("grade: " + grade);
}

//calling

studentResult("testing", 82);


