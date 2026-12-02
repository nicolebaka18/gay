let body=document.getElementById("body")
let button1=document.createElement("button")
button1.innerText="PITTURA"
button1.style="left:275px; font-weight:bold; color:#B08A45; background-color:#35121C; border-radius:100000px; border-style:solid; border-color:#B08A45; border-width:3px; position:relative; width: 150px; height:50px"
// 100000px per il border ratius mi pare un pochino esagerato eh
body.appendChild(button1)
button1.classList.add("button1")
button1.addEventListener("click",()=>{
    window.location.href = "pittura.html";
})
let button2=document.createElement("button")
button2.innerText="SCULTURA"
button2.style="left:325px; font-weight:bold; color:#B08A45; background-color:#35121C; border-radius:100000px; border-style:solid; border-color:#B08A45; border-width:3px; position:relative; width: 150px; height:50px"
body.appendChild(button2)
button2.classList.add("button2")
button2.addEventListener("click",()=>{
    window.location.href = "scultura.html";
})
let button3=document.createElement("button")
button3.innerText="LETTERATURA"
button3.style="left:375px; font-weight:bold; color:#B08A45; background-color:#35121C; border-radius:100000px; border-style:solid; border-color:#B08A45; border-width:3px; position:relative; width: 150px; height:50px"
body.appendChild(button3)
button3.classList.add("button3")
button3.addEventListener("click",()=>{
    window.location.href = "letteratura.html";
})
let button4=document.createElement("button")
button4.innerText="ARCHITETTURA"
button4.style="left:425px; font-weight:bold; color:#B08A45; background-color:#35121C; border-radius:100000px; border-style:solid; border-color:#B08A45; border-width:3px; position:relative; width: 150px; height:50px"
body.appendChild(button4)
button4.classList.add("button4")
button4.addEventListener("click",()=>{
    window.location.href = "architettura.html";
})

let contenitore=document.getElementById("contenitore")
contenitore.appendChild(button1);
contenitore.appendChild(button2);
contenitore.appendChild(button3);
contenitore.appendChild(button4);