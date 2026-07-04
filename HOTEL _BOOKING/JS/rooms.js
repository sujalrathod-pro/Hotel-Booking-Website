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
alpha:true,
antialias:true
});

renderer.setSize(
window.innerWidth,
window.innerHeight
);

document
.getElementById("three-container")
.appendChild(renderer.domElement);

camera.position.z = 8;

const geometry =
new THREE.TorusGeometry(
3,
1,
50,
100
);

const material =
new THREE.MeshPhysicalMaterial({
wireframe:true
});

const torus =
new THREE.Mesh(
geometry,
material
);

scene.add(torus);

const light =
new THREE.PointLight(
0xffffff,
50
);

light.position.set(
5,
5,
5
);

scene.add(light);

gsap.from(
".room-card",
{
y:100,
opacity:0,
stagger:.2,
duration:1.5
}
);

function animate(){

requestAnimationFrame(
animate
);

torus.rotation.x += .003;
torus.rotation.y += .004;

renderer.render(
scene,
camera
);

}

animate();