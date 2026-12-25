// CURSOR
const cursor = document.querySelector(".cursor");

document.addEventListener("mousemove", e => {
  cursor.style.left = e.clientX + "px";
  cursor.style.top = e.clientY + "px";
});

// TYPING
const words = ["Film Director","Editor","Designer"];
let i=0,j=0,del=false;

function type(){
  let w = words[i];
  j = del ? j-1 : j+1;
  document.getElementById("typing").textContent = w.slice(0,j);

  if(j===w.length){ del=true; setTimeout(type,1000); return;}
  if(j===0){ del=false; i=(i+1)%words.length;}

  setTimeout(type, del?60:100);
}
type();

// BLOBS
gsap.to(".b1",{x:100,y:80,duration:5,repeat:-1,yoyo:true});
gsap.to(".b2",{x:-120,y:-60,duration:6,repeat:-1,yoyo:true});
gsap.to(".b3",{x:80,y:-100,duration:7,repeat:-1,yoyo:true});

// PARALLAX
gsap.registerPlugin(ScrollTrigger);

document.querySelectorAll(".poster").forEach((el,i)=>{
  gsap.to(el,{
    y: i%2===0?-180:180,
    scrollTrigger:{
      trigger:"#posters",
      start:"top bottom",
      end:"bottom top",
      scrub:1.5
    }
  });
});