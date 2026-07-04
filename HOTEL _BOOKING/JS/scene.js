import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";

/* ==========================
   SCENE
========================== */

const scene = new THREE.Scene();

const camera = new THREE.PerspectiveCamera(
75,
window.innerWidth / window.innerHeight,
0.1,
1000
);

camera.position.z = 12;

/* ==========================
   RENDERER
========================== */

const renderer = new THREE.WebGLRenderer({
antialias:true,
alpha:true
});

renderer.setSize(
window.innerWidth,
window.innerHeight
);

renderer.setPixelRatio(
window.devicePixelRatio
);

renderer.setClearColor(
0x000000,
0
);

document
.getElementById("three-container")
.appendChild(renderer.domElement);

/* ==========================
   LIGHTING
========================== */

const ambient =
new THREE.AmbientLight(
0xffffff,
2
);

scene.add(ambient);

const blueLight =
new THREE.PointLight(
0x00d4ff,
400,
300
);

blueLight.position.set(
15,
15,
20
);

scene.add(blueLight);

const purpleLight =
new THREE.PointLight(
0x8b5cf6,
400,
300
);

purpleLight.position.set(
-15,
15,
20
);

scene.add(purpleLight);

const blueAccentLight =
new THREE.PointLight(
0xff00aa,
300,
300
);

blueAccentLight.position.set(
0,
-10,
20
);

scene.add(blueAccentLight);

/* ==========================
   HOTEL MODEL
========================== */

let hotel;

const loader =
new GLTFLoader();

loader.load(

"/assets/hotel.glb",

(gltf)=>{

hotel =
gltf.scene;

hotel.scale.set(
2.5,
2.5,
2.5
);

hotel.position.set(
0,
-2,
0
);

scene.add(
hotel
);

},

undefined,

(error)=>{

console.error(
"GLB ERROR:",
error
);

}

);

/* ==========================
   PARTICLES
========================== */

const particleGeometry =
new THREE.BufferGeometry();

const particleCount = 5000;

const positions = [];

for(let i=0;i<particleCount;i++){

positions.push(
(Math.random()-0.5)*120,
(Math.random()-0.5)*120,
(Math.random()-0.5)*120
);

}

particleGeometry.setAttribute(
"position",
new THREE.Float32BufferAttribute(
positions,
3
)
);

const particleMaterial =
new THREE.PointsMaterial({

color:0x8b5cf6,

size:0.15,

transparent:true,

opacity:0.8

});

const particles =
new THREE.Points(
particleGeometry,
particleMaterial
);

scene.add(
particles
);

/* ==========================
   MOUSE
========================== */

let mouseX = 0;
let mouseY = 0;

window.addEventListener(
"mousemove",
(e)=>{

mouseX =
(e.clientX /
window.innerWidth)
- 0.5;

mouseY =
(e.clientY /
window.innerHeight)
- 0.5;

}
);

/* ==========================
   SCROLL
========================== */

let scrollY = 0;

window.addEventListener(
"scroll",
()=>{

scrollY =
window.scrollY;

}
);

/* ==========================
   ANIMATION
========================== */

function animate(){

requestAnimationFrame(
animate
);

const t =
Date.now() * 0.001;

/* HOTEL */

if(hotel){

hotel.position.y =
Math.sin(t) * 0.8;

hotel.rotation.y =
(scrollY * 0.002)
+
(t * 0.25);

hotel.rotation.x =
mouseY * 0.2;

hotel.rotation.z =
mouseX * 0.1;

}

/* PARTICLES */

particles.rotation.y +=
0.0007;

particles.rotation.x +=
0.0002;

/* LIGHT MOTION */

blueLight.position.x =
Math.sin(t) * 20;

purpleLight.position.x =
Math.cos(t) * 20;

blueAccentLight.position.y =
Math.sin(t*2) * 10;

/* CAMERA PARALLAX */

camera.position.x +=
(mouseX*2 -
camera.position.x)
* 0.03;

camera.position.y +=
(-mouseY*2 -
camera.position.y)
* 0.03;

/* RENDER */

renderer.render(
scene,
camera
);

}

animate();

/* ==========================
   RESIZE
========================== */

window.addEventListener(
"resize",
()=>{

camera.aspect =
window.innerWidth /
window.innerHeight;

camera.updateProjectionMatrix();

renderer.setSize(
window.innerWidth,
window.innerHeight
);

}
);