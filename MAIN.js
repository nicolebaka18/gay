let body=document.getElementById("body")
let button1=document.getElementById("button1")
button1.addEventListener("click",()=>{
    window.location.href = "pittura.html";
})
let button2=document.getElementById("button2")
button2.addEventListener("click",()=>{
    window.location.href = "scultura.html";
})
let button3=document.getElementById("button3")
button3.addEventListener("click",()=>{
    window.location.href = "letteratura.html";
})
let button4=document.getElementById("button4")
button4.addEventListener("click",()=>{
    window.location.href = "architettura.html";
})

let contenitore=document.getElementById("bottoni")
contenitore.appendChild(button1);
contenitore.appendChild(button2);
contenitore.appendChild(button3);
contenitore.appendChild(button4);
