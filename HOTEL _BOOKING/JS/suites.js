import * as THREE from "three";
import gsap from "gsap";

const scene = new THREE.Scene();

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
new THREE.OctahedronGeometry(
3,
2
);

const material =
new THREE.MeshPhysicalMaterial({
wireframe:true
});

const crystal =
new THREE.Mesh(
geometry,
material
);

scene.add(crystal);

const light =
new THREE.PointLight(
0xffffff,
50
);

light.position.set(
10,
10,
10
);

scene.add(light);

gsap.from(
".suite",
{
opacity:0,
y:100,
stagger:.3,
duration:1.5
}
);

function animate(){

requestAnimationFrame(
animate
);

crystal.rotation.x += .003;
crystal.rotation.y += .004;

renderer.render(
scene,
camera
);

}

animate();