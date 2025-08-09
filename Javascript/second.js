// function display(){
//     console.log("good afternoon");
// }

// display()

// console.log("after 10 minutes");
// display();

// function sum(i,j){   //named function
//     return i+j;
// }
// console.log(sum(2,4));

// let display=function(name){     //function without any name
//    console.log("welcome: ",name);
// }
// display("RAM")

// let displayk=(name) => {         //Arrow function mostly recommended in the javascript
//     console.log("welcome :",name);
// }
// displayk("Ajay");
// let result=(x,y) => x+y;  //when only one statement is used in the function then there is no use of using the flower braces and return statement 
// console.log("Result: ",result(100,195));

// let display=setTimeout(() => {  //set timeout function
//     console.log("welcome")
// }, 5000);

// display;

// function greet(name,callback){ // call back function
//    console.log("hello!",name);
//    callback();
//  }

// function sayBye(name){
//    console.log("Bye!");
//  }
// greet("sachin",sayBye);


// function greet(name="guest"){ // default parameter function
//    console.log("hello!",name);
//  }
// greet();
// greet("hello");

let employee = {  //Object
    id:111,
    name:"uday",
    city:"manglore"
}
console.log(employee);
console.log(employee.name); //retriving data through the dot
console.log(employee["name"]); //retriving data through the baracket

employee.salary=5000;  //adding the another row in the employee object

for(let key in employee)
{
    console.log("key : "+key+ "value: "+employee[key]);  //to retrive date in the object one by one
}

let {id, name, city}=employee;

console.log(id);
console.log(name);
console.log(city);