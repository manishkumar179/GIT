let original = {
    name:"Manish",
    address:{
        city:"Mumbai"
    }
}

// let shallow = {...original}
let shallow = Object.assign({},original)

original.address.city= "Aurangabad"
original.name = "Rahul"



console.log("original", original);
console.log("shallow" , shallow);