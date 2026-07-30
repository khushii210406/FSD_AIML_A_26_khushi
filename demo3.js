function sum(...num){
    let sum = 0;
    for(i of num ){
        sum = sum + i;
    }
    return sum;
}
console.log(sum(1, 2, 3, 3, 4, 5, 7));

const person = {
    name : "khushi",
    age : 20,
    id : 30105,
    branch : "AIML"
}

const{name, age, address, id, branch} = person;
console.log(person.name);
console.log(person.id);
console.log(person.branch);

const newstudent = {...person,
    address : "noida",
    state : "up"
}
console.log("person ", person);
console.log("new student", newstudent);
