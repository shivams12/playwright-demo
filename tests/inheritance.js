//Inheritance


//class:
//object//

class Animal{

    speak(){
        console.log("Aniaml make sound");
    }
}

class Dog extends Animal{
    bark(){
        console.log("Dog barks");
    }
}
let d= new Dog();
d.speak();
d.bark();