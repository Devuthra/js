let form=document.querySelector("form")

form.addEventListener("submit",(e)=>{
    e.preventDefault()

    let lemail =document.getElementById("lemail").value

    let lpass=document.getElementById("lpass").value

    console.log({lemail,lpass})

    // take the data from the local storage

    let semail=localStorage.getItem("sname")
    let spass=localStorage.getItem("spass")
    console.log({sname,spass})
 if(semail ==lemail && spass==lpass)
 {
    alert("login done sucessfully")
    open("./home.html")
 }
    console.log("login done")
})