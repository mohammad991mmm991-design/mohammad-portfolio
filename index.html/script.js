// ================= CURSOR GLOW =================

const glow = document.querySelector(".cursor-glow");
const cursor = document.querySelector(".cursor");


document.addEventListener("mousemove", e => {

    if(glow){

        glow.style.left = e.clientX + "px";
        glow.style.top = e.clientY + "px";

    }


    if(cursor){

        cursor.style.left = e.clientX + "px";
        cursor.style.top = e.clientY + "px";

    }

});




// ================= CARD 3D EFFECT =================


const cards = document.querySelectorAll(".card");


cards.forEach(card => {


    card.addEventListener("mousemove", e => {


        const rect = card.getBoundingClientRect();


        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;



        const rotateX =
        (y - rect.height / 2) / 10;



        const rotateY =
        (rect.width / 2 - x) / 10;



        card.style.transform =
        `
        perspective(700px)
        rotateX(${rotateX}deg)
        rotateY(${rotateY}deg)
        `;


    });



    card.addEventListener("mouseleave",()=>{


        card.style.transform =
        "perspective(700px) rotateX(0) rotateY(0)";


    });


});





// ================= REVEAL ANIMATION =================


const reveals = document.querySelectorAll(".reveal");


function reveal(){

    reveals.forEach(item=>{


        const top =
        item.getBoundingClientRect().top;


        if(top < window.innerHeight - 100){

            item.classList.add("active");

        }


    });


}


window.addEventListener("scroll",reveal);

reveal();






// ================= TYPING EFFECT =================


const typing = document.querySelector(".typing");


const texts=[

"به سایت من خوش آمدید",

"طراح وب هستم",

"عاشق تکنولوژی و خلاقیت هستم"

];


let textIndex=0;
let charIndex=0;
let deleting=false;



function typeEffect(){


    if(!typing) return;


    let text=texts[textIndex];



    if(!deleting){


        typing.textContent =
        text.substring(0,charIndex+1);


        charIndex++;



        if(charIndex===text.length){


            deleting=true;


            setTimeout(typeEffect,1500);

            return;

        }


    }else{


        typing.textContent =
        text.substring(0,charIndex-1);


        charIndex--;



        if(charIndex===0){


            deleting=false;


            textIndex++;


            if(textIndex===texts.length){

                textIndex=0;

            }


        }


    }



    setTimeout(typeEffect,100);


}


typeEffect();








// ================= COUNTERS =================



const counters=document.querySelectorAll(".counter");


let counterStarted=false;



function startCounters(){


    if(counterStarted) return;


    counters.forEach(counter=>{


        let target =
        Number(counter.dataset.target);



        let current=0;


        let speed =
        target / 60;



        const update=()=>{


            current += speed;



            if(current < target){


                counter.textContent =
                Math.ceil(current);


                requestAnimationFrame(update);


            }else{


                counter.textContent=target;


            }


        };


        update();



    });



    counterStarted=true;


}


window.addEventListener("scroll",()=>{


    const stats =
    document.querySelector(".stats");


    if(stats){


        if(stats.getBoundingClientRect().top
        < window.innerHeight){


            startCounters();


        }


    }


});








// ================= PARTICLES =================



const canvas =
document.getElementById("particles");



if(canvas){


const ctx =
canvas.getContext("2d");



let particles=[];



function resizeCanvas(){


    canvas.width =
    window.innerWidth;


    canvas.height =
    window.innerHeight;


}



resizeCanvas();


window.addEventListener(
"resize",
resizeCanvas
);




for(let i=0;i<120;i++){


    particles.push({

        x:Math.random()*canvas.width,

        y:Math.random()*canvas.height,

        size:Math.random()*2+1,

        speed:Math.random()*0.5+0.2

    });


}




function animateParticles(){


    ctx.clearRect(
    0,
    0,
    canvas.width,
    canvas.height
    );



    particles.forEach(p=>{


        ctx.beginPath();


        ctx.arc(
        p.x,
        p.y,
        p.size,
        0,
        Math.PI*2
        );


        ctx.fillStyle="white";


        ctx.fill();



        p.y -= p.speed;



        if(p.y<0){

            p.y=canvas.height;

        }


    });



    requestAnimationFrame(
    animateParticles
    );


}



animateParticles();


}








// ================= THEME =================
const toggle = document.getElementById("theme-toggle");


if(toggle){


    const savedTheme = localStorage.getItem("theme");


    if(savedTheme === "light"){

        document.body.classList.add("light");

        toggle.textContent="☀️";

    }



    toggle.addEventListener("click",()=>{


        document.body.classList.toggle("light");



        if(document.body.classList.contains("light")){


            localStorage.setItem("theme","light");

            toggle.textContent="☀️";


        }else{


            localStorage.setItem("theme","dark");

            toggle.textContent="🌙";


        }


    });


}








// ================= LOADER =================



window.addEventListener("load",()=>{


const loader =
document.getElementById("loader");



if(loader){


setTimeout(()=>{


loader.classList.add("hide");


},1500);


}


});








// ================= MOBILE MENU =================



const menuBtn =
document.querySelector(".menu-btn");


const navLinks =
document.querySelector(".nav-links");



if(menuBtn && navLinks){


menuBtn.addEventListener("click",()=>{


navLinks.classList.toggle("active");


});


}








// ================= ACTIVE NAV =================



const sections =
document.querySelectorAll("section");


const navItems =
document.querySelectorAll(".nav-links a");



window.addEventListener("scroll",()=>{


let current="";



sections.forEach(section=>{


if(!section.id) return;



const top =
section.offsetTop - 200;



if(scrollY >= top){

current=section.id;

}



});



navItems.forEach(link=>{


link.classList.remove("active");



if(link.getAttribute("href")
===
"#"+current){


link.classList.add("active");


}


});


});