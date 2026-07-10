const avatar = document.querySelector(".avatar");

document.addEventListener("mousemove", (e) => {

    const rotate = (e.clientX / window.innerWidth) * 20 - 10;

    avatar.style.transform =
        `translateY(-10px) rotateY(${rotate}deg)`;

});

// Roadmap Animation

const cards = document.querySelectorAll(".roadmap-card");

const observer = new IntersectionObserver((entries)=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.classList.add("show");

}

});

},{
threshold:0.2
});

cards.forEach(card=>{

observer.observe(card);

});
