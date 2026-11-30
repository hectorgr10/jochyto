import * as THREE from "../js/three.module.js";

export default function ESC00026({ x, y, z }) {
//OBJETOS  ✏️✏️✏️✏️  🪶
var geometry1 = new THREE.BoxGeometry(0.5, 0.35, 3);
var tex = new THREE.TextureLoader().load('assets/tyto1.jpg');
var material1 = new THREE.MeshLambertMaterial( {size: THREE.DoubleSide, map: tex } );
var es = new THREE.Mesh(geometry1, material1);
//scene.add(es);
es.position.set(0.7,1,0);


var geometry1 = new THREE.BoxGeometry(0.35, 0.3, 0.3);
var tex = new THREE.TextureLoader().load('assets/tyto1.jpg');
var material1 = new THREE.MeshLambertMaterial( {size: THREE.DoubleSide, map: tex } );
var est = new THREE.Mesh(geometry1, material1);
//scene.add(est);
est.position.set(0.7,0.8,1.15);
est.rotation.z = Math.PI / -4;


var geometry1 = new THREE.BoxGeometry(0.35, 0.3, 0.3);
var tex = new THREE.TextureLoader().load('assets/tyto1.jpg');
var material1 = new THREE.MeshLambertMaterial( {size: THREE.DoubleSide, map: tex } );
var est1 = new THREE.Mesh(geometry1, material1);
//scene.add(est1);
est1.position.set(0.7,0.8,-1.15);
est1.rotation.z = Math.PI / -4;


const ESC00026 = new THREE.Group();
ESC00026.add(es,est,est1);
ESC00026.position.set (x,y,z);
return ESC00026;
}