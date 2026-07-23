var a = 10;
var a = 20;
console.log(a);

/* 
this will give an error 
*/
// let b = 30;
// let b = 40; 
// console.log(b);

const b = 25;
console.log(b);
// b=a++;
// console.log(b);// this will give an error bcz b is constant

// function sum(a,b){
//     return a+b;
// }
// console.log("sum = " +sum(10,20));

const sum = (a,b) => a+b;
console.log("sum = " +sum(10,20));