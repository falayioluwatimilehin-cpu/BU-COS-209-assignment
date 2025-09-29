// variables.js - let, const, block scoping
const PI = 3.14159;
let radius = 2;

if (true) {
  let radius = 10;
  console.log('inner radius:', radius); 
}

console.log('outer radius:', radius); 

const user = { name: 'Bayo' };
user.name = 'Bayo Ade';
console.log(user);
