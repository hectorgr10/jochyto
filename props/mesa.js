import * as THREE from "../js/three.module.js";

export default function ESC00014({ x, y, z }) {
//OBJETOS  ✏️✏️✏️✏️  🪶
var geometry04 = new THREE.BoxGeometry(30,1.5,10);
var material04 = new THREE.MeshLambertMaterial({color:0x876910, side: THREE.DoubleSide});
var m = new THREE.Mesh(geometry04,material04);

m.position.set(0,3.5,15);

var geometry11 = new THREE.CylinderGeometry(1,0.3,8);
var material11 = new THREE.MeshLambertMaterial({color:0xBAF5E9, side: THREE.DoubleSide});
var mesh11 = new THREE.Mesh(geometry11,material11);

mesh11.position.set(12,0,18);

var geometry12 = new THREE.CylinderGeometry(1,0.3,8);
var material12 = new THREE.MeshLambertMaterial({color:0xBAF5E9, side: THREE.DoubleSide});
var mesh12 = new THREE.Mesh(geometry12,material12);

mesh12.position.set(12,0,12);

var geometry13 = new THREE.CylinderGeometry(1,0.3,8);
var material13 = new THREE.MeshLambertMaterial({color:0xBAF5E9, side: THREE.DoubleSide});
var mesh13 = new THREE.Mesh(geometry13,material13);

mesh13.position.set(-12,0,18);

var geometry14 = new THREE.CylinderGeometry(1,0.3,8);
var material14 = new THREE.MeshLambertMaterial({color:0xBAF5E9, side: THREE.DoubleSide});
var mesh14 = new THREE.Mesh(geometry14,material14);

mesh14.position.set(-12,0,12);

const ESC00014 = new THREE.Group();
ESC00014.add(m,mesh11,mesh12,mesh13,mesh14);
ESC00014.position.set (x,y,z);
return ESC00014;

}