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

camera.position.z = 10;

const geometry =
new THREE.IcosahedronGeometry(
3,
5
);

const material =
new THREE.MeshPhysicalMaterial({
wireframe:true
});

const object =
new THREE.Mesh(
geometry,
material
);

scene.add(object);

const light =
new THREE.PointLight(
0xffffff,
100
);

light.position.set(
10,
10,
10
);

scene.add(light);

let mouseX = 0;
let mouseY = 0;

window.addEventListener(
"mousemove",
(event)=>{

mouseX =
(event.clientX/window.innerWidth-.5)*2;

mouseY =
(event.clientY/window.innerHeight-.5)*2;

}
);

gsap.from(
".glass-card",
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

object.rotation.x += .003;
object.rotation.y += .004;

camera.position.x +=
(mouseX*2-camera.position.x)*0.03;

camera.position.y +=
(-mouseY*2-camera.position.y)*0.03;

camera.lookAt(scene.position);

renderer.render(
scene,
camera
);

}

animate();

window.addEventListener(
"resize",
()=>{

camera.aspect =
window.innerWidth/
window.innerHeight;

camera.updateProjectionMatrix();

renderer.setSize(
window.innerWidth,
window.innerHeight);

});