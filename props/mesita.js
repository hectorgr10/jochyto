import * as THREE from "../js/three.module.js";

export default function ESC00015({ x, y, z }) {
//OBJETOS  ✏️✏️✏️✏️  🪶

var geometry1 = new THREE.CylinderGeometry(0.15, 0.1, 0.6, 30);
var material1 = new THREE.MeshLambertMaterial({color:0xb8860b, side: THREE.DoubleSide});
var pata = new THREE.Mesh(geometry1,material1);

pata.position.set(0.6,0.2,0.3);
pata.rotation.x = -0.2; 
pata.rotation.z = 0.2;  

var geometry1 = new THREE.CylinderGeometry(0.15, 0.1, 0.6, 30);
var material1 = new THREE.MeshLambertMaterial({color:0xb8860b, side: THREE.DoubleSide});
var pata1 = new THREE.Mesh(geometry1,material1);

pata1.position.set(-0.6,0.2,0.3);
pata1.rotation.x = -0.2; 
pata1.rotation.z = -0.2;  

var geometry1 = new THREE.CylinderGeometry(0.15, 0.1, 0.6, 30);
var material1 = new THREE.MeshLambertMaterial({color:0xb8860b, side: THREE.DoubleSide});
var pata2 = new THREE.Mesh(geometry1,material1);

pata2.position.set(0.6,0.2,-0.3);
pata2.rotation.x = 0.2; 
pata2.rotation.z = 0.2;  

var geometry1 = new THREE.CylinderGeometry(0.15, 0.1, 0.6, 30);
var material1 = new THREE.MeshLambertMaterial({color:0xb8860b, side: THREE.DoubleSide});
var pata3 = new THREE.Mesh(geometry1,material1);

pata3.position.set(-0.6,0.2,-0.3);
pata3.rotation.x = 0.2; 
pata3.rotation.z = -0.2;

var geometryBrazoIzq = new THREE.CylinderGeometry(0.2, 0.2, 1, 20);
var materialSillon = new THREE.MeshLambertMaterial({color: 0x800020, side: THREE.DoubleSide});
var brazo = new THREE.Mesh(geometryBrazoIzq, materialSillon);

brazo.position.set(0, 0.5, 0);
brazo.scale.set(5, 1, 1);
brazo.rotation.x = Math.PI / 2;

const ESC00015 = new THREE.Group();
ESC00015.add(pata,pata1,pata2,pata3,brazo);
ESC00015.position.set (x,y,z);
return ESC00015;

}