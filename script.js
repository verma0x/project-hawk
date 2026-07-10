const avatar = document.querySelector(".avatar");

let angle = 0;

document.addEventListener("mousemove",(e)=>{

    angle = (e.clientX/window.innerWidth)*20-10;

    avatar.style.transform=`rotateY(${angle}deg)`;

});