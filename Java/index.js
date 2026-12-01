// TODO: Create a global variable called globalCount
let globalCount = 0;
// TODO: Create a function that demonstrates local scope
function greet(){
let message = "Hello";
console.log(message);
}

// TODO: Create a function that tries to modify both variables
function difer(a, b) {
let message = a;
 globalCount = b ;
return  [message, b]
}
console.log(difer("Hi",8));
// TODO: Create a Student constructor function
class Student {
  constructor(name,last,grade,age) {
  // TODO: Create several student instances
    this.name = name,
    this.last = last,
    this.age = age,
    this.grade = grade
  }
}
const info = new Student("Raees","Karbelkar",21,12)
console.log(info);

// TODO: Create an object literal with nested properties
let students = {
  name:"Raees",
  last:"Karbelkar",
  age:21,
  grade:12
}
console.log(students);
