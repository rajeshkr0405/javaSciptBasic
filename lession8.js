// Declarative function
hello()
    function hello(){
            console.log("Hello! World!")
    }
// Anoymus function
var helloTw= function(){
    console.log("Hello ! World !")
}
helloTw()

//ES6 Syntax or arrow fucntion 
var hellothree=() =>{
    console.log("Hello world")
}
hellothree()

//Function with arguments
function printName(name, lastName){
    console.log(name + ' ' +lastName)
}
printName('Mike', 'Smith')

//Function with return

function multiplyBytwo(number){
    var result = number*2
    return result
}
var myResult = multiplyBytwo()
console.log(myResult)

//import function 
import { printage } from '../helpers/printhelprs.js'
printage(5)

//import everything
import * as helper from '../helpers/printhelprs.js'
helper.printage(20)