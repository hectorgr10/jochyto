import * as THREE from "../js/three.module.js";

export default function ESC00035({ x, y, z }) {
//OBJETOS  ✏️✏️✏️✏️  🪶


//estrella

var geometry1 = new THREE.CylinderGeometry(0.18, 0.18, 0.2, 5);
var material1 = new THREE.MeshLambertMaterial({color:0x00FBFF});
var centro = new THREE.Mesh(geometry1, material1);

centro.position.set(0, 0, 0);
centro.rotation.x = Math.PI / 2;


var geometry1 = new THREE.ConeGeometry(0.1, 0.3, 20);
var material1 = new THREE.MeshLambertMaterial({color:0x00FBFF, side: THREE.DoubleSide});
var punta = new THREE.Mesh(geometry1,material1);

punta.position.set(0,0.25,0);

var geometry1 = new THREE.ConeGeometry(0.1, 0.3, 20);
var material1 = new THREE.MeshLambertMaterial({color:0x00FBFF, side: THREE.DoubleSide});
var punta1 = new THREE.Mesh(geometry1,material1);

punta1.position.set(0.25,0.06,0);
punta1.rotation.z = -1.26;

var geometry1 = new THREE.ConeGeometry(0.1, 0.3, 20);
var material1 = new THREE.MeshLambertMaterial({color:0x00FBFF, side: THREE.DoubleSide});
var punta2 = new THREE.Mesh(geometry1,material1);

punta2.position.set(-0.25,0.06,0);
punta2.rotation.z = 1.26;

var geometry1 = new THREE.ConeGeometry(0.1, 0.3, 20);
var material1 = new THREE.MeshLambertMaterial({color:0x00FBFF, side: THREE.DoubleSide});
var punta3 = new THREE.Mesh(geometry1,material1);

punta3.position.set(0.17,-0.25,0);
punta3.rotation.z =  -2.51;

var geometry1 = new THREE.ConeGeometry(0.1, 0.3, 20);
var material1 = new THREE.MeshLambertMaterial({color:0x00FBFF, side: THREE.DoubleSide});
var punta4 = new THREE.Mesh(geometry1,material1);

punta4.position.set(-0.17,-0.25,0);
punta4.rotation.z =  2.51;


const ESC00035 = new THREE.Group();
ESC00035.add(centro,punta,punta1,punta2,punta3,punta4);
ESC00035.position.set (x,y,z);
return ESC00035;
}