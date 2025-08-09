
// export function add(x,y) //export function execution
// {
//     return x+y;
// }
// export function sub(x,y)
// {
//     return x-y;
// }
// export function mul(x,y)
// {
//     return x*y;
// }

// let result=add(10,20);
// console.log("result: ",result);

// console.log("program started");  //aysnchronous program start

// setTimeout(() => {
//     console.log("fectching data from api");

// }, 5000);


// console.log("close"); //asynchronous program end


// const datas = [                                           //aysnchronous program solving with th help of call back
//     { name: "ABC", proffesion: "software Developer" },
//     { name: "XYZ", proffesion: "Software tester" }
// ]

// function getDatas() {
//     setTimeout(() => {
//         let output = "";
//         datas.forEach((data, index) => {
//             output += `<li> ${data.name} - ${data.proffesion}<li>`
//         });
//         document.body.innerHTML = output;
//     }, 3000);
// }

// function createData(newData, callback) {
//     setTimeout(() => {
//         datas.push(newData);
//         callback();
//     }, 5000);
// }

// createData({ name: "cft", proffesion: "software helper" }, getDatas)  // call back function end


// const datas = [                                               // promise function program start
//     { name: "ABC", proffesion: "software Developer" },
//     { name: "XYZ", proffesion: "Software tester" }
// ]

// function getDatas() {
//     setTimeout(() => {
//         let output = "";
//         datas.forEach((data, index) => {
//             output += `<li> ${data.name} - ${data.proffesion}<li>`
//         });
//         document.body.innerHTML = output;
//     }, 3000);
// }

// function createData(newData) {
//     return new Promise((resolve, reject) => {


//         setTimeout(() => {
//             datas.push(newData);
//             let error = true;
//             if (!error) {
//                 resolve();
//             }
//             else {
//                 reject("some error has occured. . .");
//             }

//         }, 5000);
//     })
// }

// createData({ name: "cft", proffesion: "software helper" })
//     .then(getDatas)
//     .catch(err => console.log(err));                                   //promise function end

// const datas = [                                               // async await function program start
//     { name: "ABC", proffesion: "software Developer" },
//     { name: "XYZ", proffesion: "Software tester" }
// ]

// function getDatas() {
//     setTimeout(() => {
//         let output = "";
//         datas.forEach((data, index) => {
//             output += `<li> ${data.name} - ${data.proffesion}<li>`
//         });
//         document.body.innerHTML = output;
//     }, 3000);
// }

// function createData(newData) {
//     return new Promise((resolve, reject) => {


//         setTimeout(() => {
//             datas.push(newData);
//             let error = false;
//             if (!error) {
//                 resolve();
//             }
//             else {
//                 reject("some error has occured. . .");
//             }

//         }, 5000);
//     })
// }
// async function start() {
//     await createData({ name: "cft", proffesion: "software helper" })
//     getDatas();
// }                               //aync await function end
// start();


// let name = "hello world";                    //ES6 starts
// let city = "computer";
// let proffesion = "coding";
// console.log("welcome to my world. My name is:", name, "I am from:", city, "my profession", proffesion)//normal method
// console.log(`My name is:${name}.I am from:${city}`); //template literals

// let num = [10, 20, 30, 40]; //Destructuring
// let [x, y, z, a] = num;
// console.log(x);
// console.log(y);

// let num = [10, 20, 30, 40];           //spread operator
// let second_num = [...num, 50, 60]
// console.log(num);
// console.log(second_num)

// function displayName(...names) {                //Rest operator
//     console.log(names);
// }
// displayName("ajay", "sachin", "rahul");

// function sum(...numbers) {
//     return numbers.reduce((a, b) => a + b);
// }

// console.log(sum(1, 5, 6, 7, 5, 3));

// class Employee {                             // CLASS program start
//     constructor(name) {
//         this.name = name;
//     }
//     greet() {
//         console.log(`welcome:${this.name}`);
//     }
// }

// let emp = new Employee("Ravi");
// let emp1 = new Employee("sudharshan");
// emp.greet();                                  //class program end


// let emp = new Map();         //Map program start

// emp.set("id", "111");
// emp.set("name", "gyu");

// console.log(emp.get("id"))    //map program end

// let set = new Set();    //
// set.add(10);
// set.add(20);
// set.add(30);
// set.add(20);
// console.log(set)


// let a={x:1}
// let b=a
// x=2
// console.log(a.x)

console.log(2**3);