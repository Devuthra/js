//json-javascrippt object notation
//It is a ligthweight datainterchange format
//That is easy for humans to ead and write,and easy for machines to parse and generate

//ADVANTAGE OF JSON:

//HUMAN=READABLE:
//*JSON structure is easy for developers to understand and write

//LIGHTWEIGHT:
//JSON is a minimal format that reduces the size of the data being transmitted.

//LAUNGAUGE INDEPENDENT:
//JSON can be used with many programming language,
//inculding javascript,python,ruby,java etc.
let person={
    personName:"rohit",
    age:46,
    city:"chrnnai",
    isPlayer:true
}
console.log(person)

//json:
//*json.stringify()
//This method is used to convert any js object  into JSON

let jsonData=JSON.stringify(person)
console.log(jsonData)
console.log(typeof jsonData)

//JSON.parse()
//This is used to convert any JSON into js object 

let ob1=JSON.parse(jsonData)
console.log(ob1)


let employee=[
    {
        eid:1,
        ename:"devaki",
        salary:30000
    },
    {
        eid:2,
        ename:"mani",
        salary:30000
    },
    {
        eid:3,
        ename:"nivi",
        salary:20000
    }

]
console.log(employee)

employee.map((ele)=>{
console.log(ele.ename)
})

employee.map((ele)=>{
    console.log(ele.eid)
})

employee.map((ele)=>{
    console.log(ele.salary)
})
//Object Destructure
let student={
    sname:"aravind",
    age:26,
    isStudent:true,
    skills:['html','css','js']
}
let{sname,skills,age,isStudent}=student
console.log(sname)


//! rest parameter
//to store rest of the parameters to store
// it denotes in three dotes


let display=(a,b,...c)=>{
    console.log(a)
     console.log(b)
      console.log(c)
}
      display(10,20,30,40)

//! spread operator
//used in object merging
//*function calls
//array concatination
//spreading the element into indiviual


let arr1=[10,20,30]
let arr2=[40,50,60]
let arr3=[...arr1,...arr2]
console.log(arr3)

let arr4=[1,2,3,4,5,6,7,8]

let[a,b,...c]=arr4

console.log(a)
console.log(b)
console.log(c)

