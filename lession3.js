//Object creation and manipulation
var customer = {
    firstName : "Rajesh",
    lastName : "Kumar",
    cars : ["Volvo", "Toyota","Tesla"]
}
//dot notaion 
customer.firstName = 'Mike'
//Bracket notation 
customer['lastName'] = 'Silver'
console.log(`${customer.firstName} ${customer.lastName}`)

//Arrays
var car = ["Volvo", "Toyota","Tesla"]
car[1]= "BMW"
console.log(car)
console.log(customer.cars[1])