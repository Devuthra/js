//TOPICS

//1.document.getElementById()
//2.document.getElementByClass()
//3.document.getElementByTagName()
//4.document.querySelector()


//QUESTIONS ASKED
//1.HOW TO TARGET
//2.HOW TO WRITE
///3.HOW TO APPLY CSS
//4.HOW TO GIVE CLASS

//1.how to target elements
//

//? by id

let logo=document.getElementById("logo")
console.log(logo)

//target by classname
// class name will be generate in array if we want any particular array use index[]
let cards=document.getElementsByClassName("card")
console.log(cards)

let secondCard=cards[1]//////cards[] is to specify indiviaully
console.log(secondCard)

//? by tagname

let lists=document.getElementsByTagName("li")
console.log(lists[2])

///?qeuryselector()-id---->use #
//It will take only one element
let logo2=document.querySelector("#logo")
console.log(logo2)

//querySelector() class------->.
let card1=document.querySelector(".card")
console.log(card1)

//querySelcetor() tagname
let li=document.querySelector("li")
console.log(li)

//?quqerySelectorAll()
let  c =document.querySelectorAll(".card")
console.log(c[1]) //giving index to specify particularly


//How to get or set content inside element
let cardss=document.getElementsByClassName("card")
console.log(cardss[1].innerText) // It will x
console.log(cardss[1].innerHTML)
console.log(cardss[2])
cardss[2].innerText ="<h2> hii this is js </h2>"
cardss[1].innerHTML="<h4> hii this is js using innerhtml"//it will replace


//How to apply css

// Targeting list==>about
let items=document.getElementsByTagName("li")
console.log(items)

let about=items[1]
console.log(about)

about.style.color="red"
about.style.textDecoration="underline"

let firstcard=document.querySelector(".card")
console.log(firstcard)

// OR WE CAN USE CLASSNAME

//let firstcard=document.getElementByclassName("".card")
//console.log(firstcard)
//let firstcard1=firstcard[2]
//console.log(firscard1)

firstcard.classList.add("dark")
console.log(firstcard.classList)


//to remove classList

firstcard.classList.remove("dark")

//How to create an element
 let div=document.createElement("div")
 console.log(div)

 div.classList.add("circle")
 //where to create an element

 cardss[2].after(div)


 //create footer

let footer=document.createElement("div")
footer.classList.add("footer")
footer.innerHTML=<p>This is footer from js file</p>

let main=document.querySelector("main")
console.log(main)

main.after(footer)












