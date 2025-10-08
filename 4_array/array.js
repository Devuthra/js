let arr1=[10,'html',true]
console.log(arr1)

//how to know the length of the array

console.log(arr1.length)

//array methods

//1.push()-To add the element at the end 
//return value is length of the modified array

let arr2=[20,30,40]
arr2.pudh(50)
console.log(arr2)

//2.






































//higher order array methods
// 1.map()

//map method is higher order array method
//It is used to travers the array and perform any operation with all the elements of the array.
//it willl return one new array
//it will take one call back there it will take 3 parameters(element,index,array)
//product

let number=[80,75,65,82,92]
//output: [85,80,70,87,97]  
let mappedArr=number.map((ele)=>{
    return ele*2
})
console.log(mappedArr)
  


// chaging lowercase--->uppercase
let subject=['html','css','js','java']
//['html','css']
let upper=subject.map((ele)=>{
return ele.toUpperCase();

})
console.log(upper)


//2.filter()
//it is higher order array method
//it will check the condition if the condition is matching and it will return one new array.

let filterArr=number.filter((ele)=>{//higher order condition   (()=> call back function)
return ele>80///condition
})
console.log(filterArr)


//3.reduce()
//It is one higherorder array method
//it will take 4 parameters
//1.accumulator
//2.element
//3.index
//4.array
//to reducing the array into single value

// 1.adding method

let arr=[10,20,30,40,50]

let sum=arr.reduce((acc,ele)=>{
    return acc+ele
})
console.log(sum)
//2.adding method

let arrr=[1,2,3]

let summ=0
for(let i=0;i<arrr.length;i++){
    summ=summ+arrr[i]
}
console.log(summ)


//4.sort---->method
//It will take 2 parameters
// sorting order in ascending or decending order.

//FirtsParameter---Secondparameter will give ascending order
//secondparameter---firstparameter will give decending order.

let arr11=[3,1,6,22,5,9]

let asc=arr11.sort((a,b)=>{
    return a-b
})
console.log(asc)

let dsc=asc.sort((a,b)=>{

return b-a
})

console.log(dsc)

let prices=[100,200,300,400]

let m=prices.map((ele)=>{
return ele+100
})
console.log(m)

//foreach
//It will not return anything

let x=prices.forEach((ele)=>{
    console.log(ele+100)
    return ele
})
console.log(x) 