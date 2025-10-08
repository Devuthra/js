//await is keyword we can use only inside the function
//async 

let getData=async()=>{
    try{
         let res=await fetch("https://fakestoreapi.com/products")//instead .then and. catch we use await
         console.log(res)


         let data= await res.json()
         console.log(data)
    }
    catch(err)
    {
        console.log(err)

    }
}
getData()