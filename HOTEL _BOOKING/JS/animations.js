import gsap from "gsap";

gsap.from(".glass-panel",{
scale:.7,
opacity:0,
duration:2
});

gsap.from(".card",{
y:100,
opacity:0,
stagger:.2,
duration:1.5
});

gsap.from(".navbar",{
y:-100,
duration:1
});