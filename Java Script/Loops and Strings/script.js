//Loops

//For Loop
// for(let i=1;i<=10;i++){
//     console.log("Shivam")
// }
// console.log("The loop has ended")

//To calculate sum of 1 to 5 or sum of n natural numbers


// let sum =0;
// let n=9;
// for(let i=1;i<=n;i++){
//     sum=sum+i;
// }
// console.log("sum=",sum)

//while loop

// let i=1
// while(i<=5){
//     console.log("i=",i);
//     i++;
// }

//do while loop

// let i = 20
// do {
//     console.log(i)
// } while (i <= 10)

//for of loop It is used to put loop on strings and arrays

// let str="ApnaCollege"
// let arr=[1,2,3,4,5,6,7,8,9,10]

// for(let i of arr){
//     console.log("i=",i)
// }

//for in loop used to put loop on objects

// let Student={
//     name:"Shivam Singh Chouhan",
//     age:19,
//     cgpa:7.33,
//     isPass:true
// }

// for(let i in Student){
//     console.log(i)
// }

//print all even numbers from 0 to 100


// for (let i = 0; i <= 100; i++) {
//     if(i%2!=0){
//         console.log(i)
//     }

//     // console.log(i)
// }

//Create a game where you start with any random game number. Ask the user to keep guessing the game number until the user enters correct value 

// let a=7;
// let num=prompt("Enter your number:")


// if(num==7){
//     console.log("Congrats You Enter The correct Number!")
// }
// else if(num!=a){
//     console.log("Please Try again")
// }

// else if(num>4 && num<10){
//     console.log("You Are Very Close!")
// }
// else if(num>10 && num<20){
//     console.log("You Are Very Far!")
// }
// else{
//     console.log("Better Luck Next Time")
// }

// let gameNum=25;
// let userNum=prompt("Guess the Game number:");

// while(userNum!=gameNum){
//     let userNum=prompt("You entered wrong number.Guess Again:")

// }
// console.log("Congratulations you entered the right number!")

//STRINGS

// let str="Shivam"

// console.log(str)
// console.log(str.length)
// console.log(str[3])

//Template Literals

// let specialString=`This is a template literal`
// console.log(typeof(specialString))

//example

// let obj={
//     item:"pen",
//     price:10,
// }

// console.log("the cost of",obj.item,"is",obj.price,"rupees")  //using normal string method

// let output=`the cost of ${obj.item} is ${obj.price} rupees` //using template literal method it is more easy and simple
// console.log(output)

// console.log("Shivam \n singh")

//String Methods

// let str="Shivam singh"
// console.log(str.toUpperCase())
// console.log(str.toLowerCase())

// let str1="               I am becoming a software engineer                      "
// console.log(str1.trim())

//prompt the user to enter their full name .Generate a username for them based on the input. start username with @,followed by their fullname and ending with the full name length.

let userName = prompt("Enter your name:")

console.log("@" + userName + userName.length)
