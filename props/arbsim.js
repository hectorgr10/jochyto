import * as THREE from "../js/three.module.js";

export default function ESC00027({ x, y, z }) {
//OBJETOS  ✏️✏️✏️✏️  🪶
var geometry = new THREE.CylinderGeometry(0.5, 1, 1, 25);
var material = new THREE.MeshLambertMaterial({color:0x453401, side: THREE.DoubleSide});
var tronco = new THREE.Mesh(geometry,material);
//scene.add(tronco);
tronco.position.set(0,0,0);

var geometry1 = new THREE.CylinderGeometry(1, 1.5, 0.5, 10);
var material1 = new THREE.MeshLambertMaterial({color:0x046611, side: THREE.DoubleSide});
var hoja = new THREE.Mesh(geometry1,material1);
//scene.add(hoja);
hoja.position.set(0,0.5,0);

var geometry1 = new THREE.CylinderGeometry(0.8, 1.3, 0.5, 15);
var material1 = new THREE.MeshLambertMaterial({color:0x046611, side: THREE.DoubleSide});
var hoja1 = new THREE.Mesh(geometry1,material1);
//scene.add(hoja1);
hoja1.position.set(0,1,0);

var geometry1 = new THREE.CylinderGeometry(0.5, 1, 0.5, 10);
var material1 = new THREE.MeshLambertMaterial({color:0x046611, side: THREE.DoubleSide});
var hoja2 = new THREE.Mesh(geometry1,material1);
//scene.add(hoja2);
hoja2.position.set(0,1.5,0);

var geometry1 = new THREE.ConeGeometry(0.8, 0.75, 15);
var material1 = new THREE.MeshLambertMaterial({color:0x046611, side: THREE.DoubleSide});
var hoja3 = new THREE.Mesh(geometry1,material1);
//scene.add(hoja3);
hoja3.position.set(0,2,0);


const ESC00027 = new THREE.Group();
ESC00027.add(tronco,hoja,hoja1,hoja2,hoja3);
ESC00027.position.set (x,y,z);
return ESC00027;
}