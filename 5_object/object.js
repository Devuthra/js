//take variable-->curly braces-->take object
//how to declare
let student={
    sid:101,
    sname:"dev",
    isPlayer:true,
    skills:['java','web','sql'],
    Work :()=>{
        console.log("eat sleep repeat")
    },
address:{
city:"chennai",
pincode:23452
}
}
console.log(student)

// how to access

console.log(student.sname)
console.log(student.skills[2])
student.Work()
console.log(student.address.city)

let employee={
    ename:"devaki",
    eid:102,
    salary:20000
}
console.log(employee.ename)
console.log(employee)
// how to modify
///access----->update the value
employee.eid=110
console.log(employee)


//how to add
//obkectname. keyword want to add

employee.phno=6379313319
console.log(employee)

//how to delete
//delete keyword-->obj name.varable name

 delete employee.salary
 console.log(employee)

 //methods

 //*1.object.keys()

 //object.keys--->(object name)
 //it will return the keys in the form of array.

 let player={
    playerName:"uthira",
    age:46,
    team:"india"
 }
 let keys=Object.keys(player)
 console.log(keys)

//*2.object.values()

 //it will return all the values

 let values=Object.values(player)
 console.log(values)

 //*3.object.entries()
 // It will return one nested array where all the key and value pair will be stored in seperate array.

 let key_values=Object.entries(player)
 console.log(key_values)

 //*4.object.freeze()
 
 let ob1={
    obname:"pen",
    color:"Red",
 }
 console.log(ob1)

 Object.freeze(ob1)

 ob1.color="black" //we cannot modify
 delete ob1.color  // we cant delete
 ob1.price=20     //we cant add
 console.log(ob1)

//*5.object.isFrozen()
//it used to check whether the obejct is freeze are not

console.log(Object.isFrozen(ob1))//true
console.log(Object.isFrozen(player))//false
