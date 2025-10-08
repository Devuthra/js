//how to take api

let fetchedData=fetch("https://fakestoreapi.com/products")
console.log(fetchedData)//promise

// how to handle promise
//1. .then
//2. .catch
fetchedData.then((data)=>{
    console.log(data)//response

    let jsondata=data.json()
    console.log(jsondata) //promise

    jsondata.then((data)=>{
        console.log(data)//original data
    })
    .catch((err)=>{
        console.log(err)
    })

})

.catch((err)=>{
    console.log(err)
})