import * as THREE from "three";
import gsap from "gsap";

const scene =
new THREE.Scene();

const camera =
new THREE.PerspectiveCamera(
75,
window.innerWidth/window.innerHeight,
0.1,
1000
);

const renderer =
new THREE.WebGLRenderer({
alpha:true
});

renderer.setSize(
window.innerWidth,
window.innerHeight
);

document
.getElementById("three-container")
.appendChild(renderer.domElement);

camera.position.z = 10;

const geometry =
new THREE.TorusKnotGeometry(
2,
0.6,
200,
32
);

const material =
new THREE.MeshPhysicalMaterial({
wireframe:true
});

const knot =
new THREE.Mesh(
geometry,
material
);

scene.add(knot);

const light =
new THREE.PointLight(
0xffffff,
100
);

light.position.set(
5,
5,
5
);

scene.add(light);

gsap.from(
".booking-card",
{
scale:0,
duration:1.5
}
);

document
.getElementById("confirmBtn")
.addEventListener(
"click",
()=>{
alert(
"Booking Submitted Successfully"
);
}
);

function animate(){

requestAnimationFrame(
animate
);

knot.rotation.x += .003;
knot.rotation.y += .004;

renderer.render(
scene,
camera
);

}

animate();