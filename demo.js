const num = [1, 2, 3, 4, 5];
// const b = num[0];
// const c = num[1];
const [b,c] = num;// destructuring of array
console.log("b",b);
console.log("c",c);

const student = {
    name: "Khushi",
    age: 40,
    branch:"AIML"
}
// const name = student.name;
// const age = student.age;
// const branch = student.branch;

const{name,age,branch} = student;
console.log(name);
console.log(age);
console.log(branch);