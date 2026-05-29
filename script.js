window.addEventListener("load",()=>{

  setTimeout(()=>{
    document.getElementById("loader").style.opacity="0";

    setTimeout(()=>{
      document.getElementById("loader").style.display="none";
    },1000);

  },2500);

});

/* OPEN SURPRISE */

const openBtn = document.getElementById("openBtn");
const surpriseSection = document.getElementById("surpriseSection");

openBtn.addEventListener("click",()=>{

  surpriseSection.style.display="block";

  gsap.from(".glass-card",{
    y:100,
    opacity:0,
    duration:1
  });

  gsap.from(".photo-card",{
    scale:0.8,
    opacity:0,
    duration:1,
    stagger:0.2
  });

  gsap.from(".timeline-item",{
    x:-100,
    opacity:0,
    duration:1,
    stagger:0.3
  });

  gsap.from(".love-letter",{
    y:100,
    opacity:0,
    duration:1
  });

  gsap.from(".final-message",{
    scale:0.8,
    opacity:0,
    duration:1
  });

  surpriseSection.scrollIntoView({
    behavior:"smooth"
  });

});

/* MUSIC */

const music = document.getElementById("bgMusic");
const musicBtn = document.getElementById("musicBtn");

let playing = false;

musicBtn.addEventListener("click",()=>{

  if(!playing){
    music.play();
    musicBtn.innerHTML =
      '<i class="fa-solid fa-pause"></i>';
    playing = true;
  }else{
    music.pause();
    musicBtn.innerHTML =
      '<i class="fa-solid fa-music"></i>';
    playing = false;
  }

});

/* FLOATING HEARTS */

function createHeart(){

  const heart = document.createElement("div");

  heart.innerHTML="❤️";

  heart.style.position="fixed";
  heart.style.left=Math.random()*100+"vw";
  heart.style.top="100vh";
  heart.style.fontSize=Math.random()*20+15+"px";
  heart.style.opacity=Math.random();

  heart.style.zIndex="999";

  document.body.appendChild(heart);

  gsap.to(heart,{
    y:-window.innerHeight-200,
    x:Math.random()*200-100,
    duration:6+Math.random()*5,
    ease:"none",

    onComplete:()=>{
      heart.remove();
    }
  });

}

setInterval(createHeart,500);