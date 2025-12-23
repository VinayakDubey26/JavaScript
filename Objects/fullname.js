// const person = {
//     firstName: "John",
//     lastName: "Doe",
//     age: 30,
//     getFullName: function() {
//         return `${this.firstName} ${this.lastName}`;
//     }
// }

const person = {
    firstName: "Vinayak",
    lastName: "Dubey",
    age: 20,
    city:"Mumbai",
    country:"India",
    getFullName() {  // No need for ": function"
        return `I am ${this.firstName} ${this.lastName} and i am ${this.age} years old. I live in ${this.city}, ${this.country}.`;
    }
}
console.log(person.getFullName());

const copyPerson = Object.assign({}, person);
console.log(copyPerson);
// Object.assign: To copy an object without modifying the original object
// Object.keys: To get the keys or properties of an object as an array