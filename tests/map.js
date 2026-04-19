let student = new Map();

student.set("name", "Rahul");
student.set("age", 20);

console.log(student);

console.log(student.get("name"));


student.set("marks", 90);
student.get("age");
student.has("name");
student.delete("age");

for(let [key, value] of student){
    console.log(key, value);
}

//O/p:

//name rahul
//marks 90


