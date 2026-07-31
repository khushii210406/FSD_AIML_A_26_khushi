// console.log("first");

//setTimeout(()=>(console.log("Hello")),1000);
// for(i = 0;i<10;i++){
//     console.log("second");
// }
// console.log("third");

// setTimeout(()=>{
//     console.log("one");
//     setTimeout(()=>{
//         console.log("two");
//         setTimeout(()=>{
//             console.log("three");
//             setTimeout(()=>{
//                 console.log("four");
//                 setTimeout(()=>{
//                     console.log("five");
//                 },1000)
//             },1000)
//         },1000)
//     },1000)
// },1000)

const myPromise = new Promise((resolve,reject)=>{
username = "khushi";
password = "1234";
if(username == "khushi" && password == "1234"){
    resolve("success")
}
else{
    reject("username or password is incorrect")
}
})
myPromise.then((msg)=>{
    console.log(msg)
}).catch((msg)=>{
    console.log(msg)
}).finally(()=>{
    console.log("All the resources have been closed")
})
