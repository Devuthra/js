
let main=document.querySelector("main")
console.log(main);



let display =(data)=>{
    console.log(data);
     let main=document.querySelector("main")
    data.map((ele)=>{
        console.log(ele)
        let div=document.createElement("div")
        div.classList.add("card")
        div.innerHTML=`<img src=${ele.image}
        <h4>Title:${ele.title}</h4>
        <h4>Price:${ele.price}</h4>
        <h4>Rating:${ele.rating.rate}</h4>`
        main.append(div)
    })
}

let getData =async()=>{
    try{
        let res=await fetch("https://fakestoreapi.com/products");
        let data=await res.json()
        //console.log(data)
        display(data)
    }
    catch(err)
    {
        cosole.log(err)
    }
}
getData()
