import * as THREE from "../js/three.module.js";

export default function ESC00027({ x, y, z }) {
//OBJETOS  ✏️✏️✏️✏️  🪶

// ESFERA 
var geometryEsferaPi = new THREE.SphereGeometry(5, 32, 32);
var materialEsferaPi = new THREE.MeshLambertMaterial({ color: 0x2100B5});
var esferaPi = new THREE.Mesh(geometryEsferaPi, materialEsferaPi);
esferaPi.position.set(0, 0, 0);
esferaPi.scale.set(1, 1, 1);
//scene.add(esferaPi);

// PICO 
var geometryConoPi1 = new THREE.ConeGeometry(2.1, 8.5, 32);
var materialConoPi1 = new THREE.MeshLambertMaterial({ color: 0x12D6FF });
var conoPi1 = new THREE.Mesh(geometryConoPi1, materialConoPi1);
conoPi1.position.set(-5.8, 5.8, 0);
conoPi1.rotation.z = Math.PI / 4;
conoPi1.scale.set(1, 1, 1);
//scene.add(conoPi1);

var geometryBasePi1 = new THREE.TorusGeometry(2.1, 0.65, 16, 32);
var materialBasePi1 = new THREE.MeshLambertMaterial({ color: 0xFF69B4 });
var basePi1 = new THREE.Mesh(geometryBasePi1, materialBasePi1);
basePi1.position.set(-3.3, 3.3, 0);
basePi1.rotation.x = Math.PI / 2;
basePi1.rotation.z = -Math.PI / 4;
basePi1.scale.set(1, 1, 1);
//scene.add(basePi1);

var geometryBarbaPi1 = new THREE.CylinderGeometry(0.15, 1.1, 6.5, 16);
var materialBarbaPi1 = new THREE.MeshLambertMaterial({ color: 0xFF1212 });
var barbaPi1 = new THREE.Mesh(geometryBarbaPi1, materialBarbaPi1);
barbaPi1.position.set(-8.8, 5.5, 0);
barbaPi1.rotation.z = -0.05;
barbaPi1.scale.set(1, 1, 1);
//scene.add(barbaPi1);

var geometryConoPi2 = new THREE.ConeGeometry(2.1, 8.5, 32);
var materialConoPi2 = new THREE.MeshLambertMaterial({ color: 0xFF8C12 });
var conoPi2 = new THREE.Mesh(geometryConoPi2, materialConoPi2);
conoPi2.position.set(5.8, 5.8, 0);
conoPi2.rotation.z = -Math.PI / 4;
conoPi2.scale.set(1, 1, 1);
//scene.add(conoPi2);

var geometryBasePi2 = new THREE.TorusGeometry(2.1, 0.65, 16, 32);
var materialBasePi2 = new THREE.MeshLambertMaterial({ color: 0xE6FF00 });
var basePi2 = new THREE.Mesh(geometryBasePi2, materialBasePi2);
basePi2.position.set(3.3, 3.3, 0);
basePi2.rotation.x = Math.PI / 2;
basePi2.rotation.z = Math.PI / 4;
basePi2.scale.set(1, 1, 1);
//scene.add(basePi2);

var geometryBarbaPi2 = new THREE.CylinderGeometry(0.15, 1.1, 6.5, 16);
var materialBarbaPi2 = new THREE.MeshLambertMaterial({ color: 0x006E02 });
var barbaPi2 = new THREE.Mesh(geometryBarbaPi2, materialBarbaPi2);
barbaPi2.position.set(8.8, 5.5, 0);
barbaPi2.rotation.z = 0.05;
barbaPi2.scale.set(1, 1, 1);
//scene.add(barbaPi2);

var geometryConoPi3 = new THREE.ConeGeometry(2.1, 8.5, 32);
var materialConoPi3 = new THREE.MeshLambertMaterial({ color: 0xFF006D });
var conoPi3 = new THREE.Mesh(geometryConoPi3, materialConoPi3);
conoPi3.position.set(-7.1, 0, 4.1);
conoPi3.rotation.y = 0.52;
conoPi3.rotation.z = Math.PI / 2;
conoPi3.scale.set(1, 1, 1);
//scene.add(conoPi3);

var geometryBasePi3 = new THREE.TorusGeometry(2.1, 0.65, 16, 32);
var materialBasePi3 = new THREE.MeshLambertMaterial({ color: 0xFF2400 });
var basePi3 = new THREE.Mesh(geometryBasePi3, materialBasePi3);
basePi3.position.set(-4.0, 0, 2.3);
basePi3.rotation.y = -Math.PI / 2 + 0.52;
basePi3.scale.set(1, 1, 1);
//scene.add(basePi3);

var geometryBarbaPi3 = new THREE.CylinderGeometry(0.15, 1.2, 7.5, 16);
var materialBarbaPi3 = new THREE.MeshLambertMaterial({ color: 0xFF4500 });
var barbaPi3 = new THREE.Mesh(geometryBarbaPi3, materialBarbaPi3);
barbaPi3.position.set(-10.8, -3.7, 6.2);
barbaPi3.rotation.z = -0.05;
barbaPi3.scale.set(1, 1, 1);
//scene.add(barbaPi3);

var geometryConoPi4 = new THREE.ConeGeometry(2.1, 8.5, 32);
var materialConoPi4 = new THREE.MeshLambertMaterial({ color: 0xFF69B4 });
var conoPi4 = new THREE.Mesh(geometryConoPi4, materialConoPi4);
conoPi4.position.set(7.1, 0, 4.1);
conoPi4.rotation.y = -0.52;
conoPi4.rotation.z = -Math.PI / 2;
conoPi4.scale.set(1, 1, 1);
//scene.add(conoPi4);

var geometryBasePi4 = new THREE.TorusGeometry(2.1, 0.65, 16, 32);
var materialBasePi4 = new THREE.MeshLambertMaterial({ color: 0x00BFFF });
var basePi4 = new THREE.Mesh(geometryBasePi4, materialBasePi4);
basePi4.position.set(4.0, 0, 2.3);
basePi4.rotation.y = Math.PI / 2 - 0.52;
basePi4.scale.set(1, 1, 1);
//scene.add(basePi4);

var geometryBarbaPi4 = new THREE.CylinderGeometry(0.15, 1.2, 7.5, 16);
var materialBarbaPi4 = new THREE.MeshLambertMaterial({ color: 0x00FF08 });
var barbaPi4 = new THREE.Mesh(geometryBarbaPi4, materialBarbaPi4);
barbaPi4.position.set(10.8, -3.7, 6.2);
barbaPi4.rotation.z = 0.05;
barbaPi4.scale.set(1, 1, 1);
//scene.add(barbaPi4);

var geometryConoPi5 = new THREE.ConeGeometry(2.1, 8.5, 32);
var materialConoPi5 = new THREE.MeshLambertMaterial({ color: 0xFF5500 });
var conoPi5 = new THREE.Mesh(geometryConoPi5, materialConoPi5);
conoPi5.position.set(0, -7.8, 2.5);
conoPi5.rotation.x = Math.PI - 0.31;
conoPi5.scale.set(1, 1, 1);
//scene.add(conoPi5);

var geometryBasePi5 = new THREE.TorusGeometry(2.1, 0.65, 16, 32);
var materialBasePi5 = new THREE.MeshLambertMaterial({ color: 0xFFFFFF });
var basePi5 = new THREE.Mesh(geometryBasePi5, materialBasePi5);
basePi5.position.set(0, -4.4, 1.4);
basePi5.rotation.x = Math.PI / 2 - 0.31;
basePi5.scale.set(1, 1, 1);
//scene.add(basePi5);

var geometryConoPi6 = new THREE.ConeGeometry(2.0, 8.0, 32);
var materialConoPi6 = new THREE.MeshLambertMaterial({ color: 0x4B0082 });
var conoPi6 = new THREE.Mesh(geometryConoPi6, materialConoPi6);
conoPi6.position.set(-4.8, -5.8, -3.2);
conoPi6.rotation.x = 0.45;
conoPi6.rotation.y = -0.35;
conoPi6.rotation.z = 2.48;
conoPi6.scale.set(1, 1, 1);
//scene.add(conoPi6);

var geometryBasePi6 = new THREE.TorusGeometry(2.0, 0.6, 16, 32);
var materialBasePi6 = new THREE.MeshLambertMaterial({ color: 0xFFB6C1 });
var basePi6 = new THREE.Mesh(geometryBasePi6, materialBasePi6);
basePi6.position.set(-2.7, -3.3, -1.8);
basePi6.rotation.x = 1.95;
basePi6.rotation.z = 0.65;
basePi6.scale.set(1, 1, 1);
//scene.add(basePi6);

var geometryBarbaPi6 = new THREE.CylinderGeometry(0.15, 1.0, 6.5, 16);
var materialBarbaPi6 = new THREE.MeshLambertMaterial({ color: 0x800080 });
var barbaPi6 = new THREE.Mesh(geometryBarbaPi6, materialBarbaPi6);
barbaPi6.position.set(-7.1, -11, -4.8);
barbaPi6.rotation.z = -0.05;
barbaPi6.scale.set(1, 1, 1);
//scene.add(barbaPi6);

var geometryConoPi7 = new THREE.ConeGeometry(2.0, 8.0, 32);
var materialConoPi7 = new THREE.MeshLambertMaterial({ color: 0xFFCC00 });
var conoPi7 = new THREE.Mesh(geometryConoPi7, materialConoPi7);
conoPi7.position.set(4.8, -5.8, -3.2);
conoPi7.rotation.x = 0.45;
conoPi7.rotation.y = 0.35;
conoPi7.rotation.z = -2.48;
conoPi7.scale.set(1, 1, 1);
//scene.add(conoPi7);

var geometryBasePi7 = new THREE.TorusGeometry(2.0, 0.6, 16, 32);
var materialBasePi7 = new THREE.MeshLambertMaterial({ color: 0xFF6600 });
var basePi7 = new THREE.Mesh(geometryBasePi7, materialBasePi7);
basePi7.position.set(2.7, -3.3, -1.8);
basePi7.rotation.x = 1.95;
basePi7.rotation.z = -0.65;
basePi7.scale.set(1, 1, 1);
//scene.add(basePi7);

var geometryBarbaPi7 = new THREE.CylinderGeometry(0.15, 1.0, 6.5, 16);
var materialBarbaPi7 = new THREE.MeshLambertMaterial({ color: 0x0D00FF });
var barbaPi7 = new THREE.Mesh(geometryBarbaPi7, materialBarbaPi7);
barbaPi7.position.set(7.1, -11, -4.8);
barbaPi7.rotation.z = 0.05;
barbaPi7.scale.set(1, 1, 1);
//scene.add(barbaPi7);

// CUERDA 
var geometryCuerdaPi = new THREE.CylinderGeometry(0.12, 0.12, 10, 16);
var materialCuerdaPi = new THREE.MeshLambertMaterial({ color: 0xD2B48C });
var cuerdaPi = new THREE.Mesh(geometryCuerdaPi, materialCuerdaPi);
cuerdaPi.position.set(0, 9.8, 0);
cuerdaPi.scale.set(1, 1, 1);
//scene.add(cuerdaPi);

var geometryNudoPi = new THREE.TorusGeometry(0.45, 0.14, 12, 24);
var materialNudoPi = new THREE.MeshLambertMaterial({ color: 0xD2B48C });
var nudoPi = new THREE.Mesh(geometryNudoPi, materialNudoPi);
nudoPi.position.set(0, 5.1, 0);
nudoPi.scale.set(1, 1, 1);
//scene.add(nudoPi);


const ESC00027 = new THREE.Group();
ESC00027.add(esferaPi,
    conoPi1, basePi1, barbaPi1,
    conoPi2, basePi2, barbaPi2,
    conoPi3, basePi3, barbaPi3,
    conoPi4, basePi4, barbaPi4,
    conoPi5, basePi5,
    conoPi6, basePi6, barbaPi6,
    conoPi7, basePi7, barbaPi7,
    cuerdaPi, nudoPi);
ESC00027.position.set (x,y,z);
return ESC00027;
}