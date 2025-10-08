console.log('event in js')

let display=()=>{
    console.log('I am display function')
}

let header=document.querySelector('header')

let color=()=>{
    header.style.backgroundColor='orange'
}

let card1=document.querySelector('.card1')
let card2=document.querySelector('.card2')

let content=()=>{
    card2.innerHTML=card1.innerHTML

    card1.innerHTML=``
    console.log('copied')
}

let mgs=()=>{
    alert('good afternoon') //alert msg
}

let card=document.querySelector('.card')
let changebg=()=>{
    console.log('hover')
    card.style.backgroundColor='green'
}
let changebg2=()=>{
    console.log('hiiii')
    card.styel.backgroundColor='red'
}