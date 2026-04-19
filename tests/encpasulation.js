class Student {
marks = 50;

setMarks(value) {
this.marks = value;
}

getMarks() {
return this.marks;
}
}

let s = new Student();

s.setMarks(100); // controlled change
console.log(s.getMarks()); // controlled access
