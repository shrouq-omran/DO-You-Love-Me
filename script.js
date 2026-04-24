let h1=document.getElementById('word');
let yes=document.getElementById('yes');
let No=document.getElementById('No');
let h2=document.getElementById('h2');
let cont=document.querySelector(".container")

yes.addEventListener("click",()=>{
        h1.innerHTML="I love you too..❤";
        h1.style.color="darkred"
        h2.innerHTML="🤷‍♂️"
})

let conRac=cont.getBoundingClientRect();
let btnRec=No.getBoundingClientRect();

No.addEventListener("mouseover",()=>{
    let w=Math.floor(Math.random()*(conRac.width-btnRec.width))+1;
    let h=Math.floor(Math.random()*(conRac.height-btnRec.height))+1;
    console.log(w);
    console.log(h)
    No.style.left=w+"px";
    No.style.top=h+"px";
})
// No.addEventListener("click",()=>{
//     h1.innerHTML="Fuck you..😒";
//     h1.style.color="darkgray"
//     h2.innerHTML=""
// })