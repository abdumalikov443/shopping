class Person {
    static serialNumber = 34
    constructor(name, age) {
        this.name = name, 
        this.age = age
    }

    introduce() {
        console.log(`Hello, my name is ${this.name} and I am ${this.age} y.o`);
    }

    greet() {
        console.log('Hello, how are you doing bro?');
    }

    static help() {
        console.log('I am person class, how may I help you?');
    }
}

const person1 = new Person('John', 24);
const person2 = new Person('Andrew', 21);
const person3 = new Person('Tom', 27);

person1.greet();
person2.introduce();
Person.help();