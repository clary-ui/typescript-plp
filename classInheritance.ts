// Parent class - Person

class Person {
    name: string;
    age: number;

    constructor(name: string, age: number) {
        this.name = name;
        this.age = age;
    }

    introduce(): void {
        console.log("My name is " + this.name);
    }
}


// Child class - Student

class Student extends Person {
    major: string;

    constructor(name: string, age: number, major: string) { // Student inherits name, age, and introduce() from Person.
        super(name, age); // super() calls the parent constructor.
        this.major = major; // Student also has its own major property

    }

    showMajor(): void {
        console.log("My major is " + this.major);
    }
}


// Create objects

let person1 = new Person("Alex", 25);
let student1 = new Student("Sam", 20, "Computer Science");


// Call functions

person1.introduce();  //My name is Alex
student1.introduce(); // My name is Sam
student1.showMajor(); // My major is Computer Science


// Modify object properties

person1.age = 26;
student1.major = "Library Science";

console.log(person1.age);    // 26
console.log(student1.major); // Library Science
